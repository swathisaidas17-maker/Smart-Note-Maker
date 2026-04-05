function updateSavebar() {
    const list = document.getElementById('savedNotesList');
    if (!list) return;
    list.innerHTML = ""; 

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        if (key.startsWith('Note_')) {
            let li = document.createElement('li');
            const cleanTitle = key.replace('Note_', '');
            li.innerText = cleanTitle;
            
            li.onclick = function() {
                const content = localStorage.getItem(key);
                displayNote(cleanTitle, content);
            };
            list.appendChild(li);
        }
    }
}

let currentNoteKey = "";

function displayNote(title, content) {
    currentNoteKey = "Note_" + title; 
    
    document.getElementById('viewTitle').value = title;
    document.getElementById('viewContent').value = content;
    
    document.getElementById('updateBtn').style.display = "block";
}

function clearAllNotes() {
    if(confirm("Delete all saved notes from memory?")) {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('Note_')) localStorage.removeItem(key);
        });
        updateSavebar();
    }
}

window.onload = updateSavebar;

function updateCurrentNote() {
    const newTitle = document.getElementById('viewTitle').value.trim();
    const newContent = document.getElementById('viewContent').value;
    const status = document.getElementById('saveStatus');

    if (!newTitle) {
        alert("Title cannot be empty!");
        return;
    }

    const newKey = "Note_" + newTitle;

    if (newKey !== currentNoteKey) {
        localStorage.removeItem(currentNoteKey);
    }
    localStorage.setItem(newKey, newContent);
    currentNoteKey = newKey; 
    updateSavebar(); 
    
    setTimeout(() => { status.innerText = ""; }, 2000);
}