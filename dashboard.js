
console.log("DASHBOARD JS IS RUNNING");

const SUPABASE_URL = "https://xoupdnsjnvkwplfhkeuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_FqtKFqxLgzFJR54qQgwlPA_Qyz4mqVp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Dashboard connected to Supabase!");

// ======================================
// LOAD DASHBOARD
// ======================================

async function loadDashboard() {

    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.href = "account.html";
        return;
    }

    const user = data.user;

    console.log("Logged-in user:", user);
    console.log("Account type:", user.user_metadata.account_type);

    const dashboardContent = document.getElementById("dashboard-content");

    if (user.user_metadata.account_type === "customer") {

        document.getElementById("dashboard-title").textContent =
            "Customer Dashboard";

        document.getElementById("dashboard-description").textContent =
            "Discover businesses and connect with service providers.";

        document.getElementById("register-business-link").style.display =
            "none";

        dashboardContent.innerHTML = `
            <h2>Welcome, ${user.user_metadata.full_name}!</h2>
            <p>You are logged in as a Customer.</p>
        `;

    } else if (user.user_metadata.account_type === "business_owner") {

        document.getElementById("dashboard-title").textContent =
            "Business Owner Dashboard";

        document.getElementById("dashboard-description").textContent =
            "Manage your business listings and monitor their approval status.";

        document.getElementById("register-business-link").style.display =
            "inline";

        dashboardContent.innerHTML = `
            <h2>Welcome, ${user.user_metadata.full_name}!</h2>
            <p>You are logged in as a Business Owner.</p>

            <a href="register.html">Register Your Business</a>

            <h2>My Business Listings</h2>

            <div id="my-business-listings">
                <p>Loading your businesses...</p>
            </div>
        `;

        await loadMyBusinesses(user.id);

    } else {

        dashboardContent.textContent = "Account type not recognised.";

    }
}


// ======================================
// LOAD BUSINESS OWNER LISTINGS
// ======================================

async function loadMyBusinesses(userId) {

    const { data, error } = await supabaseClient
        .from("businesses")
        .select("*")
        .eq("owner_id", userId);

    if (error) {

        console.log(error);

        document.getElementById("my-business-listings").innerHTML =
            "<p>Could not load your businesses.</p>";

        return;
    }

    const container = document.getElementById("my-business-listings");

    container.innerHTML = "";

    if (!data || data.length === 0) {

        container.innerHTML =
            "<p>You have not registered any businesses yet.</p>";

        return;
    }

    data.forEach(function(business) {

        container.innerHTML += `
            <div class="owner-business-card">

                <h3>${business.business_name}</h3>

                <p>Category: ${business.category}</p>

                <p>Description: ${business.description}</p>

                <p>Status:
                    <span class="status-badge status-${business.status}">
                        ${
                            business.status === "approved"
                                ? "Approved"
                                : business.status === "rejected"
                                ? "Rejected"
                                : "Pending Review"
                        }
                    </span>
                </p>

                ${
                    business.is_premium
                        ? `<span class="featured-badge">Premium Business</span>`
                        : business.status === "approved"
                        ? `<button type="button"
                            onclick="startPremiumUpgrade('${business.id}')">
                            Upgrade to Premium - ₦2,500/month
                           </button>`
                        : `<p>Premium upgrade available after approval.</p>`
                }

            </div>
        `;

    });

}


// ======================================
// START PREMIUM PAYMENT
// ======================================

window.startPremiumUpgrade = async function(businessId) {

    const confirmed = confirm(
        "Upgrade this business to Premium for ₦2,500 per month?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const { data, error } = await supabaseClient.auth.getSession();

        if (error || !data.session) {

            alert("Please log in again.");

            window.location.href = "account.html";

            return;
        }

        const response = await fetch(
            "/.netlify/functions/initialize-payment",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${data.session.access_token}`
                },

                body: JSON.stringify({
                    businessId: businessId
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.authorization_url) {

            throw new Error(
                result.error || "Could not start payment."
            );

        }

        window.location.href = result.authorization_url;

    } catch (error) {

        console.error("Premium upgrade error:", error);

        alert(
            error.message || "Something went wrong. Please try again."
        );

    }

};


// ======================================
// LOG OUT
// ======================================

document.getElementById("logout-button").addEventListener(
    "click",
    async function() {

        const { error } = await supabaseClient.auth.signOut();

        if (error) {

            alert(error.message);

            return;
        }

        window.location.href = "account.html";

    }
);


// ======================================
// START DASHBOARD
// ======================================

loadDashboard();
