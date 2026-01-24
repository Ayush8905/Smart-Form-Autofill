// Background service worker for SmartForm Autofill extension

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
    console.log('SmartForm Autofill extension installed');
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getToken') {
        chrome.storage.local.get(['token'], (result) => {
            sendResponse({ token: result.token });
        });
        return true; // Keep message channel open for async response
    }
});

console.log('SmartForm Autofill background script loaded');
