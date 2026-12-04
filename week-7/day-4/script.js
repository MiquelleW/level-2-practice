// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

// Step 1: search and show each result with a ★ Add button
async function search() {
  const url = `https://api.tvmaze.com/search/people?q=${searchBox.value}`;
  const response = await fetch(url);
  const data = await response.json();
  const items = data;

  results.textContent = "";

  statusText.textContent = "";

  if (items.length === 0) {
    statusText.textContent = "Nothing found.";
    return;
  }

  items.forEach(function (item) {
    results.appendChild(makeCard(item));
  });
}
searchButton.addEventListener("click", search);

function makeCard(item) {
  const name = item.person.name;

  //   const country = item.person.country
  //     ? item.person.country.name
  //     : "Country unknown";

  const card = document.createElement("div");
  card.className = "bg-white rounded-xl shadow p-4";

  if (myList.includes(name)) {
    card.classList.add("ring-2", "ring-amber-400");

    const badge = document.createElement("p");
    badge.textContent = "On my list";
    badge.className = "text-xs text-amber-700 font-semibold mt-2";
    card.appendChild(badge);
  }

  if (item.person.image) {
    const image = document.createElement("img");
    image.src = item.person.image.medium;
    image.alt = name;
    image.className = "h-64 mx-auto rounded-lg mb-3";
    card.appendChild(image);
  }

  const title = document.createElement("h2");
  title.className = "text-lg font-semibold";
  title.textContent = name;

  const addButton = document.createElement("button");
  addButton.className =
    "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
  addButton.textContent = "★ Add";
  addButton.addEventListener("click", function () {
    addToList(name);
    card.classList.add("ring-2", "ring-amber-400");
  });

  card.appendChild(title);

  if (item.person.birthday) {
    const info = document.createElement("p");
    info.className = "text-sm text-slate-500";
    info.textContent = item.person.birthday;
    card.appendChild(info);
  }

  card.appendChild(addButton);
  return card;
}

// Step 2: add a name to myList, and save it
function addToList(name) {
  if (myList.includes(name)) {
    return;
  }

  myList.push(name);
  localStorage.setItem("myList", JSON.stringify(myList));
  showList();
}

// Step 3: show my list
function showList() {
  myListBox.textContent = "";
  myList.forEach(function (name) {
    const row = document.createElement("li");
    row.className = "list-group-item";
    row.textContent = `★ ${name}`;
    myListBox.appendChild(row);
  });
}

// Step 4: load my list when the page opens (not inside a function)
const saved = localStorage.getItem("myList");
if (saved) {
  myList = JSON.parse(saved);
}
showList();

// Extra: clear my list
clearButton.addEventListener("click", function () {
  myList = [];
  localStorage.removeItem("myList");
  showList();
});

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

function saveNote() {
  if (noteName.value === "") {
    return;
  }
  const note = {
    name: noteName.value,
    stars: Number(noteStars.value),
    text: noteText.value,
  };

  notes.unshift(note);

  localStorage.setItem("notes", JSON.stringify(notes));

  showNotes();

  noteName.value = "";
  noteStars.value = "0";
  noteText.value = "";
}

noteSaveButton.addEventListener("click", saveNote);

function showNotes() {
  notesBox.textContent = "";

  notes.forEach(function (note) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4 mb-4";

    if (note.stars === 5) {
      card.classList.add("ring-2", "ring-amber-400");
    }

    const title = document.createElement("h3");
    title.textContent = note.name;

    const stars = document.createElement("p");
    stars.textContent = "★".repeat(note.stars);

    const text = document.createElement("p");
    text.textContent = note.text;

    card.appendChild(title);
    card.appendChild(stars);
    card.appendChild(text);

    notesBox.appendChild(card);
  });
}

const savedNotes = localStorage.getItem("notes");
if (savedNotes) {
  notes = JSON.parse(savedNotes);
}
showNotes();
