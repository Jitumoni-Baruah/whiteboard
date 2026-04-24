const canvas = document.getElementById('whiteboard');
const ctx = canvas.getContext('2d');
let painting = false;
let tool = 'pen';

// Setup Canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
ctx.lineJoin = 'round';
ctx.lineCap = 'round';

function start(e) { painting = true; draw(e); }
function stop() { painting = false; ctx.beginPath(); }

function draw(e) {
    if (!painting) return;
    ctx.lineWidth = document.getElementById('lineWidth').value;
    ctx.strokeStyle = (tool === 'eraser') ? canvas.style.backgroundColor || '#050505' : document.getElementById('colorPicker').value;
    
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX, e.clientY);
}

function setTool(t) { tool = t; }
function changeBg(color) { 
    canvas.style.backgroundColor = color; 
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
}
function clearBoard() { ctx.clearRect(0, 0, canvas.width, canvas.height); }

// Save Feature
function saveBoard() {
    const dataURL = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = 'nova-jitumoni-work.png';
    link.href = dataURL;
    link.click();
}

canvas.addEventListener('mousedown', start);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stop);