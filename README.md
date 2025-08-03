# 🎨 Emoji Art Webcam

A real-time web application that converts your webcam feed into emoji-based ASCII art. Watch as your video feed is transformed into colorful emoji patterns in real-time!

## ✨ Features

- **Real-time Processing**: Converts live webcam feed to emoji art at 10 FPS
- **Brightness Mapping**: Uses luminance formula to map pixel brightness to appropriate emojis
- **Adjustable Density**: Control the resolution of the emoji art output
- **Snapshot Capture**: Take and save high-resolution snapshots of the emoji art
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Performance Optimized**: Efficient frame processing with throttling and debouncing
- **Modern UI**: Beautiful gradient design with smooth animations

## 🚀 How to Use

1. **Open the Application**: Open `index.html` in a modern web browser
2. **Grant Camera Permissions**: Click "Start Camera" and allow camera access when prompted
3. **Adjust Settings**: Use the density slider to control the resolution of the emoji art
4. **Take Snapshots**: Click "Take Snapshot" to capture the current frame as emoji art
5. **Download**: Save snapshots as text files for sharing or archiving

## 🎯 Technical Details

### Performance Optimizations

- **Frame Rate Limiting**: Processes frames at 10 FPS to maintain smooth performance
- **Throttled Updates**: DOM updates are throttled to prevent UI blocking
- **Efficient Sampling**: Uses step-based pixel sampling for faster processing
- **Memory Management**: Proper cleanup of video streams and animation frames
- **Responsive Scaling**: Automatically adjusts output resolution based on screen size

### Emoji Mapping

The application uses a carefully selected set of emojis that represent different brightness levels:

```
⬛ (Black) → 🟫 (Brown) → 🟥 (Red) → 🟧 (Orange) → 🟨 (Yellow) → 🟩 (Green) → 🟦 (Blue) → 🟪 (Purple) → ⬜ (White)
```

### Browser Compatibility

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ❌ Internet Explorer (not supported)

## 📱 Responsive Design

The application automatically adapts to different screen sizes:

- **Desktop**: Full resolution with optimal performance
- **Tablet**: Reduced resolution for better performance
- **Mobile**: Minimal resolution with touch-friendly controls

## 🔧 Customization

You can easily customize the application by modifying the following:

### Emoji Set
Edit the `emojiMap` array in `script.js` to use different emojis:

```javascript
this.emojiMap = [
    '⬛', '🟫', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬜'
];
```

### Performance Settings
Adjust these variables in the constructor for different performance characteristics:

```javascript
this.frameInterval = 100; // Process every 100ms (10 FPS)
this.outputWidth = 80;    // Default output width
this.outputHeight = 60;   // Default output height
```

## 🛠️ Development

### File Structure
```
camera-app/
├── index.html      # Main HTML file
├── styles.css      # CSS styling and responsive design
├── script.js       # JavaScript application logic
└── README.md       # This file
```

### Running Locally

1. Clone or download the files to your local machine
2. Open `index.html` in a web browser
3. Ensure you're using HTTPS or localhost (required for camera access)

### Browser Security

Modern browsers require HTTPS or localhost for camera access. If you're running this locally, make sure to use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then access the application at `http://localhost:8000`

## 🎨 Creative Uses

- **Art Projects**: Create unique emoji art from your surroundings
- **Social Media**: Generate interesting content for posts and stories
- **Educational**: Demonstrate image processing and ASCII art concepts
- **Entertainment**: Fun way to see yourself in emoji form

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the application!

---

**Enjoy creating emoji art with your webcam! 🎭📹** 