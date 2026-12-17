// ENGINE 2 - LOGIC AND RULE

// Function to calculate text relevance
function calculateTextRelevance(place, keyword) {

    keyword = String(keyword || "").toLowerCase().trim();

    if (keyword === "") {
        return 0;
    }

    let words = keyword.split(/\s+/);

    // Calculate matching score for a text field
    function getMatchScore(value) {

        value = String(value || "").toLowerCase();

        if (value === keyword) {
            return 1;
        }

        if (value.includes(keyword)) {
            return 0.8;
        }

        let matchedWords = words.filter(word =>
            value.includes(word)
        );

        return (matchedWords.length / words.length) * 0.5;
    }

    let nameScore = getMatchScore(place.name);
    let regionScore = getMatchScore(place.region);
    let categoryScore = getMatchScore(place.category);
    let descriptionScore = getMatchScore(place.description);

    let tagsScore = Math.max(
        0,
        ...(place.tags || []).map(tag => getMatchScore(tag))
    );

    // Weighted relevance calculation
    let relevanceScore =
        (0.35 * nameScore) +
        (0.10 * regionScore) +
        (0.25 * categoryScore) +
        (0.20 * tagsScore) +
        (0.10 * descriptionScore);

    return relevanceScore;
}
// Sample tourist place
let place = {
    name: "Coorg",
    category: "Hill Station",
    description: "Beautiful hill station with coffee plantations",
    rating: 4.6,
    popularity: 0.8
};

// User search
let keyword = "hill station";

// Calculate relevance
let result = calculateTextRelevance(place, keyword);

console.log("Tourist Place:", place.name);
console.log("Search Keyword:", keyword);
console.log("Text Relevance Score:", result);
// Function to calculate user preference matching
function calculatePreferenceMatch(place, preferences = {}) {

    let totalPreferences = 0;
    let matchedPreferences = 0;

    if (preferences.category) {
        totalPreferences++;

        if (place.category?.toLowerCase() === preferences.category.toLowerCase()) {
            matchedPreferences++;
        }
    }

    if (preferences.region) {
        totalPreferences++;

        if (place.region?.toLowerCase() === preferences.region.toLowerCase()) {
            matchedPreferences++;
        }
    }
        
    // Tags preference
if (Array.isArray(preferences.tags)) {
    preferences.tags.forEach(tag => {
        totalPreferences++;

        if ((place.tags || []).some(
            placeTag => placeTag.toLowerCase() === tag.toLowerCase()
        )) {
            matchedPreferences++;
        }
    });
}

// Best season preference
if (preferences.bestSeason) {
    totalPreferences++;

    if ((place.bestSeason || []).some(
        season => season.toLowerCase() === preferences.bestSeason.toLowerCase()
    )) {
        matchedPreferences++;
    }
}

    if (totalPreferences === 0) {
        return 0.5;
    }

    return matchedPreferences / totalPreferences;
}

// Function to calculate final ranking score

function calculateScore(place, keyword, preferences = {}) {
    

    let textRelevance = calculateTextRelevance(place, keyword);

    let preferenceMatch = calculatePreferenceMatch(place, preferences);

    let ratingScore = place.rating / 5;

    let popularityScore = place.popularity;

    let finalScore =
        (0.60 * textRelevance) +
        (0.20 * preferenceMatch) +
        (0.10 * ratingScore) +
        (0.10 * popularityScore);

    return finalScore;
}


let score = calculateScore(place, keyword);

console.log("Final Ranking Score:", score.toFixed(2));

// Function to sort tourist places by ranking score

// Function to sort tourist places by ranking score

function sortPlacesByScore(places, keyword = "", preferences = {}) {

    places.forEach(place => {
        place.score = calculateScore(place, keyword, preferences);
    });

    places.sort((a, b) => {

        // First: Highest score comes first
        if (b.score !== a.score) {
            return b.score - a.score;
        }

        // Second: Alphabetical order by place name
        let nameComparison = String(a.name || "")
            .localeCompare(String(b.name || ""));

        if (nameComparison !== 0) {
            return nameComparison;
        }

        // Third: Unique ID as tie-breaker
        return String(a.id || "")
            .localeCompare(String(b.id || ""));
    });

    return places;
}

