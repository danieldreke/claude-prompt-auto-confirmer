(function () {
  const DEFAULT_SELECTOR = 'button[aria-label="Send message"]';
  const WARNING_TEXT = "Use caution before running this prompt";
  let handled = false;

  function findWarningEl() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.includes(WARNING_TEXT)) {
        return node.parentElement;
      }
    }
    return null;
  }

  chrome.storage.sync.get({ selector: DEFAULT_SELECTOR, requirePin: false, pin: "" }, ({ selector, requirePin, pin }) => {
    if (requirePin) {
      const url = new URL(location.href);
      if (url.searchParams.get("pin") !== pin) return;
      url.searchParams.delete("pin");
      history.replaceState(null, "", url);
    }

    function handleWarning() {
      handled = true;
      const btn = document.querySelector(selector);
      if (btn) btn.click();
    }

    const observer = new MutationObserver(() => {
      if (handled) {
        if (!findWarningEl()) handled = false;
        return;
      }
      if (findWarningEl()) handleWarning();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    if (findWarningEl()) handleWarning();
  });
})();
