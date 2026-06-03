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
      console.log("[AutoConfirmer] handleWarning called, polling for button...");
      let attempts = 0;
      const interval = setInterval(() => {
        const btn = document.querySelector(selector);
        attempts++;
        if (btn) {
          clearInterval(interval);
          console.log(`[AutoConfirmer] button found on attempt ${attempts}, clicking`);
          btn.click();
        } else if (attempts >= 30) {
          clearInterval(interval);
          console.log("[AutoConfirmer] button never appeared after 3s");
        }
      }, 100);
    }

    const observer = new MutationObserver(() => {
      if (handled) {
        if (!findWarningEl()) handled = false;
        return;
      }
      const warningEl = findWarningEl();
      if (warningEl) {
        console.log("[AutoConfirmer] warning element detected:", warningEl.outerHTML);
        handleWarning();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    console.log("[AutoConfirmer] observer started, selector:", selector);

    const earlyWarning = findWarningEl();
    if (earlyWarning) {
      console.log("[AutoConfirmer] warning already present on init:", earlyWarning.outerHTML);
      handleWarning();
    }
  });
})();