const touristPlaces = [
    {
        id: "TP001",
        name: "Coorg",
        region: "Karnataka",
        category: "Hill Station",
        description: "Beautiful hill station with green mountains",
        tags: ["nature", "coffee", "mountains"],
        rating: 4.6,
        popularity: 0.8,
        budget: 1500,
        bestSeason: ["Winter", "Monsoon"]
    },
    {
        id: "TP002",
        name: "Mysore",
        region: "Karnataka",
        category: "Historical",
        description: "Famous for Mysore Palace and history",
        tags: ["heritage", "palace", "culture"],
        rating: 4.5,
        popularity: 0.9,
        budget: 2500,
        bestSeason: ["Winter"]
    },
    {
        id: "TP003",
        name: "Ooty",
        region: "Tamil Nadu",
        category: "Hill Station",
        description: "Popular hill station with beautiful gardens",
        tags: ["nature", "gardens", "mountains"],
        rating: 4.7,
        popularity: 0.85,
        budget: 4000,
        bestSeason: ["Summer", "Winter"]
    }
];
// Function to check unique IDs

function validateUniquePlaceIds(places) {

    let seenIds = new Set();

    for (let place of places) {

        if (!place.id || seenIds.has(place.id)) {
            return false;
        }

        seenIds.add(place.id);
    }

    return true;
}

// Test unique IDs

console.log("\n===== UNIQUE ID TEST =====");

console.log(
    "All IDs are unique:",
    validateUniquePlaceIds(touristPlaces)
);
// Test duplicate ID detection

let duplicateTestPlaces = [
    ...touristPlaces,
    {
        ...touristPlaces[0],
        name: "Duplicate Coorg"
    }
];

console.log("\n===== DUPLICATE ID TEST =====");

console.log(
    "Duplicate ID detected:",
    !validateUniquePlaceIds(duplicateTestPlaces)
);
// Sort tourist places

const sortedPlaces = sortPlacesByScore(touristPlaces, keyword);

// Display sorted results

console.log("\nSorted Tourist Places:");

sortedPlaces.forEach(place => {
    console.log(place.name + " - Score: " + place.score.toFixed(2));
});

// ======================================
// ENGINE 2 - SEARCH AND FILTER FEATURES
// ======================================

// Search tourist places by keyword
function searchPlaces(places, keyword) {

    keyword = keyword.toLowerCase().trim();

    if (keyword === "") {
        return places;
    }

    return places.filter(place => {

        let name = (place.name || "").toLowerCase();
        let region = (place.region || "").toLowerCase();
        let category = (place.category || "").toLowerCase();
        let description = (place.description || "").toLowerCase();

        let tags = (place.tags || [])
            .map(tag => String(tag).toLowerCase());

        return (
            name.includes(keyword) ||
            region.includes(keyword) ||
            category.includes(keyword) ||
            description.includes(keyword) ||
            tags.some(tag => tag.includes(keyword))
        );
    });
}


// Filter tourist places
function filterPlaces(places, filters = {}) {

    return places.filter(place => {

        // Region filter
        if (filters.region &&
            place.region?.toLowerCase() !== filters.region.toLowerCase()) {
            return false;
        }

        // Category filter
        if (filters.category &&
            place.category?.toLowerCase() !== filters.category.toLowerCase()) {
            return false;
        }

        // Budget filter
        if (filters.budgetBand) {

            let budget = place.budget;

            if (typeof budget !== "number") {
                return false;
            }

            if (filters.budgetBand === "Low" && budget > 2000) {
                return false;
            }

            if (filters.budgetBand === "Medium" &&
                (budget < 2001 || budget > 7000)) {
                return false;
            }

            if (filters.budgetBand === "High" && budget <= 7000) {
                return false;
            }
        }

        // Minimum rating filter
        if (filters.minRating !== undefined &&
            (typeof place.rating !== "number" ||
             place.rating < filters.minRating)) {
            return false;
        }

        // Best season filter
        if (filters.bestSeason &&
            !(place.bestSeason || []).some(
                season => season.toLowerCase() === filters.bestSeason.toLowerCase()
            )) {
            return false;
        }

        return true;
    });
}


