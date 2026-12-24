"use strict";

// ==========================================
// BACKGROUND STARS
// ==========================================

const starContainer = document.getElementById("stars");

for (let i = 0; i < 110; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "✦" : "·";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (5 + Math.random() * 10) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (1.5 + Math.random() * 3) + "s";

    starContainer.appendChild(star);
}

// ==========================================
// SVG BOUQUET
// ==========================================

const svg = document.getElementById("bouquet");

const palettes = {
    red: {
        colors: ["#7f1836", "#c52e50", "#ff9baa"],
        center: "#ffccd0",
        glow: "#ff557c"
    },

    pink: {
        colors: ["#8e285d", "#d74e91", "#ffc0dd"],
        center: "#ffe5a1",
        glow: "#ff80c4"
    },

    purple: {
        colors: ["#49347d", "#9271c9", "#d8c0ff"],
        center: "#ffe59a",
        glow: "#b28aff"
    },

    white: {
        colors: ["#aaa9b5", "#e7e3e9", "#ffffff"],
        center: "#ffdc6e",
        glow: "#ffffff"
    },

    yellow: {
        colors: ["#9d691d", "#e7b642", "#fff0a0"],
        center: "#fff5c5",
        glow: "#ffe18b"
    },

    orange: {
        colors: ["#a34e32", "#e88a55", "#ffd0a0"],
        center: "#ffe18b",
        glow: "#ffae75"
    }
};

const flowerData = [
    {x:350, y:115, r:43, type:"rose", color:"red"},
    {x:205, y:205, r:43, type:"daisy", color:"white"},
    {x:495, y:220, r:43, type:"daisy", color:"pink"},
    {x:350, y:290, r:56, type:"rose", color:"red"},
    {x:105, y:345, r:39, type:"daisy", color:"purple"},
    {x:225, y:380, r:42, type:"daisy", color:"yellow"},
    {x:585, y:360, r:37, type:"daisy", color:"white"},
    {x:480, y:425, r:48, type:"rose", color:"red"},
    {x:145, y:485, r:37, type:"rose", color:"pink"},
    {x:350, y:490, r:43, type:"daisy", color:"purple"},
    {x:560, y:490, r:35, type:"daisy", color:"orange"},
    {x:270, y:180, r:19, type:"daisy", color:"pink"},
    {x:425, y:350, r:19, type:"daisy", color:"white"},
    {x:235, y:445, r:18, type:"daisy", color:"white"}
];

// ==========================================
// SVG DEFINITIONS
// ==========================================

let output = `
<defs>

    <filter id="flowerGlow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
        </feMerge>
    </filter>

    <filter id="leafGlow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="2.5" result="blur"/>
        <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
        </feMerge>
    </filter>

    <radialGradient id="stemGradient">
        <stop offset="0%" stop-color="#73f58a"/>
        <stop offset="100%" stop-color="#075327"/>
    </radialGradient>

    <linearGradient id="ribbonGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff9cae"/>
        <stop offset="45%" stop-color="#e52f53"/>
        <stop offset="100%" stop-color="#8f102c"/>
    </linearGradient>

`;

// Patterns add the ASCII texture.

Object.keys(palettes).forEach(name => {

    const color = palettes[name].colors[2];

    output += `
    <pattern id="${name}Pattern"
        width="18" height="16"
        patternUnits="userSpaceOnUse">

        <text x="0" y="8"
            font-size="8"
            fill="${color}"
            font-family="monospace"
            font-weight="bold">*+x</text>

        <text x="4" y="16"
            font-size="7"
            fill="${color}"
            font-family="monospace">.:#</text>

    </pattern>
    `;
});

output += </defs>;

// ==========================================
// STEMS
// ==========================================

output += <g id="stems" fill="none" stroke-linecap="round">;

flowerData.forEach((f, i) => {

    const endX = 350 + (i - 6) * 7;

    output += `
    <path
        d="M ${f.x} ${f.y + f.r * 0.65}
           Q ${(f.x + 350) / 2} 510
           ${endX} 735"
        stroke="url(#stemGradient)"
        stroke-width="3.5"
        opacity=".95"/>
    `;
});

output += </g>;

// ==========================================
// DETAILED LEAVES
// ==========================================

