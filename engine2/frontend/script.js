// Sample Tourist Place Data

const places = [

    {
        name: "Mysore Palace",
        location: "Mysuru",
        category: "Historical",
        budget: 100,
        rating: 4.9,
        duration: 2,
        image: "images/mysore.jpg"
    },

    {
        name: "Coorg",
        location: "Kodagu",
        category: "Hill Station",
        budget: 1500,
        rating: 4.7,
        duration: 24,
        image: "images/coorg.jpg"
    },

    {
        name: "Hampi",
        location: "Vijayanagara",
        category: "Historical",
        budget: 800,
        rating: 4.6,
        duration: 5,
        image: "images/hampi.jpg"
    },

    {
        name: "Gokarna Beach",
        location: "Gokarna",
        category: "Beach",
        budget: 500,
        rating: 4.5,
        duration: 4,
        image: "images/gokarna.jpg"
    },

    {
        name: "Nandi Hills",
        location: "Chikkaballapur",
        category: "Hill Station",
        budget: 300,
        rating: 4.4,
        duration: 3,
        image: "images/nandi.jpg"
    },

    {
        name: "Lalbagh Botanical Garden",
        location: "Bengaluru",
        category: "Garden",
        budget: 50,
        rating: 4.5,
        duration: 2,
        image: "images/lalbagh.jpg"
    },

    {
        name: "Cubbon Park",
        location: "Bengaluru",
        category: "Park",
        budget: 0,
        rating: 4.4,
        duration: 2,
        image: "images/cubbon.jpg"
    },

    {
        name: "Jog Falls",
        location: "Shivamogga",
        category: "Waterfall",
        budget: 100,
        rating: 4.7,
        duration: 3,
        image: "images/jogfalls.jpg"
    },

    {
        name: "Murudeshwar Temple",
        location: "Uttara Kannada",
        category: "Temple",
        budget: 200,
        rating: 4.6,
        duration: 3,
        image: "images/murudeshwar.jpg"
    },

    {
        name: "Kabini",
        location: "Mysuru",
        category: "Wildlife",
        budget: 2000,
        rating: 4.6,
        duration: 24,
        image: "images/kabini.jpg"
    },

        {
        name: "Udupi Sri Krishna Temple",
        location: "Udupi",
        category: "Temple",
        budget: 100,
        rating: 4.8,
        duration: 2,
        image: "images/udupi.jpg"
    },
    {
        name: "Chikmagalur",
        location: "Chikkamagaluru",
        category: "Hill Station",
        budget: 1200,
        rating: 4.7,
        duration: 24,
        image: "images/chikmagalur.jpg"
    },
    {
        name: "Bandipur National Park",
        location: "Chamarajanagar",
        category: "Wildlife",
        budget: 1500,
        rating: 4.6,
        duration: 5,
        image: "images/bandipur.jpg"
    },
    {
        name: "Dandeli",
        location: "Uttara Kannada",
        category: "Adventure",
        budget: 1000,
        rating: 4.5,
        duration: 24,
        image: "images/dandeli.jpg"
    },
    {
        name: "Belur Chennakeshava Temple",
        location: "Hassan",
        category: "Historical",
        budget: 100,
        rating: 4.8,
        duration: 2,
        image: "images/belur.jpg"
    },
    {
        name: "Halebidu Hoysaleswara Temple",
        location: "Hassan",
        category: "Historical",
        budget: 100,
        rating: 4.7,
        duration: 2,
        image: "images/halebidu.jpg"
    },
    {
        name: "Badami Cave Temples",
        location: "Bagalkot",
        category: "Historical",
        budget: 200,
        rating: 4.6,
        duration: 3,
        image: "images/badami.jpg"
    },
    {
        name: "Pattadakal",
        location: "Bagalkot",
        category: "Historical",
        budget: 100,
        rating: 4.7,
        duration: 2,
        image: "images/pattadakal.jpg"
    },
    {
        name: "Aihole",
        location: "Bagalkot",
        category: "Historical",
        budget: 100,
        rating: 4.5,
        duration: 2,
        image: "images/aihole.jpg"
    },
    {
        name: "Shravanabelagola",
        location: "Hassan",
        category: "Historical",
        budget: 100,
        rating: 4.6,
        duration: 3,
        image: "images/shravanabelagola.jpg"
    },
        {
        name: "Abbey Falls",
        location: "Kodagu",
        category: "Waterfall",
        budget: 100,
        rating: 4.6,
        duration: 2,
        image: "images/abbey.jpg"
    },
    {
        name: "Shivanasamudra Falls",
        location: "Mandya",
        category: "Waterfall",
        budget: 100,
        rating: 4.7,
        duration: 3,
        image: "images/shivanasamudra.jpg"
    },
    {
        name: "KRS Brindavan Gardens",
        location: "Mandya",
        category: "Garden",
        budget: 50,
        rating: 4.5,
        duration: 3,
        image: "images/brindavan.jpg"
    },
    {
        name: "Bannerghatta National Park",
        location: "Bengaluru",
        category: "Wildlife",
        budget: 300,
        rating: 4.4,
        duration: 4,
        image: "images/bannerghatta.jpg"
    },
    {
        name: "Gol Gumbaz",
        location: "Vijayapura",
        category: "Historical",
        budget: 100,
        rating: 4.7,
        duration: 2,
        image: "images/golgumbaz.jpg"
    },
    {
        name: "Kudremukh",
        location: "Chikkamagaluru",
        category: "Hill Station",
        budget: 1000,
        rating: 4.6,
        duration: 24,
        image: "images/kudremukh.jpg"
    },
    {
        name: "Agumbe",
        location: "Shivamogga",
        category: "Hill Station",
        budget: 500,
        rating: 4.5,
        duration: 5,
        image: "images/agumbe.jpg"
    },
    {
        name: "Maravanthe Beach",
        location: "Udupi",
        category: "Beach",
        budget: 100,
        rating: 4.6,
        duration: 3,
        image: "images/maravanthe.jpg"
    },
    {
        name: "Dharmasthala Temple",
        location: "Dakshina Kannada",
        category: "Temple",
        budget: 100,
        rating: 4.8,
        duration: 3,
        image: "images/dharmasthala.jpg"
    },
    {
        name: "Yana Caves",
        location: "Uttara Kannada",
        category: "Historical",
        budget: 200,
        rating: 4.6,
        duration: 4,
        image: "images/yana.jpg"
    },
    {
        name: "Srirangapatna",
        location: "Mandya",
        category: "Historical",
        budget: 150,
        rating: 4.7,
        duration: 3,
        image: "images/srirangapatna.jpg"
    },
    {
        name: "Chitradurga Fort",
        location: "Chitradurga",
        category: "Historical",
        budget: 100,
        rating: 4.7,
        duration: 3,
        image: "images/chitradurga.jpg"
    },
    {
        name: "Ranganathittu Bird Sanctuary",
        location: "Mandya",
        category: "Wildlife",
        budget: 200,
        rating: 4.5,
        duration: 3,
        image: "images/ranganathittu.jpg"
    },
    {
        name: "St. Mary's Island",
        location: "Udupi",
        category: "Beach",
        budget: 300,
        rating: 4.5,
        duration: 3,
        image: "images/stmarys.jpg"
    },
    {
        name: "Kaup Lighthouse",
        location: "Udupi",
        category: "Beach",
        budget: 100,
        rating: 4.5,
        duration: 2,
        image: "images/kaup.jpg"
    },
    {
        name: "Dubare Elephant Camp",
        location: "Kodagu",
        category: "Wildlife",
        budget: 500,
        rating: 4.4,
        duration: 4,
        image: "images/dubare.jpg"
    },
    {
        name: "Talakaveri",
        location: "Kodagu",
        category: "Temple",
        budget: 100,
        rating: 4.6,
        duration: 3,
        image: "images/talakaveri.jpg"
    },
    {
        name: "Raja's Seat",
        location: "Kodagu",
        category: "Hill Station",
        budget: 50,
        rating: 4.5,
        duration: 2,
        image: "images/rajaseat.jpg"
    },
    {
        name: "Chennakesava Temple",
        location: "Somanathapura",
        category: "Historical",
        budget: 100,
        rating: 4.8,
        duration: 2,
        image: "images/somanathapura.jpg"
    },
    {
        name: "Kittur Fort",
        location: "Belagavi",
        category: "Historical",
        budget: 50,
        rating: 4.4,
        duration: 2,
        image: "images/kittur.jpg"
    }

];


