
const SUPABASE_URL = "https://xoupdnsjnvkwplfhkeuc.supabase.co";
const SUPABASE_KEY = "sb_publishable_FqtKFqxLgzFJR54qQgwlPA_Qyz4mqVp";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase client:", supabaseClient);

async function testDatabase() {
    const { data, error } = await supabaseClient
        .from("businesses")
        .select("id")
        .limit(1);

    if (error) {
        console.error("Database error:", error.message);
        return;
    }

    console.log("Database connected successfully:", data);
}

testDatabase();

console.log("Welcome to FindNaija!");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

function showWelcome() {
    console.log("Welcome from the function!");
}

showWelcome();

function checkPropertySearch(searchTerm) {
    searchTerm = searchTerm.toLowerCase().trim();

    // Perfume & Fragrance
    if (
        searchTerm.includes("perfume") ||
        searchTerm.includes("fragrance")
    ) {
        return "Perfume & Fragrance";
    }

    // Gym & Fitness
    if (
        searchTerm.includes("gym") ||
        searchTerm.includes("fitness")
    ) {
        return "Gym & Fitness";
    }

    // Laundry
    if (
        searchTerm.includes("laundry") ||
        searchTerm.includes("laundary") ||
        searchTerm.includes("dry cleaning")
    ) {
        return "Laundry";
    }

    // Restaurants
    if (
        searchTerm.includes("restaurant") ||
        searchTerm.includes("food")
    ) {
        return "Restaurants";
    }

    // Mechanics
    if (
        searchTerm.includes("mechanic") ||
        searchTerm.includes("car repair")
    ) {
        return "Mechanics";
    }

    // Furniture
    if (searchTerm.includes("furniture shop")) {
        return "Furniture";
    }

    // Aluminium & Glass Work
    if (
        searchTerm.includes("aluminium") ||
        searchTerm.includes("aluminim") ||
        searchTerm.includes("glass window") ||
        searchTerm.includes("glass door") ||
        searchTerm.includes("sliding window") ||
        searchTerm.includes("glass partition")
    ) {
        return "Aluminium & Glass Work";
    }

    // Plumbing Services
    if (
        searchTerm.includes("plumber") ||
        searchTerm.includes("plumbing")
    ) {
        return "Plumbing Services";
    }

    // Electrical Services
    if (
        searchTerm.includes("electrical services") ||
        searchTerm.includes("electrician")
    ) {
        return "Electrical Services";
    }

    // Painting Services
    if (
        searchTerm.includes("painter") ||
        searchTerm.includes("painting")
    ) {
        return "Painting Services";
    }

    // Phone Vendors
    if (
        searchTerm.includes("phone vendor") ||
        searchTerm.includes("phone shop") ||
        searchTerm.includes("phone seller")
    ) {
        return "Phone Vendors";
    }

    // Phone Repair Services
    if (
        searchTerm.includes("phone repair") ||
        searchTerm.includes("mobile phone repair") ||
        searchTerm.includes("phone fixing")
    ) {
        return "Phone Repair Services";
    }

    // Furniture Materials & Supplies
    if (
        searchTerm.includes("furniture materials") ||
        searchTerm.includes("foam materials") ||
        searchTerm.includes("furniture accessories")
    ) {
        return "Furniture Materials & Supplies";
    }

    // Building Materials & Supplies
    if (
        searchTerm.includes("building materials") ||
        searchTerm.includes("cement") ||
        searchTerm.includes("building blocks") ||
        searchTerm.includes("iron rods") ||
        searchTerm.includes("roofing sheets") ||
        searchTerm.includes("nails") ||
        searchTerm.includes("sharp sand") ||
        searchTerm.includes("granite")
    ) {
        return "Building Materials & Supplies";
    }

    // Electrical Materials & Supplies
    if (
        searchTerm.includes("electrical materials") ||
        searchTerm.includes("electrical wires") ||
        searchTerm.includes("electric cables") ||
        searchTerm.includes("light switches") ||
        searchTerm.includes("electircal sockets") ||
        searchTerm.includes("circuit breakers") ||
        searchTerm.includes("electrical supplies")
    ) {
        return "Electrical Materials & Supplies";
    }

    // Plumbing Materials Supplies
    if (
        searchTerm.includes("plumbing materials") ||
        searchTerm.includes("water pipes") ||
        searchTerm.includes("pvc pipes") ||
        searchTerm.includes("plumbing fittings") ||
        searchTerm.includes("water tapes") ||
        searchTerm.includes("bathroom fittings") ||
        searchTerm.includes("water tanks") ||
        searchTerm.includes("plumbing supplies")
    ) {
        return "Plumbing Materials Supplies";
    }

    // Automobile Spare Parts & Accessories
    if (
        searchTerm.includes("car spare parts") ||
        searchTerm.includes("engine parts") ||
        searchTerm.includes("break pads") ||
        searchTerm.includes("brake pads") ||
        searchTerm.includes("car batteries") ||
        searchTerm.includes("car tyres") ||
        searchTerm.includes("car accessories")
    ) {
        return "Automobile Spare Parts & Accessories";
    }

    // Wristwatches & Jewellery Stores
    if (
        searchTerm.includes("wristwatch") ||
        searchTerm.includes("watches") ||
        searchTerm.includes("jewellery") ||
        searchTerm.includes("jewelry") ||
        searchTerm.includes("necklace") ||
        searchTerm.includes("bracelet")
    ) {
        return "Wristwatches & Jewellery Stores";
    }

    // Bakeries
    if (
        searchTerm.includes("cake baker") ||
        searchTerm.includes("bakery") ||
        searchTerm.includes("bakeries")
    ) {
        return "Bakeries";
    }

    // Web Development & Design Services
    if (
        searchTerm.includes("web developer") ||
        searchTerm.includes("website developer") ||
        searchTerm.includes("web designer") ||
        searchTerm.includes("website designer") ||
        searchTerm.includes("web design") ||
        searchTerm.includes("website design")
    ) {
        return "Web Development & Design Services";
    }

    // Photography Services
    if (
        searchTerm.includes("photography") ||
        searchTerm.includes("photographer") ||
        searchTerm.includes("photo studio")
    ) {
        return "Photography Services";
    }

    // Barbershops
    if (searchTerm.includes("barber")) {
        return "Barbershops";
    }

    // Nail Technicians
    if (
        searchTerm.includes("nail tech") ||
        searchTerm.includes("nail technician") ||
        searchTerm.includes("nail artist")
    ) {
        return "Nail Technicians";
    }

    // Make-up Artists
    if (
        searchTerm.includes("makeup artist") ||
        searchTerm.includes("make-up artist")
    ) {
        return "Make-up Artists";
    }

    // Fashion Boutiques
    if (
        searchTerm.includes("fashion boutiques") ||
        searchTerm.includes("clothing shop") ||
        searchTerm.includes("fashion store") ||
        searchTerm.includes("clothing boutique") ||
        searchTerm.includes("clothes store")
    ) {
        return "Fashion Boutiques";
    }

    // Supermarkets
    if (
        searchTerm.includes("supermarkets") ||
        searchTerm.includes("supermarket") ||
        searchTerm.includes("provision store")
    ) {
        return "Supermarkets";
    }

    // Hospitals & Clinics
    if (
        searchTerm.includes("hospital") ||
        searchTerm.includes("clinic") ||
        searchTerm.includes("medical center")
    ) {
        return "Hospitals & Clinics";
    }

    // Livestock Feeds
    if (
        searchTerm.includes("livestock feed") ||
        searchTerm.includes("poultry feed") ||
        searchTerm.includes("animal feed")
    ) {
        return "Livestock Feeds";
    }

    // Veterinary & Animal Medication
    if (
        searchTerm.includes("veterinary medicine") ||
        searchTerm.includes("veterinary drugs") ||
        searchTerm.includes("animal medication") ||
        searchTerm.includes("livestock drugs")
    ) {
        return "Veterinary & Animal Medication";
    }

    // Agricultural Equipment & Machinery
    if (
        searchTerm.includes("tractor") ||
        searchTerm.includes("farm equipment") ||
        searchTerm.includes("farm tools")
    ) {
        return "Agricultural Equipment & Machinery";
    }

    // Seeds & Fertilizers
    if (
        searchTerm.includes("seed") ||
        searchTerm.includes("fertilizer") ||
        searchTerm.includes("farm chemicals")
    ) {
        return "Seeds & Fertilizers";
    }

    // Farm Produce & Agro Dealers
    if (
        searchTerm.includes("farm produce") ||
        searchTerm.includes("agricultural produce") ||
        searchTerm.includes("grain dealer") ||
        searchTerm.includes("grain shop")
    ) {
        return "Farm Produce & Agro Dealers";
    }

    // Bus Transport Companies
    if (
        searchTerm.includes("bus transport") ||
        searchTerm.includes("bus booking") ||
        searchTerm.includes("bus company") ||
        searchTerm.includes("transport services") ||
        searchTerm.includes("road transport")
    ) {
        return "Bus Transport Companies";
    }

    // Logistics & Delivery Services
    if (
        searchTerm.includes("logistics company") ||
        searchTerm.includes("delivery services") ||
        searchTerm.includes("dispatch rider")
    ) {
        return "Logistics & Delivery Services";
    }

    // Moving & Relocation Services
    if (
        searchTerm.includes("moving services") ||
        searchTerm.includes("house relocation") ||
        searchTerm.includes("packing and moving") ||
        searchTerm.includes("furniture moving") ||
        searchTerm.includes("home moving")
    ) {
        return "Moving & Relocation Services";
    }

    // Cleaning Services
    if (
        searchTerm.includes("cleaner") ||
        searchTerm.includes("clean")
    ) {
        return "Cleaning Services";
    }

    // Tiling Services
    if (
        searchTerm.includes("tilling") ||
        searchTerm.includes("tiling") ||
        searchTerm.includes("tiler") ||
        searchTerm.includes("tile installation")
    ) {
        return "Tiling Services";
    }

    // Beauty Salons
    if (
        searchTerm.includes("beauty salons") ||
        searchTerm.includes("beauty salon") ||
        searchTerm.includes("hair salon") ||
        searchTerm.includes("hair braiding") ||
        searchTerm.includes("hair styling")
    ) {
        return "Beauty Salons";
    }

    // Spa & Wellness Centers
    if (
        searchTerm.includes("spa") ||
        searchTerm.includes("massage services") ||
        searchTerm.includes("wellness center") ||
        searchTerm.includes("body treatment")
    ) {
        return "Spa & Wellness Centers";
    }

    // Solar Installation & Services
    if (
        searchTerm.includes("solar installation") ||
        searchTerm.includes("solar installer") ||
        searchTerm.includes("solar system") ||
        searchTerm.includes("solar energy")
    ) {
        return "Solar Installation & Services";
    }

    // Satellite & DSTV Installation
    if (
        searchTerm.includes("satellite installation") ||
        searchTerm.includes("satellite dish") ||
        searchTerm.includes("dstv installation") ||
        searchTerm.includes("dstv installer")
    ) {
        return "Satellite & DSTV Installation";
    }

    // CCTV & Security Systems Installation
    if (
        searchTerm.includes("cctv installation") ||
        searchTerm.includes("security camera installation") ||
        searchTerm.includes("cctv installer") ||
        searchTerm.includes("electric fence installation")
    ) {
        return "CCTV & Security Systems Installation";
    }

    // Tailoring Services
    if (
        searchTerm.includes("tailor") ||
        searchTerm.includes("tailoring")
    ) {
        return "Tailoring Services";
    }

    // Hotels
    if (
        searchTerm.includes("hotel") ||
        searchTerm.includes("hotels")
    ) {
        return "Hotels";
    }

    // Housing Agent
    if (searchTerm.includes("housing")) {
        return "Housing Agent";
    }

    // Property Agent
    if (searchTerm.includes("property")) {
        return "Property Agent";
    }

    // Real Estate Agent
    if (searchTerm.includes("real estate")) {
        return "Real Estate Agent";
    }

    // House for Rent
    if (
        searchTerm.includes("house") &&
        searchTerm.includes("rent")
    ) {
        return "House for Rent";
    }

    // Apartment for Rent
    if (
        searchTerm.includes("apartment") &&
        searchTerm.includes("rent")
    ) {
        return "Apartment for Rent";
    }

    // Cars for Rent
    if (
        searchTerm.includes("car") &&
        (searchTerm.includes("rent") || searchTerm.includes("rental"))
    ) {
        return "Cars for Rent";
    }

    // Cars for Sale
    if (
        searchTerm.includes("car") &&
        (searchTerm.includes("sale") || searchTerm.includes("buy"))
    ) {
        return "Cars for Sale";
    }

    // Shop for Rent
    if (
        searchTerm.includes("shop") &&
        (searchTerm.includes("rent") || searchTerm.includes("rental"))
    ) {
        return "Shop for Rent";
    }

    // General Rental Searches
    if (
        searchTerm.includes("rent") ||
        searchTerm.includes("rental")
    ) {
        return "Rental Properties";
    }

    // Houses for Sale
    if (
        searchTerm.includes("house") &&
        (searchTerm.includes("sale") || searchTerm.includes("buy"))
    ) {
        return "Houses for Sale";
    }

    // Apartments for Sale
    if (
        searchTerm.includes("apartment") &&
        (searchTerm.includes("sale") || searchTerm.includes("buy"))
    ) {
        return "Apartments for Sale";
    }

    // Land for Sale
    if (
        searchTerm.includes("land") &&
        (searchTerm.includes("sale") || searchTerm.includes("buy"))
    ) {
        return "Land for Sale";
    }

    // Shortlet Apartment for Rent
    if (
        searchTerm.includes("shortlet") ||
        searchTerm.includes("short let") ||
        searchTerm.includes("short stay apartment")
    ) {
        return "Shortlet Apartment for Rent";
    }

    // General Sale Searches
    if (
        searchTerm.includes("sale") ||
        searchTerm.includes("buy")
    ) {
        return "Properties for Sale";
    }

    return false;
}


// DISPLAY BUSINESS RESULTS

function displayBusinesses(data) {
    searchResults.innerHTML = "";

    if (!data || data.length === 0) {
        searchResults.textContent = "No approved businesses found.";
        return;
    }

    data.forEach(function(business) {
        const businessCard = document.createElement("div");
        const businessLogo = document.createElement("img");

        if (business.logo_url) {
            businessLogo.src = business.logo_url;
            businessLogo.alt = business.business_name + " logo";
            businessLogo.className = "business-logo";
        } else {
            businessLogo.style.display = "none";
        }

        const businessName = document.createElement("h3");
        businessName.textContent = business.business_name;

        const businessCategory = document.createElement("p");
        businessCategory.textContent = business.category;

        const businessDescription = document.createElement("p");
        businessDescription.textContent = business.description || "";

        const businessPhone = document.createElement("a");

        if (business.phone) {
            businessPhone.href = "tel:" + business.phone;
            businessPhone.textContent = "Call: " + business.phone;
        } else {
            businessPhone.textContent = "Phone: Not provided";
        }

        const businessWhatsApp = document.createElement("a");

        if (business.whatsapp) {
            const whatsappNumber = business.whatsapp.replace(/\D/g, "");

            const internationalNumber = whatsappNumber.startsWith("0")
                ? "234" + whatsappNumber.slice(1)
                : whatsappNumber;

            businessWhatsApp.href = "https://wa.me/" + internationalNumber;
            businessWhatsApp.target = "_blank";
            businessWhatsApp.rel = "noopener noreferrer";
            businessWhatsApp.textContent = "Chat on WhatsApp";
        } else {
            businessWhatsApp.textContent = "WhatsApp: Not provided";
        }

        businessCard.appendChild(businessLogo);
        businessCard.appendChild(businessName);
        businessCard.appendChild(businessCategory);
        businessCard.appendChild(businessDescription);
        businessCard.appendChild(businessPhone);
        businessCard.appendChild(businessWhatsApp);

        searchResults.appendChild(businessCard);
    });
}


