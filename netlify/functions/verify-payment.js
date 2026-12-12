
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
            throw new Error("Payment reference is missing.");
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

        if (!paystackResponse.ok || !paystackResult.status) {
            throw new Error("Paystack could not verify this transaction.");
        }

        const paymentData = paystackResult.data;

        if (paymentData.status !== "success") {
            throw new Error("Transaction status is not successful.");
        }

        if (paymentData.amount !== 250000) {
            throw new Error("Payment amount does not match ₦2,500.");
        }

        if (paymentData.currency !== "NGN") {
            throw new Error("Payment currency is not NGN.");
        }

        if (paymentData.metadata?.plan !== "premium_monthly") {
            throw new Error("Premium plan metadata is missing or incorrect.");
        }

        // 2. Get business and user information
        const metadata = paymentData.metadata || {};
        const businessId = metadata.business_id;
        const userId = metadata.user_id;

        if (!businessId || !userId) {
            throw new Error("Business ID or user ID is missing from payment metadata.");
        }

        // 3. Supabase server headers
        const supabaseHeaders = {
            apikey: SUPABASE_SECRET_KEY,
            "Content-Type": "application/json"
        };

        // 4. Confirm business ownership
        const businessResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/businesses?id=eq.${encodeURIComponent(businessId)}&owner_id=eq.${encodeURIComponent(userId)}&status=eq.approved&select=id,premium_expires_at`,
            { headers: supabaseHeaders }
        );

        const businessText = await businessResponse.text();

        if (!businessResponse.ok) {
            throw new Error(
                `Business lookup failed (${businessResponse.status}): ${businessText}`
            );
        }

        const businesses = JSON.parse(businessText);

        if (!businesses.length) {
            throw new Error("Business ownership could not be confirmed.");
        }

        // 5. Check for an existing payment record
        const existingResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/premium_subscriptions?payment_reference=eq.${encodeURIComponent(reference)}&select=id,expires_at,business_id,user_id`,
            { headers: supabaseHeaders }
        );

        const existingText = await existingResponse.text();

        if (!existingResponse.ok) {
            throw new Error(
                `Subscription lookup failed (${existingResponse.status}): ${existingText}`
            );
        }

        const existingSubscriptions = JSON.parse(existingText);

        let expiresAt;

        // 6. Reuse an existing subscription if payment was already recorded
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

            // Extend an active subscription or start a new one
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
                const errorText = await subscriptionResponse.text();

                throw new Error(
                    `Subscription saving failed (${subscriptionResponse.status}): ${errorText}`
                );
            }
        }

        // 7. Activate Premium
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
            const errorText = await updateResponse.text();

            throw new Error(
                `Premium activation failed (${updateResponse.status}): ${errorText}`
            );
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
                success: false,
                error: "Payment verification could not be completed. Please contact support."
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }