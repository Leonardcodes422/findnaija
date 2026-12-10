const SUPABASE_URL = "https://xoupdnsjnvkwplfhkeuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_FqtKFqxLgzFJR54qQgwlPA_Qyz4mqVp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Regisration page connected to Supabase!");
const businessForm = document.getElementById("business-form");
businessForm.addEventListener("submit", async function(event) {
    console.log("Business form submitted!");

    event.preventDefault();

    const { data, error } = await
    supabaseClient.auth.getUser();

      if (error || !data.user) {
        alert("please log in before registering your business.");
              window.location.href = "account.html";
                  return;
    }
    if (data.user.user_metadata.account_type !== "business_owner") {
    alert("Only Business Owners can register a business.");
    return;
}

    const user = data.user;

const businessName = document.getElementById("business-name").value;
const category = document.getElementById("business-category").value;
const description = document.getElementById("business-description").value;
const phone = document.getElementById("business-phone").value;
const whatsapp = document.getElementById("business-whatsapp").value;
const address = document.getElementById("business-address").value;
const city = document.getElementById("business-city").value;
const state = document.getElementById("business-state").value;
const logoFile = document.getElementById("business-logo").files[0];
let logoUrl = null;
if (logoFile) {
    const filePath = user.id + "/" + Date.now() + "-" + logoFile.name;

    const { data: uploadData, error: uploadError } = await supabaseClient
        .storage
        .from("business-logos")
        .upload(filePath, logoFile);

    if (uploadError) {
        alert(uploadError.message);
        return;
    }

    const { data: publicUrlData } = supabaseClient
        .storage
        .from("business-logos")
        .getPublicUrl(filePath);

    logoUrl = publicUrlData.publicUrl;
}
const { error: insertError } = await supabaseClient
    .from("businesses")
    .insert({
        business_name: businessName,
        category: category,
        description: description,
        phone: phone,
        whatsapp: whatsapp,
        address: address,
        city: city,
        state: state,
        logo_url: logoUrl,
        owner_id: user.id,
        status: "pending",
        is_premium: false
    });

if (insertError) {
    alert(insertError.message);
    return;
}

alert("Business submitted successfully! Awaiting admin approval.");

businessForm.reset();
    
});