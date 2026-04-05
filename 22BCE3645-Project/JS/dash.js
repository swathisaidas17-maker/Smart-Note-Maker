function getCurrentDate() {
    return new Date().toLocaleDateString();
}

document.querySelector('.date-stamp').innerText = new Date().toLocaleDateString();

let cardCount = 1;
let highestZ = 100;

function saveNote(button) {
    const card = button.closest('.note-card');
    const titleInput = card.querySelector('.title-input');
    const contentInput = card.querySelector('textarea');
    const statusLabel = card.querySelector('.status');

    const title = titleInput.value.trim();
    const content = contentInput.value;

    if (!title) {
        alert("Please enter a title to save!");
        return;
    }

    localStorage.setItem('Note_' + title, content);

    statusLabel.innerText = "Saved!";
    statusLabel.style.color = "#48bb78";
    
    updateSavebar();

    setTimeout(() => { statusLabel.innerText = ""; }, 2000);
}

function addNewNote() {
    cardCount++;
    highestZ++;
    const stack = document.getElementById('noteStack');
    const card = document.createElement('div');
    card.className = 'note-card';
    
    const horizontalGap = (cardCount - 1) * 320;
    const offset = cardCount * 25; 
    card.style.top = `${offset}px`;
    card.style.left = `${offset}px`;
    card.style.zIndex = highestZ;

    card.innerHTML = `
        <div class="card-header">
            <input type="text" id="noteTitle" placeholder="Note Title..." class="title-input">
            <span id="date-stamp">${getCurrentDate()}</span>
        </div>
        
        <div class="card-body">
            <textarea id="noteContent" placeholder="Start writing your thoughts..."></textarea>
        </div>
        <div class="card-footer">
            <button onclick="saveNote(this)" class="btn-save">Save Note</button>
            <div class="status"></div>
        </div>
        <button onclick="addNewNote()" class="btn-save">+ Add New Note</button>
        <button onclick="removeNote(this)" class="btn-delete">- Remove This Note</button>
    `;

    card.addEventListener('mousedown', function() {
        highestZ++; 
        this.style.zIndex = highestZ;
    });

    stack.appendChild(card);
}

function removeNote(button) {
    const card = button.closest('.note-card');
    card.remove();
}

