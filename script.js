const canvas = document.getElementById('signature-pad');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const colorPicker = document.getElementById('color-picker');
const penWeight = document.getElementById('pen-weight');
const clearBtn = document.getElementById('clear-btn');
const undoBtn = document.getElementById('undo-btn');
const downloadBtn = document.getElementById('download-btn');
const placeholderText = document.getElementById('placeholder-text');
const canvasWrapper = document.querySelector('.canvas-wrapper');

let isDrawing = false;
let lastX = 0;
let lastY = 0;
let undoStack = [];
let hasDrawn = false;

function initCanvas() {
    const wrapper = canvas.parentElement;
    const rect = wrapper.getBoundingClientRect();

    const dpr = window.devicePixelRatio || 1;

    let currentData = null;
    if (hasDrawn) {
        currentData = canvas.toDataURL();
    }

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.scale(dpr, dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (currentData) {
        const img = new Image();
        img.src = currentData;
        img.onload = () => {
            ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr);
        };
    } else {
        saveState();
    }

    updateCanvasBackground(colorPicker.value);
}

function calculateLuminance(hexColor) {
    let hex = hexColor.replace('#', '');
    if (hex.length === 3) {
        hex = hex.split('').map(char => char + char).join('');
    }

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return (0.299 * r + 0.587 * g + 0.114 * b);
}

function updateCanvasBackground(colorHex) {
    const luminance = calculateLuminance(colorHex);

    if (luminance > 130) {
        canvasWrapper.style.backgroundColor = '#1e293b';
        placeholderText.style.color = 'rgba(255, 255, 255, 0.15)';
    } else {
        canvasWrapper.style.backgroundColor = '#f1f5f9';
        placeholderText.style.color = 'rgba(15, 23, 42, 0.2)';
    }
}

colorPicker.addEventListener('input', (e) => {
    updateCanvasBackground(e.target.value);
});

function startDrawing(e) {
    isDrawing = true;
    hasDrawn = true;
    placeholderText.style.opacity = '0';

    const { x, y } = getCoordinates(e);
    lastX = x;
    lastY = y;
}

function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();

    const { x, y } = getCoordinates(e);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = colorPicker.value;
    ctx.lineWidth = penWeight.value;
    ctx.stroke();

    lastX = x;
    lastY = y;
}

function stopDrawing() {
    if (isDrawing) {
        isDrawing = false;
        saveState();
    }
}

function getCoordinates(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function saveState() {
    undoStack.push(canvas.toDataURL());
}

function undo() {
    if (undoStack.length > 1) {
        undoStack.pop();
        const imgData = undoStack[undoStack.length - 1];
        const img = new Image();
        img.src = imgData;
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
        };
    } else if (undoStack.length === 1) {
        clearCanvas();
    }
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    undoStack = [];
    saveState();
    hasDrawn = false;
    placeholderText.style.opacity = '1';
}

function downloadSignature() {
    if (!hasDrawn) return;

    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = `Signature_${new Date().getTime()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initCanvas, 200);
});
window.addEventListener('load', initCanvas);

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

canvas.addEventListener('touchstart', startDrawing, { passive: false });
canvas.addEventListener('touchmove', draw, { passive: false });
canvas.addEventListener('touchend', stopDrawing);

clearBtn.addEventListener('click', clearCanvas);
undoBtn.addEventListener('click', undo);
downloadBtn.addEventListener('click', downloadSignature);