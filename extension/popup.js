document.addEventListener('DOMContentLoaded', function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        const currentUrl = tabs[0].url;
        document.getElementById('url').textContent = currentUrl;

        // Simulate scan or call backend
        checkUrl(currentUrl);
    });

    document.getElementById('scanBtn').addEventListener('click', function () {
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            checkUrl(tabs[0].url);
        });
    });
});

function checkUrl(url) {
    const statusDiv = document.getElementById('status');
    statusDiv.textContent = 'Scanning...';
    statusDiv.style.color = 'black';

    // Placeholder for API call
    console.log("Checking URL:", url);

    // Mock response
    setTimeout(() => {
        statusDiv.textContent = 'Safe';
        statusDiv.style.color = 'green';
    }, 1000);
}