// Search and apply all selected filters
function searchAndFilterPlaces(places, keyword = "", filters = {}, preferences = {}) {
    let results = searchPlaces(places, keyword);

    results = filterPlaces(results, filters);

    return sortPlacesByScore(results, keyword, preferences);
console.log("\nSearch and Filter Features Added Successfully!");
}

// ======================================
// TESTING SEARCH AND FILTER FEATURES
// ======================================

console.log("\n===== FILTER TESTING =====");

// Test 1: Search by category
let categoryResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    { category: "Hill Station" }
);

console.log("\nHill Station Results:");
categoryResults.forEach(place => console.log(place.name));


// Test 2: Search by region
let regionResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    { region: "Karnataka" }
);

console.log("\nKarnataka Results:");
regionResults.forEach(place => console.log(place.name));


// Test 3: Search by budget
let budgetResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    { budgetBand: "Low" }
);

console.log("\nLow Budget Results:");
budgetResults.forEach(place => console.log(place.name));


// Test 4: Minimum rating
let ratingResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    { minRating: 4.6 }
);

console.log("\nMinimum Rating Results:");
ratingResults.forEach(place => console.log(place.name));

// TEST 5: Description Search

let descriptionResults = searchAndFilterPlaces(
    touristPlaces,
    "palace"
);

console.log("\nDescription Search Results:");
descriptionResults.forEach(place => console.log(place.name));


// TEST 6: Tag Search

let tagResults = searchAndFilterPlaces(
    touristPlaces,
    "coffee"
);

console.log("\nTag Search Results:");
tagResults.forEach(place => console.log(place.name));

// TEST 7: Best Season Filter

let seasonResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    { bestSeason: "Winter" }
);

console.log("\nWinter Season Results:");
seasonResults.forEach(place => console.log(place.name));

// TEST 8: Combined Filters

let combinedResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    {
        category: "Hill Station",
        budgetBand: "Medium",
        minRating: 4.6
    }
);

console.log("\nCombined Filter Results:");

combinedResults.forEach(place => console.log(place.name));
// TEST 9: User Preference Ranking

let preferenceResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    {},
    { category: "Historical" }
);

console.log("\n===== USER PREFERENCE RANKING TEST =====");

preferenceResults.forEach(place => {
    console.log(place.name + " - Score: " + place.score.toFixed(2));
});

// TEST 9: Empty Search Results

let emptyResults = searchAndFilterPlaces(
    touristPlaces,
    "Atlantis"
);

console.log("\nEmpty Search Results:");

if (emptyResults.length === 0) {
    console.log("No tourist places found.");
} 

else 
    {
    emptyResults.forEach(place => console.log(place.name));
}

// ======================================
// ENGINE 2 - PAGINATION
// ======================================

