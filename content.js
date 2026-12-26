(async () => {
  const { blocked } = await chrome.storage.local.get("blocked");
  let blacklist = blocked || [];

  function scanForBlacklisted() {
    document.querySelectorAll("li").forEach(post => {
      const text = post.textContent.toLowerCase();
      if (blacklist.some(item => text.includes(item.toLowerCase()))) {
        post.style.display = "none";
      }
    });
  }

  chrome.storage.onChanged.addListener(changes => {
    if (changes.blocked) {
      blacklist = changes.blocked.newValue || [];
      scanForBlacklisted();
    }
  });

  scanForBlacklisted();
  window.addEventListener("scroll", scanForBlacklisted);
})();