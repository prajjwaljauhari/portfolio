// ================================================================
// PARTICLES — Celebration Burst & Floating Coins
// ================================================================

let particles = [];
let floatingCoins = [];
let lastCoinSpawn = -3000;

const PARTICLE_COLORS = [
    '#ff6b35', '#ff9a44', '#ffd700', '#2ec4b6',
    '#ffd166', '#e71d36', '#fff', '#ff69b4',
    '#7dd5f9', '#00e676',
];

function spawnCelebrationParticles(x, y) {
    for (let i = 0; i < 35; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 8;
        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 5,
            life: 1,
            decay: 0.008 + Math.random() * 0.015,
            size: 2 + Math.random() * 5,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            shape: Math.random() > 0.5 ? 'rect' : 'circle',
        });
    }
}

function drawParticles(ctx) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.99;
        p.life -= p.decay;

        if (p.life <= 0) { particles.splice(i, 1); continue; }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.life * 10);
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        }
    }
    ctx.globalAlpha = 1;
}

function spawnFloatingCoin(canvas, dpr) {
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    floatingCoins.push({
        x: (w / 2) + (Math.random() - 0.5) * 60,
        y: Math.random() * h,
        life: 1,
        size: 4 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
    });
}

function drawFloatingCoins(ctx, timestamp) {
    for (let i = floatingCoins.length - 1; i >= 0; i--) {
        const c = floatingCoins[i];
        c.life -= 0.003;
        if (c.life <= 0) { floatingCoins.splice(i, 1); continue; }

        const bob = Math.sin(timestamp / 600 + c.phase) * 3;
        const alpha = Math.min(c.life * 2, 1);

        ctx.globalAlpha = alpha * 0.4;
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(c.x, c.y + bob, c.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff3c9';
        ctx.beginPath();
        ctx.arc(c.x - 1, c.y + bob - 1, c.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function updateCoinSpawn(timestamp, canvas, dpr) {
    if (timestamp - lastCoinSpawn > 3000) {
        spawnFloatingCoin(canvas, dpr);
        lastCoinSpawn = timestamp;
    }
}
