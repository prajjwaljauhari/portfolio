// ================================================================
// MAIN — Entry Point, Event Handlers, Initialization
// ================================================================

const charState = {
    y: 0, targetY: 0, currentCheckpoint: 0, walking: false,
    walkFrame: 0, walkTimer: 0, bobOffset: 0,
    celebrating: false, celebrateTimer: 0, celebratePhase: 0,
    lastCelebratedCheckpoint: -1, idlePhase: 0,
};

let sectionCount = 0;
let labelNames = [];

function init() {
    const sections = document.querySelectorAll('[data-checkpoint]');
    sectionCount = sections.length;
    labelNames = ['Home', 'Education', 'Skills', 'Projects', 'Contact'];

    resizeCanvas();
    computeCheckpointY(sectionCount);
    if (checkpointY.length > 0) {
        charState.y = checkpointY[0];
        charState.targetY = checkpointY[0];
    }

    loadAllData();

    // Scroll handler
    window.addEventListener('scroll', () => {
        const winH = window.innerHeight;
        let maxVis = -1, target = 0;
        sections.forEach((s, i) => {
            const r = s.getBoundingClientRect();
            const vis = Math.max(0, Math.min(r.bottom, winH) - Math.max(r.top, 0));
            const v = r.height > 0 ? vis / r.height : 0;
            if (v > maxVis) { maxVis = v; target = i; }
        });

        if (target > charState.lastCelebratedCheckpoint) {
            const dpr = devicePixelRatio || 1;
            spawnCelebrationParticles((canvas.width / dpr) / 2, checkpointY[target]);
            charState.lastCelebratedCheckpoint = target;
            charState.celebrating = true;
            charState.celebrateTimer = 60;
            charState.celebratePhase = 0;
        }

        charState.currentCheckpoint = target;
        charState.targetY = checkpointY[Math.min(target, checkpointY.length - 1)] || MAP_PADDING;

        // Mobile indicator
        const totalH = document.documentElement.scrollHeight - winH;
        const prog = totalH > 0 ? window.scrollY / totalH : 0;
        const mf = document.getElementById('mobileFill');
        if (mf) mf.style.height = Math.min(100, prog * 100) + '%';
    }, { passive: true });

    window.addEventListener('resize', () => {
        resizeCanvas();
        computeCheckpointY(sectionCount);
        const idx = Math.min(charState.currentCheckpoint, checkpointY.length - 1);
        if (checkpointY[idx] !== undefined) charState.targetY = checkpointY[idx];
    }, { passive: true });

    // Game loop
    function loop(ts) {
        const dx = charState.targetY - charState.y;
        if (Math.abs(dx) > 0.5) {
            charState.y += dx * 0.06;
            charState.walking = true;
        } else {
            charState.y = charState.targetY;
            charState.walking = false;
        }

        if (charState.walking) {
            charState.walkTimer++;
            if (charState.walkTimer > 8) { charState.walkTimer = 0; charState.walkFrame = (charState.walkFrame + 1) % 2; }
            charState.bobOffset = Math.sin(Date.now() / 100) * 1.5;
        } else {
            charState.bobOffset *= 0.9;
            charState.walkFrame = 0;
            charState.walkTimer = 0;
        }

        if (charState.celebrating) {
            charState.celebrateTimer--;
            charState.celebratePhase += 0.06;
            if (charState.celebrateTimer <= 0) charState.celebrating = false;
        }

        gameLoop(ts, charState, labelNames);
        requestAnimationFrame(loop);
    }

    updateMobileIndicator();
    requestAnimationFrame(loop);
}

function updateMobileIndicator() {
    const totalH = document.documentElement.scrollHeight - window.innerHeight;
    const prog = totalH > 0 ? window.scrollY / totalH : 0;
    const mf = document.getElementById('mobileFill');
    if (mf) mf.style.height = Math.min(100, prog * 100) + '%';
}

// Boot
if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', () => { if (document.fonts?.ready) document.fonts.ready.then(init); else init(); });
else
    init();

window.addEventListener('load', () => {
    computeCheckpointY(sectionCount || document.querySelectorAll('[data-checkpoint]').length);
    const idx = Math.min(charState.currentCheckpoint, checkpointY.length - 1);
    if (checkpointY[idx] !== undefined) charState.targetY = checkpointY[idx];
});
