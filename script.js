const notesList = document.getElementById("notesList");
const noteInput = document.getElementById("noteInput");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("categorySelect");
const meta = document.getElementById("meta");
const newBtn = document.getElementById("newBtn");
const themeBtn = document.getElementById("themeBtn");

let notes = JSON.parse(localStorage.getItem("notesApp")) || [];
let currentId = null;

/* Generate Unique ID */
function generateId(){
    return Date.now();
}

/* Add New Note */
newBtn.addEventListener("click", () => {
    saveCurrentNote();

    const newNote = {
        id: generateId(),
        text: "",
        date: new Date().toLocaleString(),
        category: categorySelect.value,
        pinned: false
    };

    notes.unshift(newNote);
    currentId = newNote.id;

    noteInput.value = "";
    meta.innerText = newNote.date + " | " + newNote.category;

    saveNotes();
    renderNotes();
});

/* Render Notes */
function renderNotes(){
    notesList.innerHTML = "";

    let filtered = notes.filter(note =>
        note.text.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    filtered.sort((a,b)=> b.pinned - a.pinned);

    filtered.forEach(note => {
        const li = document.createElement("li");

        if(note.id === currentId){
            li.classList.add("active");
        }

        li.innerHTML = `
            ${note.pinned ? "📌 " : ""}${note.text.substring(0,20) || "New Note"}
            <small>${note.date} | ${note.category}</small>
            <span class="pin">📌</span>
            <span class="delete">X</span>
        `;

        li.onclick = () => selectNote(note.id);

        li.querySelector(".delete").onclick = (e) => {
            e.stopPropagation();
            deleteNote(note.id);
        };

        li.querySelector(".pin").onclick = (e) => {
            e.stopPropagation();
            togglePin(note.id);
        };

        notesList.appendChild(li);
    });
}

/* Select Note */
function selectNote(id){
    saveCurrentNote();
    const note = notes.find(n => n.id === id);
    if(!note) return;

    currentId = id;
    noteInput.value = note.text;
    meta.innerText = note.date + " | " + note.category;

    renderNotes();
}

/* Save Current Note */
function saveCurrentNote(){
    if(currentId === null) return;

    const note = notes.find(n => n.id === currentId);
    if(note){
        note.text = noteInput.value;
        saveNotes();
    }
}

/* Delete */
function deleteNote(id){
    notes = notes.filter(n => n.id !== id);
    if(currentId === id){
        currentId = null;
        noteInput.value = "";
        meta.innerText = "";
    }
    saveNotes();
    renderNotes();
}

/* Toggle Pin */
function togglePin(id){
    const note = notes.find(n => n.id === id);
    if(note){
        note.pinned = !note.pinned;
        saveNotes();
        renderNotes();
    }
}

/* Search */
searchInput.addEventListener("input", renderNotes);

/* Theme */
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
});

/* Save */
function saveNotes(){
    localStorage.setItem("notesApp", JSON.stringify(notes));
}

/* Auto Save While Typing */
noteInput.addEventListener("input", saveCurrentNote);

renderNotes();
