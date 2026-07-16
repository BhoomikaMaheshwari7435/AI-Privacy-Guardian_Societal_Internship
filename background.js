/*
===========================================
 AI Privacy Guardian
 Background Service Worker
===========================================
*/

// Runs when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
    console.log("AI Privacy Guardian is ready.");
});

// Listen for requests from popup.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "GET_CURRENT_PAGE_TEXT") {

        // Find the active tab
        chrome.tabs.query(
            {
                active: true,
                currentWindow: true
            },
            (tabs) => {

                if (!tabs.length) {
                    sendResponse({
                        success: false,
                        error: "No active tab found."
                    });
                    return;
                }

                // Send message to content.js
                chrome.tabs.sendMessage(
                    tabs[0].id,
                    {
                        action: "GET_PAGE_TEXT"
                    },
                    (response) => {

                        // Handle Chrome runtime errors
                        if (chrome.runtime.lastError) {

                            sendResponse({
                                success: false,
                                error: chrome.runtime.lastError.message
                            });

                            return;
                        }

                        if (!response) {

                            sendResponse({
                                success: false,
                                error: "No response received from content script."
                            });

                            return;
                        }

                        sendResponse(response);

                    }
                );

            }
        );

        // Required for async response
        return true;
    }

});