class LyricsTrainer {
    constructor() {
        this.lyrics = [];
        this.currentIndex = 0;
        this.isPlaying = false;
        this.playInterval = null;

        this.initializeElements();
        this.setupEventListeners();
        this.loadDefaultLyrics();
    }

    initializeElements() {
        this.currentLineEl = document.getElementById('currentLine');
        this.lineNumberEl = document.getElementById('lineNumber');
        this.totalLinesEl = document.getElementById('totalLines');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.playBtn = document.getElementById('playBtn');
        this.lyricsFileInput = document.getElementById('lyricsFile');
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.previousLine());
        this.nextBtn.addEventListener('click', () => this.nextLine());
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.lyricsFileInput.addEventListener('change', (e) => this.loadLyricsFile(e));
    }

    async loadDefaultLyrics() {
        try {
            const response = await fetch('sample-lyrics.txt');
            if (response.ok) {
                const text = await response.text();
                this.processLyrics(text);
            }
        } catch (error) {
            console.log('No default lyrics file found, waiting for user to load one');
        }
    }

    loadLyricsFile(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.processLyrics(e.target.result);
                this.reset();
            };
            reader.readAsText(file);
        }
    }

    processLyrics(text) {
        this.lyrics = text.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0);

        this.updateDisplay();
        this.updateProgress();
        this.updateButtonStates();
    }

    updateDisplay() {
        if (this.lyrics.length === 0) {
            this.currentLineEl.textContent = 'Load lyrics to get started';
            return;
        }

        const line = this.lyrics[this.currentIndex] || '';
        this.currentLineEl.textContent = line;
    }

    updateProgress() {
        this.lineNumberEl.textContent = this.lyrics.length > 0 ? this.currentIndex + 1 : 0;
        this.totalLinesEl.textContent = this.lyrics.length;
    }

    updateButtonStates() {
        this.prevBtn.disabled = this.currentIndex <= 0;
        this.nextBtn.disabled = this.currentIndex >= this.lyrics.length - 1;
    }

    previousLine() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateDisplay();
            this.updateProgress();
            this.updateButtonStates();
        }
    }

    nextLine() {
        if (this.currentIndex < this.lyrics.length - 1) {
            this.currentIndex++;
            this.updateDisplay();
            this.updateProgress();
            this.updateButtonStates();
        }
    }

    togglePlay() {
        if (this.lyrics.length === 0) return;

        if (this.isPlaying) {
            this.stop();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        this.playBtn.textContent = 'Stop';
        this.playBtn.classList.add('playing');

        this.playInterval = setInterval(() => {
            if (this.currentIndex < this.lyrics.length - 1) {
                this.nextLine();
            } else {
                this.stop();
            }
        }, 2000);
    }

    stop() {
        this.isPlaying = false;
        this.playBtn.textContent = 'Play';
        this.playBtn.classList.remove('playing');

        if (this.playInterval) {
            clearInterval(this.playInterval);
            this.playInterval = null;
        }
    }

    reset() {
        this.stop();
        this.currentIndex = 0;
        this.updateDisplay();
        this.updateProgress();
        this.updateButtonStates();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new LyricsTrainer();
});