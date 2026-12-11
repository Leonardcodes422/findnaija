
console.log("ACCOUNT JS IS RUNNING");

const SUPABASE_URL = "https://xoupdnsjnvkwplfhkeuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_FqtKFqxLgzFJR54qQgwlPA_Qyz4mqVp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Account page connected to Supabase!");

const customerButton = document.getElementById("customer-account");
const businessButton = document.getElementById("business-account");
const accountFormContainer = document.getElementById("account-form-container");

// CUSTOMER REGISTRATION
customerButton.addEventListener("click", function () {

    accountFormContainer.innerHTML = `
        <h2>Customer Registration</h2>

        <form id="customer-form">
            <input type="text" id="customer-name" placeholder="Full Name" required>
            <input type="email" id="customer-email" placeholder="Email Address" required>
            <input type="password" id="customer-password" placeholder="Password" required>

            <button type="submit">Create Account</button>
            <button type="button" id="customer-login-button">
                Already have an account? Log in
            </button>
        </form>
    `;

    document.getElementById("customer-form").addEventListener("submit", async function (event) {

        event.preventDefault();

        const fullName = document.getElementById("customer-name").value;
        const email = document.getElementById("customer-email").value;
        const password = document.getElementById("customer-password").value;

        const { error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    account_type: "customer"
                }
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Customer account created successfully! Check your email if confirmation is required.");
    });

    // CUSTOMER LOGIN PAGE
    document.getElementById("customer-login-button").addEventListener("click", function () {

        accountFormContainer.innerHTML = `
            <h2>Customer Login</h2>

            <form id="customer-login-form">
                <input type="email" id="login-email" placeholder="Email Address" required>
                <input type="password" id="login-password" placeholder="Password" required>

                <button type="submit">Log In</button>
                <button type="button" id="customer-register-button">
                    New here? Create an account
                </button>
            </form>
        `;

        document.getElementById("customer-login-form").addEventListener("submit", async function (event) {

            event.preventDefault();

            const email = document.getElementById("login-email").value;
            const password = document.getElementById("login-password").value;

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                alert(error.message);
                return;
            }

            if (data.user.user_metadata.account_type !== "customer") {
                await supabaseClient.auth.signOut();
                alert("This account is not registered as a Customer.");
                return;
            }

            alert("Customer login successful!");
            window.location.href = "dashboard.html";
        });

        document.getElementById("customer-register-button").addEventListener("click", function () {
            customerButton.click();
        });
    });
});

// BUSINESS OWNER REGISTRATION
businessButton.addEventListener("click", function () {

    accountFormContainer.innerHTML = `
        <h2>Business Owner Registration</h2>

        <form id="business-owner-form">
            <input type="text" id="owner-name" placeholder="Full Name" required>
            <input type="text" id="owner-business" placeholder="Business Name" required>
            <input type="email" id="owner-email" placeholder="Email Address" required>
            <input type="password" id="owner-password" placeholder="Password" required>

            <button type="submit">Create Account</button>

            <button type="button" id="owner-login-button">
                Already have an account? Log in
            </button>
        </form>
    `;

    document.getElementById("business-owner-form").addEventListener("submit", async function (event) {

        event.preventDefault();

        const fullName = document.getElementById("owner-name").value;
        const businessName = document.getElementById("owner-business").value;
        const email = document.getElementById("owner-email").value;
        const password = document.getElementById("owner-password").value;

        const { error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    business_name: businessName,
                    account_type: "business_owner"
                }
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Business Owner account created successfully! Check your email if confirmation is required.");
    });

    // BUSINESS OWNER LOGIN PAGE
    document.getElementById("owner-login-button").addEventListener("click", function () {

        accountFormContainer.innerHTML = `
            <h2>Business Owner Login</h2>

            <form id="owner-login-form">
                <input type="email" id="owner-login-email" placeholder="Email Address" required>
                <input type="password" id="owner-login-password" placeholder="Password" required>

                <button type="submit">Log In</button>

               <button type="button" id="owner-register-button"
style="display:block !important; visibility:visible !important; opacity:1 !important; background:blue; color:white; padding:15px; margin:15px;">
    New here? Create an account
</button>
            </form>
        `;

        document.getElementById("owner-login-form").addEventListener("submit", async function (event) {

            event.preventDefault();

            const email = document.getElementById("owner-login-email").value;
            const password = document.getElementById("owner-login-password").value;

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                alert(error.message);
                return;
            }

            if (data.user.user_metadata.account_type !== "business_owner") {
                await supabaseClient.auth.signOut();
                alert("This account is not registered as a Business Owner.");
                return;
            }

            alert("Business Owner login successful!");
            window.location.href = "dashboard.html";
        });

        document.getElementById("owner-register-button").addEventListener("click", function () {
            businessButton.click();
        });
    });
});