function paginatePlaces(places, page = 1, pageSize = 20) {
    pageSize = Math.min(Math.max(1, pageSize), 20);
    const totalResults = places.length;

    const totalPages = Math.ceil(totalResults / pageSize);

    if (page < 1 || page > totalPages) {
        return {
            results: [],
            currentPage: page,
            totalPages: totalPages,
            totalResults: totalResults
        };
    }

    const startIndex = (page - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    const pageResults = places.slice(startIndex, endIndex);

    return {
        results: pageResults,
        currentPage: page,
        totalPages: totalPages,
        totalResults: totalResults
    };
}
console.log("\n===== TAGS PREFERENCE TEST =====");

let tagPreferenceResults = searchAndFilterPlaces(
    touristPlaces,
    "",
    {},
    { tags: ["Nature"] }
);

tagPreferenceResults.forEach(place => {
    console.log(place.name + " - Score: " + place.score.toFixed(2));
});

console.log("\nPagination Feature Added Successfully!");

// ======================================
// TEST 10: PAGINATION
// ======================================

let pageOne = paginatePlaces(touristPlaces, 1, 2);

console.log("\n===== PAGINATION TEST =====");

console.log("Current Page:", pageOne.currentPage);
console.log("Total Pages:", pageOne.totalPages);
console.log("Total Results:", pageOne.totalResults);

console.log("\nPage 1 Results:");

pageOne.results.forEach(place => console.log(place.name));


let pageTwo = paginatePlaces(touristPlaces, 2, 2);

console.log("\nPage 2 Results:");

pageTwo.results.forEach(place => console.log(place.name));

// TEST 11: Search with Pagination

function searchWithPagination(places, keyword, filters, page) {

    let results = searchAndFilterPlaces(
        places,
        keyword,
        filters
    );

    return paginatePlaces(results, page, 20);
}

let searchPage = searchWithPagination(
    touristPlaces,
    "",
    { region: "Karnataka" },
    1
);

console.log("\n===== SEARCH WITH PAGINATION =====");

console.log("Current Page:", searchPage.currentPage);
console.log("Total Results:", searchPage.totalResults);

searchPage.results.forEach(place => console.log(place.name));

// TEST 12: Stable Ranking Order

let firstSearch = searchAndFilterPlaces(
    [...touristPlaces],
    "hill station"
);

let secondSearch = searchAndFilterPlaces(
    [...touristPlaces],
    "hill station"
);

console.log("\n===== STABLE RANKING TEST =====");

console.log("First Search Order:");

firstSearch.forEach(place => console.log(place.name));

console.log("\nSecond Search Order:");

secondSearch.forEach(place => console.log(place.name));

let stableOrder = firstSearch.every(
    (place, index) => place.name === secondSearch[index].name
);

console.log("\nRanking Order Stable:", stableOrder);

// TEST 13: Maximum Page Size

let limitTest = paginatePlaces(touristPlaces, 1, 50);

console.log("\n===== MAXIMUM PAGE SIZE TEST =====");
console.log("Requested Page Size: 50");
console.log("Actual Results Per Page:", limitTest.results.length);

// TEST 14: Pagination with 25 Places

let testPlaces = Array.from({ length: 25 }, (_, index) => ({
    ...touristPlaces[0],
    name: `Test Place ${index + 1}`
}));

let testPageOne = paginatePlaces(testPlaces, 1, 20);
let testPageTwo = paginatePlaces(testPlaces, 2, 20);

console.log("\n===== 25 PLACES PAGINATION TEST =====");

console.log("Total Places:", testPlaces.length);

console.log("Page 1 Results:", testPageOne.results.length);

console.log("Page 2 Results:", testPageTwo.results.length);

// TEST 15: PERFORMANCE TEST WITH 10000 PLACES

let largeDataset = Array.from({ length: 10000 }, (_, index) => ({
    ...touristPlaces[index % touristPlaces.length],
    name: `Tourist Place ${index + 1}`
}));

console.log("\n===== 10000 PLACES PERFORMANCE TEST =====");

console.log("Total Places:", largeDataset.length);

let startTime = process.hrtime.bigint();

let largeResults = searchAndFilterPlaces(
    largeDataset,
    "hill station"
);

let firstPage = paginatePlaces(
    largeResults,
    1,
    20
);

let endTime = process.hrtime.bigint();

let executionTime =
    Number(endTime - startTime) / 1000000;

console.log("Search Results:", largeResults.length);

console.log("Page 1 Results:", firstPage.results.length);

console.log("Total Pages:", firstPage.totalPages);

console.log("Execution Time:", executionTime.toFixed(2), "ms");