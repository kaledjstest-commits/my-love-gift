const notesContainer = document.getElementById('notes-container');
const notes = ['♪', '♫', '♩', '♬', '🎵'];

function createNote() {
    const note = document.createElement('div');
    note.classList.add('note');
    note.innerText = notes[Math.floor(Math.random() * notes.length)];
    
    // موقع عشوائي أفقي
    note.style.left = Math.random() * 100 + '%';
    // سرعة عشوائية
    note.style.animationDuration = (Math.random() * 3 + 4) + 's';
    
    notesContainer.appendChild(note);
    
    setTimeout(() => {
        note.remove();
    }, 7000);
}

// ضخ نوتة كل ثانية عشان يكون المنظر هادي ومش مزعج
setInterval(createNote, 1000);