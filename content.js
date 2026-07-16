/*
===========================================
 AI Privacy Guardian
 Content Script
 Extracts Visible Page Text
===========================================
*/

// Function to get all visible text from the webpage
function getPageText() {

    // Get all text from the body
    let text = document.body.innerText || "";

    // Remove extra spaces and line breaks
    text = text
        .replace(/\s+/g, " ")
        .trim();

    return text;
}


// Listen for messages from popup/background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "GET_PAGE_TEXT") {

        sendResponse({
            success: true,
            text: getPageText()
        });

    }

    return true;

});