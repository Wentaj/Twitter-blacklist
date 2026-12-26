const input = document.getElementById("word");
const list = document.getElementById("list");

async function getWords() {
  const { blocked } = await chrome.storage.local.get("blocked");
  return blocked || [];
}

async function addWords(text) {
  const newWords = text
    .split(/\r?\n/)
    .map(w => w.trim().toLowerCase())
    .filter(Boolean);
  if (!newWords.length) return;

  const words = await getWords();
  for (const w of newWords) {
    if (!words.includes(w)) words.push(w);
  }
  await chrome.storage.local.set({ blocked: words });
  render();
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

document.getElementById("file").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  await addWords(await file.text());
  e.target.value = "";
});

document.getElementById("add").onclick = async () => {
  await addWords(input.value);
  input.value = "";
};

render();