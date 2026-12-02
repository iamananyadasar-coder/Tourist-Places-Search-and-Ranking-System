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