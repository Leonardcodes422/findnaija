
export default async (request) => {
    if (request.method !== "POST") {
        return new Response(
            JSON.stringify({ error: "Method not allowed" }),
            { status: 405 }
        );
    }

    try {
        const token = request.headers.get("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return new Response(
                JSON.stringify({ error: "Please log in first." }),
                { status: 401 }
            );
        }

        const { businessId } = await request.json();

        if (!businessId) {
            return new Response(
                JSON.stringify({ error: "Business ID is required." }),
                { status: 400 }
            );
        }

        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
        const paystackSecret = process.env.PAYSTACK_SECRET_KEY;

        if (!supabaseUrl || !supabaseKey || !paystackSecret) {
            throw new Error("Payment environment variables are missing.");
        }

        // Verify the logged-in customer.
        const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
            headers: {
                apikey: supabaseKey,
                Authorization: `Bearer ${token}`
            }
        });

        const user = await userResponse.json();

        if (!userResponse.ok || !user.id || !user.email) {
            return new Response(
                JSON.stringify({ error: "Invalid login session." }),
                { status: 401 }
            );
        }

        // Confirm that this business belongs to the customer.
        const businessResponse = await fetch(
            `${supabaseUrl}/rest/v1/businesses?id=eq.${encodeURIComponent(businessId)}&owner_id=eq.${encodeURIComponent(user.id)}&select=id,business_name,status`,
            {
                headers: {
                    apikey: supabaseKey,
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const businesses = await businessResponse.json();

        if (!businessResponse.ok || !businesses.length) {
            return new Response(
                JSON.stringify({ error: "Business not found or access denied." }),
                { status: 403 }
            );
        }

        if (businesses[0].status !== "approved") {
            return new Response(
                JSON.stringify({ error: "Only approved businesses can upgrade." }),
                { status: 400 }
            );
        }

        // Start Paystack payment.
        const paymentResponse = await fetch(
            "https://api.paystack.co/transaction/initialize",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${paystackSecret}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: user.email,
                    amount: 250000,
                    callback_url: `${new URL(request.url).origin}/premium-payment.html`,
                    metadata: {
                        business_id: businessId,
                        user_id: user.id,
                        plan: "premium_monthly"
                    }
                })
            }
        );

        const payment = await paymentResponse.json();

        if (!paymentResponse.ok || !payment.status) {
            throw new Error(payment.message || "Could not initialize payment.");
        }

        return new Response(
            JSON.stringify({
                authorization_url: payment.data.authorization_url,
                reference: payment.data.reference
            }),
            {
                status: 200,
                headers: { "Content-Type": "application/json" }
            }
        );

    } catch (error) {
        console.error("Payment initialization error:", error);

        return new Response(
            JSON.stringify({ error: "Unable to start payment. Please try again." }),
            { status: 500 }
        );
    }
};
