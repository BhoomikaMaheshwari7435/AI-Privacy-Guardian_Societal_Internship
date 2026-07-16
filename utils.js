/*
===========================================
 AI Privacy Guardian
 Utility Functions
===========================================
*/

/**
 * Clean webpage text
 */
function cleanText(text) {

    if (!text) {
        return "";
    }

    return text
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/[^\w\s]/g, " ")
        .trim();

}


/**
 * Capitalize first letter
 */
function capitalize(text) {

    if (!text || text.length === 0) {
        return "";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);

}


/**
 * Get Risk Badge Color
 */
function getRiskColor(score) {

    if (score >= 70) {

        return "#e53935";

    }

    if (score >= 40) {

        return "#fb8c00";

    }

    return "#43a047";

}


/**
 * Get Risk Level
 */
function getRiskLevel(score) {

    if (score >= 70) {

        return "High";

    }

    if (score >= 40) {

        return "Moderate";

    }

    return "Safe";

}


/**
 * Remove Duplicate Recommendations
 */
function uniqueRecommendations(list) {

    return [...new Set(list)];

}


/**
 * Sort Findings by Risk Score
 */
function sortFindings(findings) {

    return findings.sort((a, b) => {

        return b.score - a.score;

    });

}


/**
 * Convert Score to Percentage
 */
function percentage(score) {

    return Math.min(score, 100) + "%";

}
