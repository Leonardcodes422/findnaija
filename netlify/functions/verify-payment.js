
export default async (request) => {
    if (request.method !== "POST") {
        return new Response(
            JSON.stringify({ error: "Method not allowed" }),
            { status: 405 }
        );
    }

    try {
        const { reference } = await request.json();

        if (!reference) {
            return new Response(
                JSON.stringify({ error: "Payment reference is required" }),
                { status: 400 }
            );
        }

        const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
        const SUPABASE_URL = process.env.SUPABASE_URL;
        const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

        if (!PAYSTACK_SECRET_KEY || !SUPABASE_URL || !SUPABASE_SECRET_KEY) {
            throw new Error("Required environment variables are missing.");
        }

        // 1. Verify payment with Paystack
        const paystackResponse = await fetch(
            `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
            {
                headers: {
                    Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`
                }
            }
        );

        const paystackResult = await paystackResponse.json();

        if (
            !paystackResponse.ok ||
            !paystackResult.status ||
            paystackResult.data.status !== "success" ||
            paystackResult.data.amount !== 250000 ||
            paystackResult.data.currency !== "NGN" ||
            paystackResult.data.metadata?.plan !== "premium_monthly"
        ) {
            return new Response(
                JSON.stringify({ error: "Payment could not be verified." }),
                { status: 400 }
            );
        }

        // 2. Get business and user information from payment metadata
        const metadata = paystackResult.data.metadata || {};
        const businessId = metadata.business_id;
        const userId = metadata.user_id;

        if (!businessId || !userId) {
            throw new Error("Payment metadata is incomplete.");
        }

        const supabaseHeaders = {
            apikey: SUPABASE_SECRET_KEY,
            Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
            "Content-Type": "application/json"
        };

        // 3. Confirm business ownership and get its current expiry
        const businessResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/businesses?id=eq.${encodeURIComponent(businessId)}&owner_id=eq.${encodeURIComponent(userId)}&status=eq.approved&select=id,premium_expires_at`,
            { headers: supabaseHeaders }
        );

        const businesses = await businessResponse.json();

        if (!businessResponse.ok || !businesses.length) {
            throw new Error("Business ownership could not be confirmed.");
        }

        // 4. Check whether this payment was already recorded
        const existingResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/premium_subscriptions?payment_reference=eq.${encodeURIComponent(reference)}&select=id,expires_at,business_id,user_id`,
            { headers: supabaseHeaders }
        );

        const existingSubscriptions = await existingResponse.json();

        if (!existingResponse.ok) {
            throw new Error("Could not check subscription records.");
        }

        let expiresAt;

        // 5. Reuse the expiry date if this payment was already recorded
        if (existingSubscriptions.length > 0) {
            const existing = existingSubscriptions[0];

            if (
                existing.business_id !== businessId ||
                existing.user_id !== userId
            ) {
                throw new Error("Payment reference does not match this business.");
            }

            expiresAt = existing.expires_at;

        } else {

            // Extend an active subscription when the owner renews
            const currentExpiry = businesses[0].premium_expires_at;
            const now = new Date();

            const startsAt =
                currentExpiry && new Date(currentExpiry) > now
                    ? new Date(currentExpiry)
                    : now;

            expiresAt = new Date(
                startsAt.getTime() + 30 * 24 * 60 * 60 * 1000
            ).toISOString();

            const subscriptionResponse = await fetch(
                `${SUPABASE_URL}/rest/v1/premium_subscriptions`,
                {
                    method: "POST",
                    headers: {
                        ...supabaseHeaders,
                        Prefer: "return=minimal"
                    },
                    body: JSON.stringify({
                        business_id: businessId,
                        user_id: userId,
                        payment_reference: reference,
                        amount: 250000,
                        status: "active",
                        starts_at: startsAt.toISOString(),
                        expires_at: expiresAt
                    })
                }
            );

            if (!subscriptionResponse.ok) {
                throw new Error("Could not save the Premium subscription.");
            }
        }

        // 6. Activate Premium and save its expiry date
        const updateResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/businesses?id=eq.${encodeURIComponent(businessId)}&owner_id=eq.${encodeURIComponent(userId)}`,
            {
                method: "PATCH",
                headers: {
                    ...supabaseHeaders,
                    Prefer: "return=minimal"
                },
                body: JSON.stringify({
                    is_premium: true,
                    premium_expires_at: expiresAt
                })
            }
        );

        if (!updateResponse.ok) {
            throw new Error("Payment was verified, but Premium activation failed.");
        }

        return new Response(
            JSON.stringify({
                success: true,
                message: "Payment verified. Premium activated successfully."
            }),
            {
                status: 200,
                headers: { "Content-Type": "application/json" }
            }
        );

    } catch (error) {
        console.error("Payment verification error:", error);

        return new Response(
            JSON.stringify({
                error: "Payment verification failed. Please contact support."
            }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" }
            }
        );
    }
};
