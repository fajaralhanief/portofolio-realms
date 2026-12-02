import sharp from "sharp";
import path from "node:path";
import fs from "node:fs/promises";

const DIR = path.resolve("public/art/samudera");

function dilateMask(mask, width, height, radius) {
    const horiz = new Uint8Array(width * height);
    const out = new Uint8Array(width * height);

    for (let y = 0; y < height; y++) {
        const row = y * width;
        for (let x = 0; x < width; x++) {
            let hit = 0;
            const x0 = Math.max(0, x - radius);
            const x1 = Math.min(width - 1, x + radius);
            for (let k = x0; k <= x1; k++) {
                if (mask[row + k]) { hit = 1; break; }
            }
            horiz[row + x] = hit;
        }
    }

    for (let y = 0; y < height; y++) {
        const y0 = Math.max(0, y - radius);
        const y1 = Math.min(height - 1, y + radius);
        for (let x = 0; x < width; x++) {
            let hit = 0;
            for (let k = y0; k <= y1; k++) {
                if (horiz[k * width + x]) { hit = 1; break; }
            }
            out[y * width + x] = hit;
        }
    }
    return out;
}

function floodExterior(barrier, width, height) {
    const visited = new Uint8Array(width * height);
    const queue = new Int32Array(width * height);
    let head = 0;
    let tail = 0;

    const push = (idx) => {
        if (!visited[idx] && !barrier[idx]) {
            visited[idx] = 1;
            queue[tail++] = idx;
        }
    };

    for (let x = 0; x < width; x++) {
        push(x);
        push((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
        push(y * width);
        push(y * width + (width - 1));
    }

    while (head < tail) {
        const idx = queue[head++];
        const x = idx % width;
        const y = (idx - x) / width;
        if (x > 0) push(idx - 1);
        if (x < width - 1) push(idx + 1);
        if (y > 0) push(idx - width);
        if (y < height - 1) push(idx + width);
    }
    return visited;
}

async function processLayer(filename, preserveInteriorWhite) {
    const inputPath = path.join(DIR, `${filename}.jpg`);
    const outputPath = path.join(DIR, `${filename}.webp`);

    const { data, info } = await sharp(inputPath)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

    const { width, height } = info;
    const total = width * height;
    const out = Buffer.alloc(total * 4);

    let exteriorMask = null;
    if (preserveInteriorWhite) {
        const inkBarrier = new Uint8Array(total);
        for (let i = 0; i < total; i++) {
            const r = data[i * 4];
            const g = data[i * 4 + 1];
            const b = data[i * 4 + 2];
            const minCh = Math.min(r, g, b);
            const maxCh = Math.max(r, g, b);
            if (minCh < 175 || maxCh - minCh > 38) {
                inkBarrier[i] = 1;
            }
        }
        // Tutup celah tipis garis sketsa tinta agar putih anjungan kapal tidak bocor
        const sealedBarrier = dilateMask(inkBarrier, width, height, 6);
        const rawExterior = floodExterior(sealedBarrier, width, height);
        exteriorMask = dilateMask(rawExterior, width, height, 7);
    }

    const whitePoint = 246;
    const marginX = width * 0.04;
    const marginY = height * 0.04;

    for (let i = 0; i < total; i++) {
        const x = i % width;
        const y = (i - x) / width;
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];

        const isInterior = preserveInteriorWhite && !exteriorMask[i];

        if (isInterior) {
            out[i * 4] = r;
            out[i * 4 + 1] = g;
            out[i * 4 + 2] = b;
            out[i * 4 + 3] = 255;
            continue;
        }

        // Color-to-Alpha Unmultiply: buang kertas putih, pertahankan pigmen cat air
        const minNorm = Math.min(r, g, b) / whitePoint;
        let alpha = Math.max(0, Math.min(1, 1 - minNorm));
        if (preserveInteriorWhite) alpha = Math.min(1, alpha * 1.2);

        // Feather halus di 4% tepi luar kanvas agar mustahil ada garis kotak
        const fx = Math.min(x / marginX, (width - 1 - x) / marginX, 1);
        const fy = Math.min(y / marginY, (height - 1 - y) / marginY, 1);
        alpha *= Math.max(0, Math.min(1, fx * fy));

        if (alpha < 0.02) {
            out[i * 4 + 3] = 0;
        } else {
            const inv = (1 - alpha) * 255;
            out[i * 4] = Math.round(Math.max(0, Math.min(255, (r - inv) / alpha)));
            out[i * 4 + 1] = Math.round(Math.max(0, Math.min(255, (g - inv) / alpha)));
            out[i * 4 + 2] = Math.round(Math.max(0, Math.min(255, (b - inv) / alpha)));
            out[i * 4 + 3] = Math.round(alpha * 255);
        }
    }

    await sharp(out, { raw: { width, height, channels: 4 } })
        .webp({ quality: 90, alphaQuality: 95 })
        .toFile(outputPath);

    console.log(`✓ Transparent WebP ready: public/art/samudera/${filename}.webp`);
}

await fs.access(DIR);
await processLayer("r1-sunset", false);
await processLayer("r1-harbor", false);
await processLayer("r1-vessel", true);
await processLayer("r1-waves", true);