class EmojiArtWebcam {
    constructor() {
        this.video = document.getElementById('video');
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.emojiOutput = document.getElementById('emojiOutput');
        this.snapshotOutput = document.getElementById('snapshotOutput');
        this.snapshotContainer = document.getElementById('snapshotContainer');
        
        this.snapshotBtn = document.getElementById('snapshotBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.densitySlider = document.getElementById('density');
        this.densityValue = document.getElementById('densityValue');
        
        this.stream = null;
        this.animationId = null;
        this.isProcessing = false;
        this.cameraReady = false;
        
        // Color-appropriate emoji mapping - emojis that match their brightness levels
        this.emojiMap = [
            '⬛', '⚫', '🖤', '💀', '🕳️', '🦇',  // Black/Dark
            '🟫', '🟤', '🤎', '🌑', '🌘', '🌙',  // Brown
            '🟥', '🔴', '❤️', '💔', '🩸', '🔥',  // Red
            '🟧', '🟠', '🧡', '🎃', '🦊', '🐯',  // Orange
            '🟨', '🟡', '💛', '⭐', '🌟', '☀️',  // Yellow
            '🟩', '🟢', '💚', '🌱', '🌿', '🌲',  // Green
            '🟦', '🔵', '💙', '🌊', '💧', '🌧️',  // Blue
            '🟪', '🟣', '💜', '🔮', '💠', '🔷',  // Purple
            '⬜', '⚪', '🤍', '💭', '☁️', '💡'   // White/Light
        ];
        
        // Performance optimization variables
        this.lastFrameTime = 0;
        this.frameInterval = 100; // Process every 100ms (10 FPS)
        this.outputWidth = 80;
        this.outputHeight = 60;
        
        this.initializeEventListeners();
        this.updateDensity();
        this.initCamera(); // Initialize camera
    }
    
    initializeEventListeners() {
        this.snapshotBtn.addEventListener('click', () => this.takeSnapshot());
        this.downloadBtn.addEventListener('click', () => this.downloadSnapshot());
        this.densitySlider.addEventListener('input', () => this.updateDensity());
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    updateDensity() {
        const density = parseInt(this.densitySlider.value);
        this.densityValue.textContent = density;
        
        // Adjust resolution based on density (higher density = more emojis = smaller emojis)
        // Map density 1-10 to resolution ranges
        if (density <= 2) {
            this.outputWidth = 40;
            this.outputHeight = 30;
        } else if (density <= 4) {
            this.outputWidth = 60;
            this.outputHeight = 45;
        } else if (density <= 6) {
            this.outputWidth = 80;
            this.outputHeight = 60;
        } else if (density <= 8) {
            this.outputWidth = 100;
            this.outputHeight = 75;
        } else {
            this.outputWidth = 120;
            this.outputHeight = 90;
        }
        
        // Calculate emoji size based on container size and resolution
        this.updateEmojiSize();
    }
    
    updateEmojiSize() {
        // Get the container dimensions
        const container = this.emojiOutput.parentElement;
        const containerWidth = container.clientWidth - 30; // Account for padding
        const containerHeight = container.clientHeight - 30; // Account for padding
        
        // Calculate emoji size based on resolution and container size
        const emojiWidth = containerWidth / this.outputWidth;
        const emojiHeight = containerHeight / this.outputHeight;
        const emojiSize = Math.min(emojiWidth, emojiHeight);
        
        // Update the emoji output font size
        if (this.emojiOutput) {
            this.emojiOutput.style.fontSize = emojiSize + 'px';
            this.emojiOutput.style.lineHeight = emojiSize + 'px';
        }
    }
    
    async initCamera() {
        try {
            // Request camera access with constraints for better performance
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640, max: 1280 },
                    height: { ideal: 480, max: 720 },
                    frameRate: { ideal: 10, max: 15 }
                }
            });
            
            this.video.srcObject = this.stream;
            