function createLeaf(x, y, angle, size) {

    return `
    <g class="leaf-group"
       transform="translate(${x} ${y}) rotate(${angle})"
       filter="url(#leafGlow)">

        <path
            d="M 0 0
               Q ${size*.35} ${-size*.8}
                 ${size} 0
               Q ${size*.4} ${size*.8}
                 0 0 Z"
            fill="#168c43"
            stroke="#65f28b"
            stroke-width="1.2"/>

        <path
            d="M 0 0 L ${size} 0"
            stroke="#b0ffad"
            stroke-width="1"
            opacity=".9"/>

        <path
            d="M ${size*.35} 0 L ${size*.48} ${-size*.25}
               M ${size*.58} 0 L ${size*.72} ${size*.25}"
            stroke="#7df69a"
            stroke-width=".9"/>

        <text
            x="${size*.3}"
            y="3"
            font-size="7"
            fill="#c0ffc4"
            class="glyph-text">x+.</text>
    </g>
    `;
}

output += <g id="foliage">;

// Main side leaves.

const leaves = [
    [350,530,-160,80],
    [350,550,-20,90],
    [310,510,-145,75],
    [390,515,-35,75],
    [265,480,-160,80],
    [430,480,-20,85],
    [205,460,-150,75],
    [485,455,-30,75],
    [290,565,-135,65],
    [410,565,-45,65],
    [250,540,-150,55],
    [450,535,-30,60],
    [330,600,-150,50],
    [375,610,-30,50],
    [180,510,-170,55],
    [520,510,-10,55]
];

leaves.forEach(item => {
    output += createLeaf(...item);
});

// Fine green foliage.

for (let i = 0; i < 65; i++) {

    const x = 115 + Math.random() * 470;
    const y = 450 + Math.random() * 140;
    const angle = -170 + Math.random() * 340;
    const size = 12 + Math.random() * 28;

    output += createLeaf(x, y, angle, size);
}

output += </g>;

// ==========================================
// FLOWER PETALS
// ==========================================

function createFlower(f, index) {

    const p = palettes[f.color];

    let result = `
    <g class="flower"
       style="animation-delay:${index * 0.12}s"
       transform="translate(${f.x} ${f.y})"
       filter="url(#flowerGlow)">
    `;

    const petalCount = f.type === "rose" ? 16 : 18;

    // Outer petals.

    for (let i = 0; i < petalCount; i++) {

        const angle = i * 360 / petalCount;

        result += `
        <g transform="rotate(${angle})">

            <ellipse
                cx="0"
                cy="${-f.r * 0.64}"
                rx="${f.r * 0.25}"
                ry="${f.r * 0.64}"
                fill="${p.colors[1]}"
                stroke="${p.colors[2]}"
                stroke-width="1.4"/>

            <ellipse
                cx="0"
                cy="${-f.r * 0.64}"
                rx="${f.r * 0.23}"
                ry="${f.r * 0.60}"
                fill="url(#${f.color}Pattern)"
                opacity=".65"/>

            <path
                d="M 0 ${-f.r*.2}
                   Q 0 ${-f.r*.65} 0 ${-f.r*1.1}"
                stroke="${p.colors[2]}"
                stroke-width="1"
                opacity=".7"/>

        </g>
        `;
    }

    // Inner rose petals.

    if (f.type === "rose") {

        for (let i = 0; i < 11; i++) {

            const angle = i * 360 / 11;

            result += `
            <g transform="rotate(${angle})">

                <ellipse
                    cx="0"
                    cy="${-f.r*.31}"
                    rx="${f.r*.25}"
                    ry="${f.r*.40}"
                    fill="${p.colors[0]}"
                    stroke="${p.colors[2]}"
                    stroke-width="1.2"/>

                <ellipse
                    cx="0"
                    cy="${-f.r*.31}"
                    rx="${f.r*.21}"
                    ry="${f.r*.35}"
                    fill="url(#${f.color}Pattern)"
                    opacity=".75"/>

            </g>
            `;
        }

        result += `
        <circle
            cx="0" cy="0"
            r="${f.r*.21}"
            fill="${p.colors[0]}"
            stroke="${p.colors[2]}"
            stroke-width="2"/>

        <path
            d="M -7 -5 Q 8 -14 5 4 Q -3 12 -9 3"
            fill="none"
            stroke="${p.colors[2]}"
            stroke-width="2"/>

        <text
            x="-12" y="5"
            font-size="10"
            fill="${p.colors[2]}"
            class="glyph-text">x*+</text>
        `;

    } else {

        result += `
        <circle cx="0" cy="0"
            r="${f.r*.27}"
            fill="${p.center}"
            stroke="#e9b64c"
            stroke-width="2"/>

        <circle cx="0" cy="0"
            r="${f.r*.17}"
            fill="#f8c74e"/>

        <text
            x="-12" y="4"
            font-size="10"
            fill="#fff9d6"
            class="glyph-text">+*x</text>
        `;
    }

    result += </g>;

    return result;
}

