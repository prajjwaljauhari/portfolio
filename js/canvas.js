// ================================================================
// CANVAS — Map Rendering, Checkpoints & Game Loop
// ================================================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let checkpointY = [];
const MAP_PADDING = 80;

function resizeCanvas() {
    if (window.innerWidth <= 768) { canvas.width = 0; canvas.height = 0; return; }
    const w = Math.min(200, window.innerWidth * 0.12);
    canvas.width = w * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = w + 'px';
    canvas.style.height = '100vh';
}

function computeCheckpointY(sectionCount) {
    const dpr = devicePixelRatio || 1;
    const h = canvas.height / dpr;
    if (h <= 0 || sectionCount < 2) { checkpointY = []; return; }
    const usable = h - MAP_PADDING * 2;
    checkpointY = [];
    for (let i = 0; i < sectionCount; i++)
        checkpointY.push(MAP_PADDING + (i / (sectionCount - 1)) * usable);
}

function drawMapBackground() {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr, h = canvas.height / dpr;
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, 'rgba(20,20,31,0.97)');
    grad.addColorStop(1, 'rgba(26,26,46,0.93)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < w; x += 16) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    ctx.strokeStyle = '#2a2a3e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w - 1, 0);
    ctx.lineTo(w - 1, h);
    ctx.stroke();
}

function drawPath(currentCP) {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr;
    if (checkpointY.length < 2) return;
    const pathX = w / 2;

    function curve(style, width, start, end) {
        ctx.strokeStyle = style;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = start; i <= end; i++) {
            const y = checkpointY[i];
            if (i === start) ctx.moveTo(pathX, y);
            else {
                const midY = (checkpointY[i - 1] + y) / 2;
                ctx.quadraticCurveTo(pathX + (i % 2 === 0 ? 18 : -18), midY, pathX, y);
            }
        }
        ctx.stroke();
    }

    curve('rgba(60,60,90,0.3)', 10, 0, checkpointY.length - 1);
    curve('#3a3a54', 4, 0, checkpointY.length - 1);
    if (currentCP > 0) {
        const upto = Math.min(currentCP, checkpointY.length - 1);
        curve('#ff6b35', 4, 0, upto);
        curve('rgba(255,107,53,0.15)', 10, 0, upto);
    }
}

function drawCheckpoints(currentCP) {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr;
    const pathX = w / 2, time = Date.now();

    for (let i = 0; i < checkpointY.length; i++) {
        const y = checkpointY[i];
        const done = i < currentCP, curr = i === currentCP;

        // Pole
        ctx.strokeStyle = done ? '#ff6b35' : (curr ? '#ff9a44' : '#555');
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pathX, y - 20);
        ctx.lineTo(pathX, y + 18);
        ctx.stroke();

        // Top diamond
        ctx.fillStyle = done ? '#ff6b35' : (curr ? '#ff9a44' : '#555');
        ctx.beginPath();
        ctx.arc(pathX, y - 20, 3, 0, Math.PI * 2);
        ctx.fill();

        // Flag
        const fx = pathX + 2, fy = y - 20;
        if (done) {
            ctx.fillStyle = '#ff6b35';
            ctx.beginPath();
            ctx.moveTo(fx, fy); ctx.lineTo(fx + 18, fy + 8); ctx.lineTo(fx, fy + 16);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(fx + 5, fy + 8); ctx.lineTo(fx + 9, fy + 12); ctx.lineTo(fx + 14, fy + 4);
            ctx.stroke();
        } else if (curr) {
            ctx.fillStyle = `rgba(255,107,53,${Math.sin(time / 500) * 0.2 + 0.8})`;
            ctx.beginPath();
            ctx.moveTo(fx, fy); ctx.lineTo(fx + 18, fy + 8); ctx.lineTo(fx, fy + 16);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.font = '8px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('▶', fx + 9, fy + 8);
        } else {
            ctx.fillStyle = '#3a3a54';
            ctx.beginPath();
            ctx.moveTo(fx, fy); ctx.lineTo(fx + 15, fy + 7); ctx.lineTo(fx, fy + 14);
            ctx.closePath();
            ctx.fill();
        }

        // Number
        ctx.fillStyle = done ? '#ff6b35' : (curr ? '#ff9a44' : '#555');
        ctx.font = '7px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`${i + 1}`, pathX, y + 22);
    }
}

function drawLabels(currentCP, labelNames) {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr;
    for (let i = 0; i < checkpointY.length; i++) {
        const y = checkpointY[i], active = i === currentCP;
        ctx.fillStyle = active ? '#ff6b35' : 'rgba(120,120,160,0.4)';
        ctx.font = active ? 'bold 10px "Space Grotesk", sans-serif' : '9px "Space Grotesk", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelNames[i] || '', w - 52, y);
    }
}

function drawCharacterOnMap(charState) {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr;
    const pathX = w / 2, charSize = Math.min(38, w * 0.24);
    const drawY = charState.y + charState.bobOffset;

    let frame = 'stand';
    if (charState.celebrating) frame = 'celebrate';
    else if (charState.walking) frame = charState.walkFrame === 0 ? 'walk1' : 'walk2';

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.beginPath();
    ctx.ellipse(pathX, drawY + charSize * 0.48, charSize * 0.28, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Name tag
    ctx.fillStyle = 'rgba(200,200,220,0.5)';
    ctx.font = '7px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('▼ Prajjwal ▼', pathX, drawY + charSize * 0.50);

    drawSprite(ctx, pathX, drawY, charSize, frame, charState.celebrating, charState.celebratePhase);
}

function gameLoop(timestamp, charState, labelNames) {
    const dpr = devicePixelRatio || 1, w = canvas.width / dpr, h = canvas.height / dpr;
    if (w >= 10 && h >= 10) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        drawMapBackground();
        drawPath(charState.currentCheckpoint);
        drawCheckpoints(charState.currentCheckpoint);
        drawLabels(charState.currentCheckpoint, labelNames);
        drawFloatingCoins(ctx, timestamp);
        drawCharacterOnMap(charState);
        drawParticles(ctx);
    }
    updateCoinSpawn(timestamp, canvas, dpr);
}
