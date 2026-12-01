const CONFIG = {
    // // EDIT HERE: Your partner's name or cute nickname (used in Polaroid & note)
    partnerName: "You & Me 💕",

    // // EDIT HERE: Your anniversary date (shown under the big heart photo)
    anniversaryDate: "29.11.2023",

    // // EDIT HERE: Opening question text
    introTitle: "PLS ACCEPT THE GIFT",

    // // EDIT HERE: Love letter paragraphs (one string per paragraph)
    loveLetterHeading: "HAPPY ANNIVERSARY",
    loveLetterParagraphs: [
        "Happy Anniversary, My Chhavi 🌷",
        "Every single day with you feels like my favorite chapter. Thank you for your endless warmth, your gentle heart, and all the little laughs we share that make ordinary moments unforgettable.",
        "Looking back on every memory we've built together makes me fall for you all over again. You are my safe place, my best friend, my favorite person, and the brightest part of every single day.",
        "Here's to celebrating us today—and to countless more adventures, cozy nights, and milestones side by side. I love you more than words can ever hold! ♥",
         "We're perfect for each other , don't believe in anything else "
    ],

    // // EDIT HERE: Collage captions around the 5 photos
    collageWordTop: "Beautiful",
    collageWordLeft: "My Love",
    collageWordRight: "My Baby",
    collageWordBottom: "Forever",
    collageCounterText: "♥ Happy Anniversary ♥",

    // // EDIT HERE: Big heart screen question & Hug screen bottom text
    foreverQuestion: "Will you be mine?",
    hugTopTitle: "Virtual hug for ya!",
    hugBottomText: "I MISS YOU",

    // // EDIT HERE: Final envelope message & subnote
    envelopeWords: ["I", "LOVE", "YOU"],
    envelopeSubnote: "Happy Anniversary, Forever & Always ♥",

    // // EDIT HERE (OPTIONAL): Paste image URLs/paths to replace the built-in SVG couple portraits.
    // Leave as "" (empty string) to display the cute built-in SVG illustrations.
    photos: {
        polaroid: "1.jpeg",
        collage1: "2.jpeg",
        collage2: "3.jpeg",
        collage3: "4.jpeg",
        collage4: "5.jpeg",
        collageCenter: "6.jpeg",
        foreverBigHeart: "7.jpeg"
    }
};

