
console.log("ADMIN JS IS RUNNING");

const SUPABASE_URL = "https://xoupdnsjnvkwplfhkeuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_FqtKFqxLgzFJR54qQgwlPA_Qyz4mqVp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Admin page connected to Supabase!");

// PASSWORD RECOVERY
supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
        document.getElementById("password-reset-message").innerHTML = `
            <h2>Reset Your Admin Password</h2>
            <input type="password" id="new-admin-password" placeholder="Enter new password">
            <button id="save-admin-password">Update Password</button>
        `;

        document.getElementById("save-admin-password").addEventListener("click", async function() {
            const newPassword = document.getElementById("new-admin-password").value;

            if (!newPassword) {
                alert("Please enter a new password.");
                return;
            }

            const { error } = await supabaseClient.auth.updateUser({
                password: newPassword
            });

            if (error) {
                alert(error.message);
                return;
            }

            alert("Admin password updated successfully!");
        });
    }
});

// ADMIN LOGIN
const adminLoginForm = document.getElementById("admin-login-form");

adminLoginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("admin-email").value;
    const password = document.getElementById("admin-password").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
        return;
    }

    // VERIFY ADMIN
    const { data: admin, error: adminError } = await supabaseClient
        .from("admins")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

    console.log("Admin record:", admin);
    console.log("Admin error:", adminError);

    if (adminError || !admin) {
        await supabaseClient.auth.signOut();
        alert("Access denied. You are not an administrator.");
        return;
    }

    alert("Admin login successful!");

    // DISPLAY ADMIN SECTIONS
    document.getElementById("admin-content").innerHTML = `
        <h2>Dashboard Statistics</h2>
        <div id="admin-statistics">
            <p>Loading statistics...</p>
        </div>

        <h2>Pending Businesses</h2>
        <div id="pending-businesses"></div>

        <h2>Approved Businesses</h2>
        <div id="approved-businesses"></div>

        <h2>Rejected Businesses</h2>
        <div id="rejected-businesses"></div>
    `;

    // LOAD ADMIN STATISTICS
    async function loadAdminStatistics() {
        const { data, error } = await supabaseClient
            .from("businesses")
            .select("status");

        if (error) {
            console.log(error);
            return;
        }

        const total = data.length;

        const pending = data.filter(
            business => business.status === "pending"
        ).length;

        const approved = data.filter(
            business => business.status === "approved"
        ).length;

        const rejected = data.filter(
            business => business.status === "rejected"
        ).length;

        document.getElementById("admin-statistics").innerHTML = `
            <p>Total Businesses: ${total}</p>
            <p>Pending: ${pending}</p>
            <p>Approved: ${approved}</p>
            <p>Rejected: ${rejected}</p>
        `;
    }

    // LOAD PENDING BUSINESSES
    async function loadPendingBusinesses() {
        const { data, error } = await supabaseClient
            .from("businesses")
            .select("*")
            .eq("status", "pending");

        if (error) {
            console.log(error);
            alert("Could not load pending businesses.");
            return;
        }

        const container = document.getElementById("pending-businesses");
        container.innerHTML = "";

        if (data.length === 0) {
            container.innerHTML = "<p>No pending businesses found.</p>";
            return;
        }

        data.forEach(function(business) {
            container.innerHTML += `
                <div>
                    <h3>${business.business_name}</h3>
                    <p>Category: ${business.category}</p>
                    <p>Description: ${business.description}</p>
                    <p>Owner Email: ${business.email || "Not Provided"}</p>
                    <p>Phone: ${business.phone || "Not provided"}</p>
                    <p>WhatsApp: ${business.whatsapp || "Not Provided"}</p>
                    <p>Address: ${business.address || "Not Provided"}</p>
                    <p>City: ${business.city || "Not Provided"}</p>
                    <p>State: ${business.state || "Not Provided"}</p>

                    <button onclick="approveBusiness('${business.id}')">Approve</button>
                    <button onclick="rejectBusiness('${business.id}')">Reject</button>
                    <button onclick="deleteBusiness('${business.id}')">Delete</button>
                </div>
            `;
        });
    }

    // LOAD APPROVED AND REJECTED BUSINESSES
    async function loadBusinessesByStatus(status, containerId) {
        const { data, error } = await supabaseClient
            .from("businesses")
            .select("*")
            .eq("status", status);

        if (error) {
            console.log(error);
            return;
        }

        const container = document.getElementById(containerId);
        container.innerHTML = "";

        if (data.length === 0) {
            container.innerHTML = "<p>No businesses found.</p>";
            return;
        }

        data.forEach(function(business) {
            container.innerHTML += `
                <div>
                    <h3>${business.business_name}</h3>
                    <p>Category: ${business.category}</p>
                    <p>Description: ${business.description}</p>
                    <p>Phone: ${business.phone || "Not provided"}</p>
                    <p>WhatsApp: ${business.whatsapp || "Not provided"}</p>
                    <p>Address: ${business.address || "Not provided"}</p>
                    <p>City: ${business.city || "Not provided"}</p>
                    <p>State: ${business.state || "Not provided"}</p>
                    <p>Owner Email: ${business.email || "Not provided"}</p>

                    ${
                        status === "approved"
                        ? business.is_premium
                            ? `<p>Featured: Yes</p>
                               <button onclick="removeFeatured('${business.id}')">Remove Feature</button>`
                            : `<p>Featured: No</p>
                               <button onclick="featureBusiness('${business.id}')">Feature Business</button>`
                        : ""
                    }

                    <button onclick="deleteBusiness('${business.id}')">Delete</button>

                    ${status === "rejected"
                        ? `<button onclick="restoreBusiness('${business.id}')">Restore to Pending</button>`
                        : ""}
                </div>
            `;
        });
    }

    // REFRESH ALL SECTIONS
    async function refreshAllSections() {
        await loadAdminStatistics();
        await loadPendingBusinesses();
        await loadBusinessesByStatus("approved", "approved-businesses");
        await loadBusinessesByStatus("rejected", "rejected-businesses");
    }

    // APPROVE BUSINESS
    window.approveBusiness = async function(businessId) {
        const { error } = await supabaseClient
            .from("businesses")
            .update({ status: "approved" })
            .eq("id", businessId);

        if (error) {
            alert(error.message);
            return;
        }

        alert("Business approved successfully!");
        await refreshAllSections();
    };

    // REJECT BUSINESS
    window.rejectBusiness = async function(businessId) {
        const { error } = await supabaseClient
            .from("businesses")
            .update({ status: "rejected" })
            .eq("id", businessId);

        if (error) {
            alert(error.message);
            return;
        }

        alert("Business rejected successfully!");
        await refreshAllSections();
    };

    // FEATURE BUSINESS
    window.featureBusiness = async function(businessId) {
        const confirmFeature = confirm(
            "Are you sure you want to feature this business?"
        );

        if (!confirmFeature) {
            return;
        }

        const { error } = await supabaseClient
            .from("businesses")
           .update({
    is_premium: true,
    premium_expires_at: null
})
            .eq("id", businessId)
            .eq("status", "approved");

        if (error) {
            alert("Could not feature business: " + error.message);
            return;
        }

        alert("Business featured successfully!");
        await refreshAllSections();
    };

    // REMOVE BUSINESS FROM FEATURED
    window.removeFeatured = async function(businessId) {
        const confirmRemove = confirm(
            "Are you sure you want to remove this business from Featured Businesses?"
        );

        if (!confirmRemove) {
            return;
        }

        const { error } = await supabaseClient
            .from("businesses")
            .update({
    is_premium: false,
    premium_expires_at: null
})
            .eq("id", businessId);

        if (error) {
            alert("Could not remove feature: " + error.message);
            return;
        }

        alert("Business removed from Featured Businesses!");
        await refreshAllSections();
    };

    // DELETE BUSINESS
    window.deleteBusiness = async function(businessId) {
        const confirmDelete = confirm(
            "Are you sure you want to permanently delete this business?"
        );

        if (!confirmDelete) {
            return;
        }

        const { error } = await supabaseClient
            .from("businesses")
            .delete()
            .eq("id", businessId);

        if (error) {
            alert(error.message);
            return;
        }

        alert("Business deleted successfully!");
        await refreshAllSections();
    };

    // RESTORE REJECTED BUSINESS
    window.restoreBusiness = async function(businessId) {
        const { error } = await supabaseClient
            .from("businesses")
            .update({ status: "pending" })
            .eq("id", businessId);

        if (error) {
            alert(error.message);
            return;
        }

        alert("Business restored to pending successfully!");
        await refreshAllSections();
    };

    // LOAD ALL SECTIONS
    await refreshAllSections();
});