// Display Tourist Places

function displayPlaces(data) {

    const container =
        document.getElementById("placesContainer");

    container.innerHTML = "";

    document.getElementById("resultCount").textContent =
        "Total Results: " + data.length;

    if (data.length === 0) {

        container.innerHTML =
            "<p>No tourist places found.</p>";

        return;
    }

    data.forEach(place => {

        const card = document.createElement("div");

        card.className = "place-card";

        const img = document.createElement("img");
        img.src = place.image;
        img.alt = place.name;
        img.className = "place-image";

        const title = document.createElement("h3");
        title.textContent = place.name;

        const location = document.createElement("p");
        location.textContent = "Location: " + place.location;

        const category = document.createElement("p");
        category.textContent = "Category: " + place.category;

        const budget = document.createElement("p");
        budget.textContent = "Budget: ₹" + place.budget;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + place.rating + " / 5";

        const duration = document.createElement("p");
        duration.textContent =
            "Duration: " + place.duration + " hours";

        card.append(
            img,
            title,
            location,
            category,
            budget,
            rating,
            duration
        );

        container.appendChild(card);

    });

}


// Search Function

function searchPlaces() {

    const searchValue =
        document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const results = places.filter(place =>
        place.name.toLowerCase().includes(searchValue)
    );

    displayPlaces(results);

}


// Apply Filters

function applyFilters() {

    const category =
        document.getElementById("categoryFilter").value;

    const location =
        document.getElementById("locationFilter").value;

    const budget =
        document.getElementById("budgetFilter").value;

    const rating =
        document.getElementById("ratingFilter").value;

    const searchValue =
        document.getElementById("searchInput")
        .value.trim().toLowerCase();


    const results = places.filter(place => {

        return (

            (!searchValue ||
                place.name.toLowerCase().includes(searchValue))

            &&

            (!category ||
                place.category === category)

            &&

            (!location ||
                place.location === location)

            &&

            (!budget ||
                place.budget <= Number(budget))

            &&

            (!rating ||
                place.rating >= Number(rating))

        );

    });


    displayPlaces(results);

}


// Clear Filters

function clearFilters() {

    document.getElementById("searchInput").value = "";

    document.getElementById("categoryFilter").value = "";

    document.getElementById("locationFilter").value = "";

    document.getElementById("budgetFilter").value = "";

    document.getElementById("ratingFilter").value = "";

    displayPlaces(places);

}


// Display All Places When Website Opens

displayPlaces(places);