  const blacklist = ["text 1", "example1", "example 2 which is a sentence"];

  function scanForBlacklisted() {
    document.querySelectorAll("li").forEach(post => {
      const text = post.textContent.toLowerCase();
      if (blacklist.some(item => text.includes(item.toLowerCase()))) {
        post.remove();
      }
    });
  }
  scanForBlacklisted(); 
  window.addEventListener("scroll", scanForBlacklisted);