// ==========================================================================
// APPLICATION STATE & SCREEN ROUTER
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const screens = Array.from(document.querySelectorAll(".screen"));
    const visitedPenguins = new Set();
    const cryFrameSobbing = document.getElementById("cryFrameSobbing");
    const cryFrameFlood = document.getElementById("cryFrameFlood");
    const hugBearFrames = Array.from(document.querySelectorAll("#hugBearsStage .hug-bears-img"));
    let cryTimer = null;
    let hugTimer = null;

    applyConfigToDOM();
    spawnAmbientHearts();

    function setCryingFrame(showFlood) {
        if (!cryFrameSobbing || !cryFrameFlood) return;
        cryFrameSobbing.classList.toggle("is-visible", !showFlood);
        cryFrameFlood.classList.toggle("is-visible", showFlood);
    }

    function stopCryingLoop() {
        if (cryTimer) {
            clearInterval(cryTimer);
            cryTimer = null;
        }
    }

    function startCryingLoop() {
        stopCryingLoop();
        let showFlood = false;
        setCryingFrame(false);
        cryTimer = setInterval(() => {
            showFlood = !showFlood;
            setCryingFrame(showFlood);
        }, 720);
    }

    function setHugFrame(activeIndex) {
        hugBearFrames.forEach((img, idx) => {
            img.classList.toggle("is-visible", idx === activeIndex);
        });
    }

    function stopHugLoop() {
        if (hugTimer) {
            clearInterval(hugTimer);
            hugTimer = null;
        }
    }

    function startHugLoop() {
        stopHugLoop();
        if (hugBearFrames.length === 0) return;
        let frameIndex = 0;
        setHugFrame(0);
        hugTimer = setInterval(() => {
            frameIndex = (frameIndex + 1) % hugBearFrames.length;
            setHugFrame(frameIndex);
        }, 380);
    }

    function showScreen(screenId) {
        screens.forEach((screen) => {
            screen.classList.toggle("is-active", screen.id === screenId);
        });

        if (screenId === "screen-no") {
            startCryingLoop();
        } else {
            stopCryingLoop();
        }

        if (screenId === "screen-hug") {
            startHugLoop();
        } else {
            stopHugLoop();
        }

        // Trigger celebratory confetti when opening the cake or final envelope
        if (screenId === "screen-celebrate") {
            fireConfettiBurst(0.65);
        } else if (screenId === "screen-envelope") {
            setTimeout(() => fireConfettiBurst(0.85), 450);
        }
    }

    // Soft synthesized pop chime using Web Audio API (zero external audio files needed)
    function playCutePop(freq = 540) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.35, ctx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.15);
        } catch {
            // Ignore audio errors if autoplay policy restricts sound
        }
    }

    function fireConfettiBurst(spreadFactor = 0.7) {
        if (typeof window.confetti !== "function") return;
        window.confetti({
            particleCount: 55,
            spread: 70 * spreadFactor,
            origin: { y: 0.6 },
            colors: ["#ff758f", "#ffb703", "#8ecae6", "#ffccd5", "#fb8500"]
        });
    }

    // Screen 1 Buttons: YES & NO
    const btnYes = document.getElementById("btnYes");
    const btnNo = document.getElementById("btnNo");
    const btnTryAgain = document.getElementById("btnTryAgain");

    if (btnYes) {
        btnYes.addEventListener("click", () => {
            playCutePop(600);
            fireConfettiBurst(0.6);
            showScreen("screen-choose");
        });
    }

    if (btnNo) {
        btnNo.addEventListener("click", () => {
            playCutePop(320);
            showScreen("screen-no");
        });
    }

    if (btnTryAgain) {
        btnTryAgain.addEventListener("click", () => {
            playCutePop(480);
            showScreen("screen-intro");
        });
    }

    // Screen 3: Choose one of the 3 penguins
    const penguinButtons = document.querySelectorAll(".penguin-choice");
    penguinButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            btn.classList.add("is-visited");
            visitedPenguins.add(targetId);
            playCutePop(580);
            if (targetId) showScreen(targetId);
        });
    });

    // "CLICK ME" Heart Buttons & Back to Penguins Button
    const nextButtons = document.querySelectorAll("[data-next]");
    nextButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextId = btn.getAttribute("data-next");
            playCutePop(620);
            if (nextId) showScreen(nextId);
        });
    });

    // Fun Interactive Detail: Click the Anniversary Cake Penguin to make a wish
    const cakeGroup = document.getElementById("cakeGroup");
    if (cakeGroup) {
        cakeGroup.addEventListener("click", () => {
            cakeGroup.classList.toggle("is-wished");
            playCutePop(700);
            fireConfettiBurst(0.5);
        });
    }
});

