# ✍️ Signature Maker

<div align="center">
  <p>A professional, lightweight, and modern web-based tool to draw and download high-quality, transparent digital signatures.</p>

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg?style=for-the-badge)](https://fuadfadam.github.io/signature-maker/)
[![Made with HTML/CSS/JS](https://img.shields.io/badge/Made_with-HTML_|_CSS_|_JS-blue.svg?style=for-the-badge)](#)
</div>

---

## 🌟 Overview

**Signature Maker** is a client-side only web application designed to help users create highly detailed digital signatures. Unlike taking a photo of a physical signature which often contains background noise and shadows, this tool generates a **clean, vector-like PNG with a completely transparent background**, ready to be used in PDF documents, Word files, or Email footers.

## ✨ Key Features

- **🎨 Premium Dark UI:** A stunning Glassmorphism design optimized to reduce eye strain.
- **🌓 Smart Canvas Background:** The canvas background intelligently adapts its color based on the selected pen color (using Luminance detection) to ensure your drawing is always visible.
- **📱 Full Touch Support:** Works seamlessly on desktops (mouse) and mobile/tablet devices (fingers/stylus).
- **⚙️ Customization:** Adjust the pen weight (thickness) and color on the fly.
- **↩️ Undo System:** Made a mistake? Use the undo button to go back one step at a time.
- **🖼️ Transparent Export:** Instantly download your signature as a high-resolution, transparent PNG.
- **🚀 Zero Dependencies:** Built with pure Vanilla JavaScript, HTML5 Canvas, and CSS3. No servers, no uploads, 100% privacy.

## 🛠️ Technologies Used

- **HTML5:** Semantic structure and Canvas API for drawing.
- **CSS3:** Flexbox, Glassmorphism effects, CSS Variables, and Responsive Media Queries.
- **Vanilla JavaScript:** Core logic for drawing algorithms, state management (undo stack), and luminance calculation.

## 🚀 How to Use

Since this project is completely static, you don't need any build tools or package managers to run it.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/fuadfadam/signature-maker.git
   ```

2. **Open the project:**
   Simply double-click the `index.html` file to open it in your default web browser.
3. **Draw & Download:**
   Draw your signature on the canvas, customize the color/thickness, and hit the **Download PNG** button.

## 💡 Smart Canvas Feature
When you change the pen color to a light color (e.g., White), the canvas smoothly transitions to a dark background. Conversely, if you select a dark color (e.g., Black), the canvas switches to a light background. This ensures maximum contrast and a perfect drawing experience.

## 👨‍💻 Author

Designed and developed by **[Fuad](https://github.com/fuadfadam)**.

---
*Feel free to star ⭐ this repository if you find it useful!*