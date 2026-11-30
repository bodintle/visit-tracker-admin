export function generateWebId() {
    return `WEB-${Date.now()}`;
}

export function parseCommaSeparated(text) {
    if (!text) return [];
    return text
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '');
}

export function formatFullUrl(url) {
    if (!url) return '#';
    const trimmedUrl = url.trim();
    if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
        return trimmedUrl;
    }
    return `https://${trimmedUrl}`;
}

const TRACKER_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export function generateTrackerScript(webId) {
    if (!webId) return '';
    return `<div id="visit-counter" data-style="badge"></div>
            <script src="${TRACKER_BASE_URL}/tracker.js" data-web-id="${webId}" async></script>`;
}