// ==========================================================================
// APPLY CONFIG VALUES & OPTIONAL CUSTOM PHOTOS
// ==========================================================================
function applyConfigToDOM() {
    setText("introTitle", CONFIG.introTitle);
    setText("polaroidCaption", CONFIG.partnerName);
    setText("letterTitle", CONFIG.loveLetterHeading);
    setText("anniversaryDateText", CONFIG.anniversaryDate);
    setText("collageWordLeft", CONFIG.collageWordLeft);
    setText("collageWordRight", CONFIG.collageWordRight);
    setText("collageWordBottom", CONFIG.collageWordBottom);
    setText("collageCounter", CONFIG.collageCounterText);
    setText("foreverTitle", CONFIG.foreverQuestion);
    setText("hugTitle", CONFIG.hugTopTitle);
    setText("hugBottomText", CONFIG.hugBottomText);
    setText("envelopeSubnote", CONFIG.envelopeSubnote);

    const topWordEl = document.getElementById("collageWordTop");
    if (topWordEl && topWordEl.firstElementChild) {
        topWordEl.firstElementChild.textContent = CONFIG.collageWordTop;
    }

    const letterBodyEl = document.getElementById("letterBody");
    if (letterBodyEl && Array.isArray(CONFIG.loveLetterParagraphs)) {
        letterBodyEl.innerHTML = "";
        CONFIG.loveLetterParagraphs.forEach((paragraph) => {
            const p = document.createElement("p");
            p.textContent = paragraph;
            letterBodyEl.appendChild(p);
        });
    }

    const envelopeMsgEl = document.getElementById("envelopeMessage");
    if (envelopeMsgEl && Array.isArray(CONFIG.envelopeWords)) {
        envelopeMsgEl.innerHTML = "";
        CONFIG.envelopeWords.forEach((word, index) => {
            const span = document.createElement("span");
            span.className = `love-word lw-${index + 1}`;
            span.textContent = word;
            envelopeMsgEl.appendChild(span);
        });
    }

    // Optional custom photo swaps (keeps built-in SVG portraits if empty or missing)
    swapPhotoIfProvided("polaroidPhotoSlot", CONFIG.photos.polaroid, CONFIG.partnerName);
    swapPhotoIfProvided("collageSlot1", CONFIG.photos.collage1, "Anniversary memory 1");
    swapPhotoIfProvided("collageSlot2", CONFIG.photos.collage2, "Anniversary memory 2");
    swapPhotoIfProvided("collageSlot3", CONFIG.photos.collage3, "Anniversary memory 3");
    swapPhotoIfProvided("collageSlot4", CONFIG.photos.collage4, "Anniversary memory 4");
    swapHeartPhotoIfProvided("collageSlotCenter", CONFIG.photos.collageCenter, "centerHeartClip", 14, 8, 132, 130);
    swapHeartPhotoIfProvided("foreverHeartSlot", CONFIG.photos.foreverBigHeart, "bigHeartClip", 22, 12, 276, 260);
}
function setText(elementId, value) {
    const el = document.getElementById(elementId);
    if (el && typeof value === "string") {
        el.textContent = value;
    }
}

function swapPhotoIfProvided(slotId, url, altText) {
    if (!url) return;
    const slot = document.getElementById(slotId);
    if (!slot) return;
    const fallbackMarkup = slot.innerHTML;
    const img = document.createElement("img");
    img.src = url;
    img.alt = altText;
    img.onerror = () => {
        slot.innerHTML = fallbackMarkup;
    };
    slot.innerHTML = "";
    slot.appendChild(img);
}

function swapHeartPhotoIfProvided(slotId, url, clipId, viewX, viewY, viewW, viewH) {
    if (!url) return;
    const slot = document.getElementById(slotId);
    if (!slot) return;
    const svg = slot.querySelector("svg");
    const clippedGroup = svg ? svg.querySelector(`[clip-path="url(#${clipId})"]`) : null;
    if (!clippedGroup) return;
    const fallbackMarkup = clippedGroup.innerHTML;
    const probe = new Image();
    probe.onload = () => {
        const imgEl = document.createElementNS("http://www.w3.org/2000/svg", "image");
        imgEl.setAttribute("href", url);
        imgEl.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", url);
        imgEl.setAttribute("x", String(viewX));
        imgEl.setAttribute("y", String(viewY));
        imgEl.setAttribute("width", String(viewW));
        imgEl.setAttribute("height", String(viewH));
        imgEl.setAttribute("preserveAspectRatio", "xMidYMin slice");
        clippedGroup.innerHTML = "";
        clippedGroup.appendChild(imgEl);
    };
    probe.onerror = () => {
        clippedGroup.innerHTML = fallbackMarkup;
    };
    probe.src = url;
}

// ==========================================================================
// AMBIENT FLOATING HEARTS & SNOWFLAKES
// ==========================================================================
function spawnAmbientHearts() {
    const container = document.getElementById("ambientBg");
    if (!container) return;

    const symbols = ["♡", "♥", "❄", "✦"];
    const count = 16;

    for (let i = 0; i < count; i += 1) {
        const span = document.createElement("span");
        span.className = "ambient-particle";
        span.textContent = symbols[i % symbols.length];
        span.style.left = `${(i * 6.5 + Math.random() * 4).toFixed(1)}%`;
        span.style.fontSize = `${24 + (i % 4) * 8}px`;
        span.style.animationDuration = `${11 + (i % 5) * 3}s`;
        span.style.animationDelay = `${-(i * 1.4)}s`;
        container.appendChild(span);
    }
}