// SEARCH BUSINESSES BY CATEGORY

async function searchBusinesses(category) {
    const { data, error } = await supabaseClient
        .from("businesses")
        .select("*")
        .eq("category", category)
        .eq("status", "approved");

    if (error) {
        console.error("Search error:", error.message);
        searchResults.textContent = "Something went wrong. Please try again.";
        return;
    }

    console.log("Category being searched:", category);
    console.log("Businesses returned:", data);

    displayBusinesses(data);
}


// SEARCH BUSINESSES BY NAME OR DESCRIPTION

async function searchBusinessesByTerm(searchTerm) {
    const { data, error } = await supabaseClient
        .from("businesses")
        .select("*")
        .eq("status", "approved")
        .or(
            `business_name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,category.ilike.%${searchTerm}%`
        );

    if (error) {
        console.error("Business search error:", error.message);
        searchResults.textContent = "Something went wrong. Please try again.";
        return;
    }

    console.log("Business name or service search:", searchTerm);
    console.log("Businesses returned:", data);

    displayBusinesses(data);
}


// HOMEPAGE SEARCH FORM

searchForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm === "") {
        searchResults.textContent = "Please enter a business or service.";
        return;
    }

    if (searchTerm === "agent") {
        searchResults.innerHTML = `
            <p>Which type of agent are you looking for?</p>
            <button type="button">Housing Agent</button>
            <button type="button">Property Agent</button>
            <button type="button">Real Estate Agent</button>
        `;

        const agentButtons = searchResults.querySelectorAll("button");

        agentButtons.forEach(function(button) {
            button.addEventListener("click", async function() {
                await searchBusinesses(button.textContent);
            });
        });

        return;
    }

    const category = checkPropertySearch(searchTerm);

    console.log("Search term:", searchTerm);
    console.log("Detected category:", category);

    if (category) {
        await searchBusinesses(category);
    } else {
        await searchBusinessesByTerm(searchTerm);
    }
});


