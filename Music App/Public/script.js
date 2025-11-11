class ScienceLyricsApp {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateLyrics();
        });

        document.getElementById('copyBtn').addEventListener('click', () => {
            this.copyLyrics();
        });

        document.getElementById('topic').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generateLyrics();
            }
        });
    }

    async generateLyrics() {
        const theme = document.getElementById('theme').value;
        const topic = document.getElementById('topic').value.trim();
        const lines = parseInt(document.getElementById('lines').value);

        if (!topic) {
            alert('Please enter a topic!');
            return;
        }

        const generateBtn = document.getElementById('generateBtn');
        generateBtn.textContent = 'Generating...';
        generateBtn.disabled = true;

        try {
            const response = await fetch('/api/generate-lyrics', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ theme, topic, lines })
            });

            const data = await response.json();

            if (data.success) {
                this.displayLyrics(data.lyrics);
            } else {
                throw new Error(data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to generate lyrics. Please try again.');
        } finally {
            generateBtn.textContent = 'Generate Lyrics';
            generateBtn.disabled = false;
        }
    }

    displayLyrics(lyrics) {
        const lyricsText = document.getElementById('lyricsText');
        const lyricsOutput = document.getElementById('lyricsOutput');

        lyricsText.textContent = lyrics;
        lyricsOutput.style.display = 'block';
        lyricsOutput.scrollIntoView({ behavior: 'smooth' });
    }

    async copyLyrics() {
        const lyricsText = document.getElementById('lyricsText').textContent;
        
        try {
            await navigator.clipboard.writeText(lyricsText);
            
            const copyBtn = document.getElementById('copyBtn');
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            copyBtn.style.background = '#4CAF50';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '#2196F3';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy lyrics:', err);
            alert('Failed to copy lyrics to clipboard');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ScienceLyricsApp();
});