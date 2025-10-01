var deeplinkIfPossible = (webUrl) => {

    if (window.appDeeplink &&
        window.appDeeplink.openDeeplink &&
        typeof window.appDeeplink.openDeeplink === 'function') {
        window.appDeeplink.openDeeplink(webUrl);
        return false;
    } else if (window.webkit &&
        window.webkit.messageHandlers &&
        window.webkit.messageHandlers.deeplinkClicked &&
        window.webkit.messageHandlers.deeplinkClicked.postMessage &&
        typeof window.webkit.messageHandlers.deeplinkClicked.postMessage === 'function') {
        window.webkit.messageHandlers.deeplinkClicked.postMessage(decodeURIComponent(webUrl));
        return false;
    } else {
        window.open(webUrl, "_blank");
    }
};

export let staticDeeplink = (webUrl) => {
    deeplinkIfPossible(webUrl);
}