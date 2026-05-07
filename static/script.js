const translateBtn = document.getElementById('translateBtn');
const sourceText = document.getElementById('sourceText');
const targetText = document.getElementById('targetText');
const btnText = document.getElementById('btnText');
const loader = document.getElementById('loader');

// Core Translation Fetch
translateBtn.addEventListener('click', async () => {
    const text = sourceText.value.trim();
    if (!text) return alert("Please enter text");

    // UI State: Loading
    btnText.classList.add('hidden');
    loader.classList.remove('hidden');

    try {
        const response = await fetch('/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: text })
        });

        const data = await response.json();
        if (data.translated_text) {
            targetText.value = data.translated_text;
        } else {
            alert(data.error);
        }
    } catch (err) {
        alert("Server error. Please try again.");
    } finally {
        btnText.classList.remove('hidden');
        loader.classList.add('hidden');
    }
});

// Bonus: Copy to Clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(targetText.value);
    alert("Copied to clipboard!");
});

// Voice Input (Speech to Text)
const micBtn = document.getElementById('micBtn');
micBtn.addEventListener('click', () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'fr-FR';
    recognition.start();
    
    micBtn.style.color = "red";
    
    recognition.onresult = (event) => {
        sourceText.value = event.results[0][0].transcript;
        micBtn.style.color = "white";
    };
});

// Speech Output (Text to Speech)
document.getElementById('speakBtn').addEventListener('click', () => {
    const msg = new SpeechSynthesisUtterance(targetText.value);
    msg.lang = 'en-US';
    window.speechSynthesis.speak(msg);
});