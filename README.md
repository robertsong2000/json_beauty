# JSON Beautifier

A simple web-based JSON beautifier that formats and validates JSON data with a clean, modern interface.

## Features

- **JSON Formatting**: Automatically formats JSON with proper indentation
- **Validation**: Validates JSON syntax and shows error messages
- **Copy to Clipboard**: One-click copy of beautified JSON
- **Responsive Design**: Works on desktop and mobile devices
- **Keyboard Shortcuts**: Ctrl+Enter to beautify JSON
- **Docker Support**: Easy deployment with Docker

## Quick Start

### Local Development

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Paste your JSON data and click "Beautify JSON"

### Using Docker

1. **Build and run with Docker Compose:**
   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   Open your browser and go to `http://localhost:8080`

3. **Manual Docker build:**
   ```bash
   docker build -t json-beautifier .
   docker run -p 8080:80 json-beautifier
   ```

## Usage

1. **Input**: Paste your JSON data into the input textarea
2. **Beautify**: Click the "Beautify JSON" button or press Ctrl+Enter
3. **Copy**: Click "Copy Result" to copy the formatted JSON to clipboard
4. **Clear**: Click "Clear" to reset both input and output

## File Structure

```
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── style.css           # CSS styling
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Server**: Nginx (for Docker deployment)
- **Container**: Docker & Docker Compose

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License