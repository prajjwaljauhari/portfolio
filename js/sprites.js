// ================================================================
// SPRITES — Pixel Art Character & Drawing
// ================================================================
// Each sprite is a 16x12 2D array. Pixel values:
// 0=transparent, 1=skin, 2=hair, 3=eye, 4=shirt,
// 5=pants, 6=shoe, 7=cape, 8=blush, 9=hat, 10=stripe

const COLORS = {
    skin: '#ffd5b8', skinShadow: '#e8bfa0',
    hair: '#5c4735', hairLight: '#6d5945', hairDark: '#4a3728',
    eye: '#2d2d2d', eyeWhite: '#fff',
    shirt: '#4fc3f7', shirtLight: '#7dd5f9', shirtShadow: '#3a9fd4',
    stripe: '#fff',
    pants: '#37474f', pantsLight: '#4a5a63',
    shoes: '#795548', shoesLight: '#8d6e63',
    cape: '#ff6b35', capeLight: '#ff8a65',
    blush: '#ffcdd2', hat: '#ff6b35', hatBand: '#ff9a44',
};

const SPRITES = {
    stand: [
        [0,0,0,0,0,9,9,9,0,0,0,0],
        [0,0,0,9,9,9,9,9,9,9,0,0],
        [0,0,9,9,9,1,1,1,9,9,9,0],
        [0,0,0,9,1,1,1,1,1,9,0,0],
        [0,0,0,0,1,3,1,3,1,0,0,0],
        [0,0,0,0,1,1,8,1,1,0,0,0],
        [0,0,0,0,4,4,4,4,4,0,0,0],
        [0,0,0,7,4,10,4,10,4,7,0,0],
        [0,0,0,7,4,4,4,4,4,7,0,0],
        [0,0,0,0,4,4,10,4,4,0,0,0],
        [0,0,0,0,4,10,4,10,4,0,0,0],
        [0,0,0,0,5,5,5,5,5,0,0,0],
        [0,0,0,0,5,5,5,5,5,0,0,0],
        [0,0,0,0,5,5,5,5,5,0,0,0],
        [0,0,0,6,0,0,0,0,6,0,0,0],
        [0,0,0,6,0,0,0,0,6,0,0,0],
    ],
    walk1: [
        [0,0,0,0,0,9,9,9,0,0,0,0],
        [0,0,0,9,9,9,9,9,9,9,0,0],
        [0,0,9,9,9,1,1,1,9,9,9,0],
        [0,0,0,9,1,1,1,1,1,9,0,0],
        [0,0,0,0,1,3,1,3,1,0,0,0],
        [0,0,0,0,1,1,8,1,1,0,0,0],
        [0,0,0,0,4,4,4,4,4,0,0,0],
        [0,0,0,7,4,10,4,10,4,7,0,0],
        [0,0,0,7,4,4,4,4,4,7,0,0],
        [0,0,0,0,4,4,10,4,4,0,0,0],
        [0,0,0,0,4,10,4,10,4,0,0,0],
        [0,0,0,0,5,5,5,0,5,0,0,0],
        [0,0,0,0,0,5,5,0,5,0,0,0],
        [0,0,0,0,0,5,0,0,0,0,0,0],
        [0,0,0,0,6,0,0,0,6,0,0,0],
        [0,0,0,0,6,0,0,0,0,0,0,0],
    ],
    walk2: [
        [0,0,0,0,0,9,9,9,0,0,0,0],
        [0,0,0,9,9,9,9,9,9,9,0,0],
        [0,0,9,9,9,1,1,1,9,9,9,0],
        [0,0,0,9,1,1,1,1,1,9,0,0],
        [0,0,0,0,1,3,1,3,1,0,0,0],
        [0,0,0,0,1,1,8,1,1,0,0,0],
        [0,0,0,0,4,4,4,4,4,0,0,0],
        [0,0,0,7,4,10,4,10,4,7,0,0],
        [0,0,0,7,4,4,4,4,4,7,0,0],
        [0,0,0,0,4,4,10,4,4,0,0,0],
        [0,0,0,0,4,10,4,10,4,0,0,0],
        [0,0,0,5,0,5,5,5,0,0,0,0],
        [0,0,0,5,0,5,5,0,0,0,0,0],
        [0,0,0,0,0,0,5,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,6,0,0,0],
        [0,0,0,0,0,0,0,0,6,0,0,0],
    ],
    celebrate: [
        [0,0,0,0,0,9,9,9,0,0,0,0],
        [0,0,0,9,9,9,9,9,9,9,0,0],
        [0,0,9,9,9,1,1,1,9,9,9,0],
        [0,0,0,9,1,1,1,1,1,9,0,0],
        [0,0,0,0,1,3,1,3,1,0,0,0],
        [0,0,0,0,1,1,8,1,1,0,0,0],
        [0,0,0,0,4,4,0,4,4,0,0,0],
        [0,0,0,7,4,4,4,4,4,7,0,0],
        [0,0,7,0,4,4,4,4,4,0,7,0],
        [0,0,0,0,4,4,4,4,4,0,0,0],
        [0,0,0,0,4,4,4,4,4,0,0,0],
        [0,0,0,0,5,0,0,5,0,0,0,0],
        [0,0,0,0,0,5,5,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0,0,0],
        [0,0,6,0,0,0,0,0,0,6,0,0],
        [0,0,0,6,0,0,0,0,6,0,0,0],
    ],
};

function getPixelColor(val) {
    switch (val) {
        case 0: return null;
        case 1: return COLORS.skin;
        case 2: return COLORS.hair;
        case 3: return COLORS.eye;
        case 4: return COLORS.shirt;
        case 5: return COLORS.pants;
        case 6: return COLORS.shoes;
        case 7: return COLORS.cape;
        case 8: return COLORS.blush;
        case 9: return COLORS.hat;
        case 10: return COLORS.stripe;
        default: return null;
    }
}

function drawSprite(ctx, cx, cy, size, frame, celebrating, phase) {
    const sprite = SPRITES[frame] || SPRITES.stand;
    const rows = sprite.length, cols = sprite[0].length;
    const px = size / Math.max(rows, cols);

    let offY = 0, rot = 0;
    if (celebrating) {
        offY = -Math.sin(phase * Math.PI * 4) * 4;
        rot = Math.sin(phase * Math.PI * 2) * 0.06;
    }

    ctx.save();
    ctx.translate(cx, cy + offY);
    ctx.rotate(rot);
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const color = getPixelColor(sprite[r][c]);
            if (color) {
                ctx.fillStyle = color;
                ctx.fillRect((c - cols / 2) * px, (r - rows / 2) * px, px, px);
            }
        }
    }
    ctx.restore();
}
