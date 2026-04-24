let candleCount = 0;

function lightCandle() {
    candleCount++;
    const display = document.getElementById('candle-display');
    if (display) {
        display.innerText = `${candleCount} candles lit in honor of Johnny`;
    }
}
const memoryWall = document.getElementById('memory-wall');
const memoryInput = document.getElementById('memory-input');

window.addEventListener('load', () => {
    const savedMemories = JSON.parse(localStorage.getItem('johnny_memories')) || [];
    savedMemories.forEach(msg => addMessageToDOM(msg));
});

function saveMemory() {
    const message = memoryInput.value.trim();
    if (message === "") return;

    const savedMemories = JSON.parse(localStorage.getItem('johnny_memories')) || [];
    savedMemories.push(message);
    localStorage.setItem('johnny_memories', JSON.stringify(savedMemories));

    addMessageToDOM(message);
    memoryInput.value = "";
}

function addMessageToDOM(text) {
    const p = document.createElement('p');
    p.innerText = text;
    p.style.padding = "10px";
    p.style.borderBottom = "1px solid #333";
    p.style.fontStyle = "italic";
    memoryWall.prepend(p);
}
function updateLegacyTimer() {
    const debut = new Date('2014-04-13');
    const now = new Date();
    const diffTime = Math.abs(now - debut);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const timerElement = document.getElementById('legacy-timer');
    if (timerElement) {
        timerElement.innerText = `${diffDays.toLocaleString()} days since Johnny's legacy began.`;
    }
}
setInterval(updateLegacyTimer, 1000);