// LOAD FEATURED BUSINESSES

async function loadFeaturedBusinesses() {
    const featuredContainer = document.getElementById(
        "featured-businesses-container"
    );

    if (!featuredContainer) {
        return;
    }

    const { data, error } = await supabaseClient
        .from("businesses")
        .select("*")
        .eq("status", "approved")
        .eq("is_premium", true);

    if (error) {
        console.error("Featured businesses error:", error.message);
        featuredContainer.textContent = "Could not load featured businesses.";
        return;
    }

    featuredContainer.innerHTML = "";

    if (data.length === 0) {
        featuredContainer.textContent = "No featured businesses yet.";
        return;
    }

    data.forEach(function(business) {
        const card = document.createElement("div");
        card.className = "featured-business-card";

        if (business.logo_url) {
            const logo = document.createElement("img");
            logo.src = business.logo_url;
            logo.alt = business.business_name + " logo";
            logo.className = "business-logo";
            card.appendChild(logo);
        }

        const name = document.createElement("h3");
        name.textContent = business.business_name;

        const category = document.createElement("p");
        category.textContent = business.category;

        const description = document.createElement("p");
        description.textContent = business.description || "";

        const isPaidPremium =
    business.premium_expires_at &&
    new Date(business.premium_expires_at) > new Date();

const badge = document.createElement("span");

badge.className = isPaidPremium
    ? "premium-badge"
    : "featured-badge";

badge.textContent = isPaidPremium
    ? "⭐ PREMIUM"
    : "FEATURED";
        card.appendChild(badge);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(description);

        featuredContainer.appendChild(card);
    });
}

loadFeaturedBusinesses();