// ==========================================
// DRAW FLOWERS
// ==========================================

output += <g id="flowers">;

flowerData.forEach((f, index) => {
    output += createFlower(f, index);
});

output += </g>;

// ==========================================
// EXTRA LITTLE BLOSSOMS
// ==========================================

output += <g id="tiny-blossoms">;

const tinyFlowers = [
    [160,300,11],
    [280,340,10],
    [390,220,12],
    [540,290,10],
    [190,420,10],
    [450,320,10],
    [330,410,12],
    [115,420,9],
    [580,440,9]
];

tinyFlowers.forEach((f, i) => {

    const color = i % 2 === 0 ? "white" : "pink";

    output += createFlower({
        x: f[0],
        y: f[1],
        r: f[2],
        type: "daisy",
        color: color
    }, i + 15);
});

output += </g>;

// ==========================================
// RIBBON
// ==========================================

output += `

<g id="ribbon" filter="url(#flowerGlow)">

    <path
        d="M 350 660
           C 295 595 225 610 250 665
           C 265 695 315 675 350 660
           C 405 595 475 610 450 665
           C 435 695 385 675 350 660"
        fill="url(#ribbonGradient)"
        stroke="#ff8299"
        stroke-width="5"/>

    <path
        d="M 350 660
           C 310 710 285 755 265 790
           L 315 745
           L 350 660"
        fill="#bd2447"
        stroke="#ff859e"
        stroke-width="4"/>

    <path
        d="M 350 660
           C 390 710 415 755 435 790
           L 385 745
           L 350 660"
        fill="#d42c4c"
        stroke="#ff859e"
        stroke-width="4"/>

    <ellipse
        cx="350" cy="660"
        rx="15" ry="17"
        fill="#ffcb83"
        stroke="#fff0b8"
        stroke-width="3"/>

    <path
        d="M 350 645
           Q 315 635 285 652
           M 350 645
           Q 385 635 415 652"
        fill="none"
        stroke="#ffb2c1"
        stroke-width="3"/>

</g>
`;

// ==========================================
// SPARKLES AROUND THE BOUQUET
// ==========================================

output += <g id="sparkles" fill="#fff0dc">;

const sparkles = [
    [350,35,10],
    [115,160,6],
    [575,150,7],
    [70,290,5],
    [630,270,6],
    [180,100,5],
    [500,85,6],
    [90,510,5],
    [615,530,5]
];

sparkles.forEach(s => {

    output += `
    <path
        d="M ${s[0]} ${s[1]-s[2]}
           L ${s[0]+s[2]*.25} ${s[1]-s[2]*.25}
           L ${s[0]+s[2]} ${s[1]}
           L ${s[0]+s[2]*.25} ${s[1]+s[2]*.25}
           L ${s[0]} ${s[1]+s[2]}
           L ${s[0]-s[2]*.25} ${s[1]+s[2]*.25}
           L ${s[0]-s[2]} ${s[1]}
           L ${s[0]-s[2]*.25} ${s[1]-s[2]*.25} Z"
        filter="url(#flowerGlow)"/>
    `;
});

output += </g>;

// ==========================================
// INSERT COMPLETE BOUQUET
// ==========================================

svg.innerHTML = output;

// ==========================================
// MUSIC PLAYER
// ==========================================

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            musicButton.textContent = "♫ MUSIC PLAYING";
        } catch (error) {
            musicButton.textContent = "MUSIC FILE NOT FOUND";
            console.error("Music playback error:", error);
        }

    } else {

        music.pause();
        musicButton.textContent = "♫ PLAY MUSIC";

    }
});

console.log("JAI bouquet successfully initialized.");