const input = document.getElementById("word");
const list = document.getElementById("list");

async function getWords() {
  const { blocked } = await chrome.storage.local.get("blocked");
  return blocked || [];
}

async function render() {
  list.innerHTML = "";
  for (const word of await getWords()) {
    const li = document.createElement("li");
    li.textContent = word;

    const del = document.createElement("button");
    del.textContent = "X";
    del.onclick = async () => {
      const words = (await getWords()).filter(w => w !== word);
      await chrome.storage.local.set({ blocked: words });
      render();
    };

    li.appendChild(del);
    list.appendChild(li);
  }
}

document.getElementById("add").onclick = async () => {
  const word = input.value.trim().toLowerCase();
  if (!word) return;
  const words = await getWords();
  if (!words.includes(word)) {
    words.push(word);
    await chrome.storage.local.set({ blocked: words });
  }
  input.value = "";
  render();
};

render();