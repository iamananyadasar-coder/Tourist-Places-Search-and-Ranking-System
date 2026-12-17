// ENGINE 3 - RANKING ENGINE INTEGRATION

function calculateTextRelevance(place, keyword) {
    keyword = String(keyword || "").toLowerCase().trim();

    if (!keyword) return 0;

    const words = keyword.split(/\s+/);

    function getMatchScore(value) {
        value = String(value || "").toLowerCase();

        if (value === keyword) return 1;
        if (value.includes(keyword)) return 0.8;

        const matchedWords = words.filter(word =>
            value.includes(word)
        );

        return (matchedWords.length / words.length) * 0.5;
    }

    const nameScore = getMatchScore(place.name);
    const regionScore = getMatchScore(place.region);
    const categoryScore = getMatchScore(place.category);
    const descriptionScore = getMatchScore(place.description);

    const tagsScore = Math.max(
        0,
        ...(place.tags || []).map(tag => getMatchScore(tag))
    );

    return (
        0.35 * nameScore +
        0.10 * regionScore +
        0.25 * categoryScore +
        0.20 * tagsScore +
        0.10 * descriptionScore
    );
}

function calculatePreferenceMatch(place, preferences = {}) {
    let total = 0;
    let matched = 0;

    if (preferences.category) {
        total++;
        if (place.category?.toLowerCase() === preferences.category.toLowerCase()) {
            matched++;
        }
    }

    if (preferences.region) {
        total++;
        if (place.region?.toLowerCase() === preferences.region.toLowerCase()) {
            matched++;
        }
    }

    if (total === 0) return 0.5;

    return matched / total;
}

function calculateScore(place, keyword, preferences = {}) {
    const textRelevance = calculateTextRelevance(place, keyword);
    const preferenceMatch = calculatePreferenceMatch(place, preferences);

    const ratingScore = Number(place.rating || 0) / 5;

    // Popularity is not currently stored in the MySQL table.
    const popularityScore = 0.5;

    return (
        0.60 * textRelevance +
        0.20 * preferenceMatch +
        0.10 * ratingScore +
        0.10 * popularityScore
    );
}

function sortPlacesByScore(places, keyword = "", preferences = {}) {
    places.forEach(place => {
        place.score = calculateScore(place, keyword, preferences);
    });

    places.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score;
        }

        const nameComparison = String(a.name || "")
            .localeCompare(String(b.name || ""));

        if (nameComparison !== 0) return nameComparison;

        return String(a.id || "").localeCompare(String(b.id || ""));
    });

    return places;
}

// Receive data from the Python backend
let input = "";

process.stdin.setEncoding("utf8");

process.stdin.on("data", chunk => {
    input += chunk;
});

process.stdin.on("end", () => {
    try {
        const request = JSON.parse(input);

        if (!Array.isArray(request.places)) {
            throw new Error("Places must be an array");
        }

        const results = sortPlacesByScore(
            request.places,
            request.keyword || "",
            request.preferences || {}
        );

        // Return JSON only to FastAPI
        process.stdout.write(JSON.stringify(results));

    } catch (error) {
        process.stderr.write(error.message);
        process.exitCode = 1;
    }
});