            // Wait for video to be ready
            this.video.addEventListener('loadedmetadata', () => {
                this.cameraReady = true;
                this.video.play();
                // Start processing frames
                this.processFrames();
            });
            
        } catch (error) {
            console.error('Error accessing camera:', error);
            this.emojiOutput.textContent = '❌ Camera access denied. Please allow camera permissions and refresh the page.';
        }
    }
    
    processFrames() {
        if (!this.cameraReady) {
            this.animationId = requestAnimationFrame(() => this.processFrames());
            return;
        }
        
        const currentTime = performance.now();
        
        if (currentTime - this.lastFrameTime >= this.frameInterval && !this.isProcessing) {
            this.isProcessing = true;
            this.lastFrameTime = currentTime;
            
            // Process frame asynchronously to avoid blocking
            requestAnimationFrame(() => {
                this.convertFrameToEmoji();
                this.isProcessing = false;
            });
        }
        
        this.animationId = requestAnimationFrame(() => this.processFrames());
    }
    
    convertFrameToEmoji() {
        if (!this.video.videoWidth || !this.video.videoHeight) return;
        
        // Set canvas size to match video
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        
        // Draw video frame to canvas
        this.ctx.drawImage(this.video, 0, 0);
        
        // Get image data for processing
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const data = imageData.data;
        
        // Calculate step size for sampling pixels
        const stepX = Math.floor(this.canvas.width / this.outputWidth);
        const stepY = Math.floor(this.canvas.height / this.outputHeight);
        
        let emojiArt = '';
        
        // Process pixels in chunks for better performance
        for (let y = 0; y < this.outputHeight; y++) {
            for (let x = 0; x < this.outputWidth; x++) {
                const pixelX = x * stepX;
                const pixelY = y * stepY;
                const index = (pixelY * this.canvas.width + pixelX) * 4;
                
                // Get RGB values
                const r = data[index];
                const g = data[index + 1];
                const b = data[index + 2];
                
                // Calculate brightness using luminance formula
                const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                
                // Map brightness to emoji with proper range mapping
                const emojiIndex = Math.floor(brightness * (this.emojiMap.length - 1));
                const clampedIndex = Math.max(0, Math.min(this.emojiMap.length - 1, emojiIndex));
                emojiArt += this.emojiMap[clampedIndex];
            }
            emojiArt += '\n';
        }
        
        // Update output with throttling for better performance
        if (!this.updateTimeout) {
            this.updateTimeout = setTimeout(() => {
                this.emojiOutput.textContent = emojiArt;
                this.updateTimeout = null;
            }, 50);
        }
    }
    
    takeSnapshot() {
        if (!this.video.videoWidth || !this.video.videoHeight) return;
        
        // Create a snapshot with higher resolution
        const snapshotWidth = Math.min(160, this.outputWidth * 2);
        const snapshotHeight = Math.min(120, this.outputHeight * 2);
        
        // Set canvas for snapshot
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        this.ctx.drawImage(this.video, 0, 0);
        
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const data = imageData.data;
        
        const stepX = Math.floor(this.canvas.width / snapshotWidth);
        const stepY = Math.floor(this.canvas.height / snapshotHeight);
        
        let snapshotArt = '';
        
        for (let y = 0; y < snapshotHeight; y++) {
            for (let x = 0; x < snapshotWidth; x++) {
                const pixelX = x * stepX;
                const pixelY = y * stepY;
                const index = (pixelY * this.canvas.width + pixelX) * 4;
                
                const r = data[index];
                const g = data[index + 1];
                const b = data[index + 2];
                const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                
                const emojiIndex = Math.floor(brightness * (this.emojiMap.length - 1));
                const clampedIndex = Math.max(0, Math.min(this.emojiMap.length - 1, emojiIndex));
                snapshotArt += this.emojiMap[clampedIndex];
            }
            snapshotArt += '\n';
        }
        
        this.snapshotOutput.textContent = snapshotArt;
        this.snapshotContainer.style.display = 'block';
        
        // Scroll to snapshot
        this.snapshotContainer.scrollIntoView({ behavior: 'smooth' });
    }
    
    downloadSnapshot() {
        const snapshotText = this.snapshotOutput.textContent;
        if (!snapshotText) return;
        
        // Create a canvas to render the emoji art as an image
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Calculate canvas size based on emoji art dimensions
        const lines = snapshotText.trim().split('\n');
        const maxLineLength = Math.max(...lines.map(line => line.length));
        const lineCount = lines.length;
        
        // Set canvas size (each emoji roughly 20x20 pixels for good quality)
        const emojiSize = 20;
        canvas.width = maxLineLength * emojiSize;
        canvas.height = lineCount * emojiSize;
        
        // Set background
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Set text properties
        ctx.fillStyle = '#ffffff';
        ctx.font = `${emojiSize}px 'Courier New', monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        
        // Draw emoji art
        lines.forEach((line, y) => {
            ctx.fillText(line, 0, y * emojiSize);
        });
        
        // Convert to PNG and download
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `emoji-art-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }
    
    handleResize() {
        // Debounce resize events for better performance
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        this.resizeTimeout = setTimeout(() => {
            // Update emoji size when window resizes
            this.updateEmojiSize();
        }, 250);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EmojiArtWebcam();
}); 