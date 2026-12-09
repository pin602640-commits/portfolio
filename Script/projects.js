/* =========================================================
   PROJECT DATA  (sample / fake data — replace with your real work)

   There are NO separate HTML pages per project.
   • Home page cards       → built from PROJECTS with .map()
   • Detail page           → ONE file, poster.html?id=<id>
                             finds the project by id and builds
                             every section with .map()
   To add a project: copy one object, change the values. Done.

   mockup:  which CSS mockup to draw
            "poster" | "banner" | "video" | "bottle"  (also "phone" | "laptop")
   media:   OPTIONAL — your real work file. When set, it replaces the drawing:
            "img/my-poster.jpg"  → shown as an image
            "img/my-video.mp4"   → plays as a silent looping video
            (gallery items can have their own "media" too)
   gallery: 3 extra views; "kind" picks the drawing
            "poster" | "banner" (size: "wide" | "square" | "tall") | "video"
            "bottles" | "box" | "label"   ("ring" | "list" | "bars" | "grid" | "form" | "phone")
   ========================================================= */

const PROJECTS = [
    {
        id: "fittrack",
        title: "FitTrack",
        tagline: "Fitness app for a healthier you",
        category: "Poster",
        year: 2026,
        role: "Poster & Visual Design",
        tools: ["Photoshop", "Illustrator"],
        mockup: "poster",
        media: "", // e.g. "img/fittrack-poster.jpg"
        colors: ["#4b3fc9", "#9a8cff", "#ff8a4c", "#11162f", "#f3f4ff"],
        screen: { title: "Move Today", text: "Your daily goal starts now", stat: "72%" },
        description: "A bold campaign poster series for a fitness app, built around one big, motivating number.",
        goal: "Make people stop scrolling and feel like moving today.",
        challenge: "Fitness posters all look the same — gyms, sweat and stock photos.",
        solution: "A clean violet layout with one huge goal ring and warm orange highlights.",
        features: [
            { icon: "⭕", title: "Goal Ring", text: "One big ring as the hero of every poster." },
            { icon: "🔤", title: "Bold Type", text: "Short, punchy headlines readable from far away." },
            { icon: "🎨", title: "Two Colours", text: "Violet calm + orange energy, nothing else." },
            { icon: "📐", title: "Series Grid", text: "One grid so all posters feel like a family." }
        ],
        process: [
            { title: "Research", text: "Collected 40+ fitness ads and listed what felt tired." },
            { title: "Sketch", text: "Drew 12 thumbnail layouts on paper." },
            { title: "Design", text: "Built the final posters in Illustrator." },
            { title: "Mockup", text: "Placed them in real scenes with Photoshop." }
        ],
        gallery: [
            { kind: "poster", title: "Poster 1 — Daily Goal", text: "One huge ring as the hero.", headline: "Move Today", stat: "72%" },
            { kind: "poster", title: "Poster 2 — Workouts", text: "Short routines for busy days.", headline: "20 Min Power", stat: "20m" },
            { kind: "poster", title: "Poster 3 — Streak", text: "Celebrate showing up every day.", headline: "Keep The Streak", stat: "12d" }
        ]
    },
    {
        id: "travelease",
        title: "TravelEase",
        tagline: "Explore the world with ease",
        category: "Banner",
        year: 2026,
        role: "Web Banner Design",
        tools: ["Photoshop", "Illustrator"],
        mockup: "banner",
        media: "", // e.g. "img/travelease-banner.jpg"
        colors: ["#ff8a4c", "#ffcc9a", "#16233a", "#1fb5a8", "#f3f4fa"],
        screen: { title: "Dream. Discover.", text: "Explore", image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=500&q=70" },
        description: "A set of web banners for a travel agency's summer sale, in every common ad size.",
        goal: "Get more clicks on the summer travel deals.",
        challenge: "Banners must work from a tiny 300×250 box up to a full-width hero.",
        solution: "One strong photo, one headline, one orange button — scaled across all sizes.",
        features: [
            { icon: "🖼️", title: "Hero Photo", text: "A single dreamy city photo sets the mood." },
            { icon: "📏", title: "6 Sizes", text: "From mobile square to desktop leaderboard." },
            { icon: "🟧", title: "Clear Button", text: "Orange call-to-action that always stands out." },
            { icon: "⚡", title: "Light Files", text: "Exported small so the ads load fast." }
        ],
        process: [
            { title: "Brief", text: "Listed the sizes and the one message to say." },
            { title: "Key Visual", text: "Designed the biggest banner first." },
            { title: "Resize", text: "Adapted the layout to every smaller size." },
            { title: "Export", text: "Optimised every file for the web." }
        ],
        gallery: [
            { kind: "banner", size: "wide", dims: "728×90", title: "Leaderboard Banner", text: "For the top of news websites." },
            { kind: "banner", size: "square", dims: "300×250", title: "Square Banner", text: "Fits inside articles and feeds.", headline: "Summer Sale", cta: "Save 30%" },
            { kind: "banner", size: "tall", dims: "160×600", title: "Skyscraper Banner", text: "Runs down the side of a page.", headline: "Go Now", cta: "Book" }
        ]
    },
    {
        id: "nova",
        title: "Nova Bottle",
        tagline: "Smart hydration, easier you",
        category: "Video",
        year: 2026,
        role: "Product Video & Motion",
        tools: ["After Effects", "Premiere Pro", "Illustrator"],
        mockup: "video",
        // SAMPLE free CC0 clip from MDN — replace with your own, e.g. "img/nova-video.mp4"
        media: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        colors: ["#2a2770", "#7b6cff", "#ff8a4c", "#e9e9f7", "#16193a"],
        screen: { title: "NOVA", text: "Smart bottle", length: "0:30" },
        description: "A 30-second product launch video for a smart water bottle with a glowing reminder light.",
        goal: "Show the glow-reminder feature in under 30 seconds.",
        challenge: "A water bottle is simple — the video had to make it feel exciting.",
        solution: "Dark scenes, slow 3D turns and a warm orange glow as the hero moment.",
        features: [
            { icon: "💡", title: "Glow Moment", text: "The reminder light is the climax of the video." },
            { icon: "🎬", title: "30 Seconds", text: "Short enough for social media feeds." },
            { icon: "🔄", title: "3D Turns", text: "Smooth product rotations in After Effects." },
            { icon: "🎵", title: "Sound Sync", text: "Cuts edited to the beat in Premiere Pro." }
        ],
        process: [
            { title: "Storyboard", text: "Drew 8 key frames for the whole story." },
            { title: "Design", text: "Prepared the bottle and labels in Illustrator." },
            { title: "Animate", text: "Built the motion and glow in After Effects." },
            { title: "Edit", text: "Cut, coloured and added music in Premiere Pro." }
        ],
        gallery: [
            { kind: "video", title: "Scene 1 — Reveal", text: "The bottle rises out of the dark.", headline: "Meet NOVA", time: "0:04" },
            { kind: "video", title: "Scene 2 — Glow", text: "The reminder light turns on.", headline: "Time To Drink", time: "0:15",
              media: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4" }, // sample clip
            { kind: "video", title: "Scene 3 — End Card", text: "Logo and tagline to finish.", headline: "Stay Hydrated", time: "0:27" }
        ]
    },
    {
        id: "angkor-brew",
        title: "Angkor Brew",
        tagline: "Khmer coffee, modern taste",
        category: "Branding",
        year: 2025,
        role: "Logo & Packaging",
        tools: ["Illustrator", "Photoshop"],
        mockup: "bottle",
        colors: ["#3b2416", "#8a5a3c", "#ff8a4c", "#f4e6d4", "#16110d"],
        screen: { title: "BREW", text: "Cold coffee" },
        description: "Logo, colours and bottle label for a small Phnom Penh cold-brew coffee shop.",
        goal: "Give a local coffee shop a brand that feels both Khmer and modern.",
        challenge: "Using temple patterns without looking old-fashioned.",
        solution: "A simple line logo inspired by Angkor towers, warm coffee browns and clean type.",
        features: [
            { icon: "🏛️", title: "Line Logo", text: "Angkor towers drawn as three simple lines." },
            { icon: "☕", title: "Coffee Palette", text: "Browns and cream with an orange accent." },
            { icon: "🏷️", title: "Bottle Label", text: "Easy to read flavour names on every bottle." },
            { icon: "📱", title: "Social Kit", text: "Templates for the shop's Facebook posts." }
        ],
        process: [
            { title: "Interview", text: "Talked with the owner about the shop's story." },
            { title: "Logo", text: "Sketched 30 logo ideas, picked the simplest." },
            { title: "Colours", text: "Chose a palette from real coffee beans." },
            { title: "Package", text: "Applied the brand to labels and cups." }
        ],
        gallery: [
            { kind: "label", title: "Logo Sheet", text: "The wordmark and its spacing." },
            { kind: "bottles", title: "Flavour Bottles", text: "One colour per flavour." },
            { kind: "box", title: "Gift Box", text: "Packaging for coffee sets." }
        ]
    }
];

/* ---------- helpers ---------- */

// every project opens the same page, picked by its id
const projectLink = (p) => `poster.html?id=${encodeURIComponent(p.id)}`;

// background gradient from two colours of the project
const projectBg = (p, a = 0, b = 1) => `linear-gradient(135deg, ${p.colors[a]}, ${p.colors[b]})`;

// mockup type → card CSS class in style.css
const MOCKUP_CLASS = {
    phone: "mobile-app", laptop: "travel-app", bottle: "bottle-app",
    poster: "mk-center", banner: "mk-center", video: "mk-center"
};

/* ---------- poster / banner / video mockups (CSS in style.css "mk-") ----------
   o = options from a gallery item (headline, stat, size, dims, cta, time, media) */

// your real file: .mp4/.webm/.mov → <video>, anything else → <img>
const mediaHtml = (src, alt) => /\.(mp4|webm|mov)$/i.test(src)
    ? `<video src="${src}" autoplay muted loop playsinline></video>`
    : `<img src="${src}" alt="${alt}">`;

function posterHtml(p, o = {}) {
    const src = o.media || p.media;
    const stat = o.stat || p.screen.stat || "72%";
    return `<div class="mk mk-poster" style="--a:${p.colors[0]}; --b:${p.colors[1]}; --c:${p.colors[2]}">
        ${src ? mediaHtml(src, p.title) : `
        <span class="mk-poster-top">${p.category} · ${p.year}</span>
        <div class="mk-poster-ring" style="--p:${parseInt(stat, 10) || 72}"><b>${stat}</b></div>
        <div><h5>${o.headline || p.screen.title}</h5><p>${p.screen.text}</p></div>
        <span class="mk-poster-foot"><b>${p.title}</b><span>${p.tools[0]}</span></span>`}
    </div>`;
}

function bannerHtml(p, o = {}) {
    const src = o.media || p.media;
    const img = p.screen.image ? `--img: url('${p.screen.image}');` : "";
    return `<div class="mk mk-banner ${o.size || "wide"}" style="--a:${p.colors[2]}; --c:${p.colors[0]}; ${img}">
        ${src ? mediaHtml(src, p.title) : `
        <em class="mk-size">${o.dims || "728×90"}</em>
        <div><small>${p.screen.text}</small><h5>${o.headline || p.screen.title}</h5></div>
        <span class="mk-btn">${o.cta || "Book Now"}</span>`}
    </div>`;
}

/* Video mockup
   • no file            → a drawing of a player (fake progress animation)
   • file + preview     → home card: silent clip that plays while hovering the card
   • file (default)     → a real, working player: play / pause, seek bar, time, fullscreen
                          (wired up by initVideoPlayers below) */
function videoHtml(p, o = {}, preview = false) {
    const src = o.media || p.media;
    const style = `--a:${p.colors[0]}; --b:${p.colors[1]}; --c:${p.colors[2]}`;
    const title = o.headline || p.screen.title;

    if (!src) {
        return `<div class="mk mk-video" style="${style}">
            <div class="mk-video-screen"><span class="mk-video-title">${title}</span><span class="mk-play">▶</span><span class="mk-hd">HD</span></div>
            <div class="mk-video-bar"><span>▶</span><i class="mk-progress"><b></b></i><small>${o.time || "0:12"} / ${p.screen.length || "0:30"}</small></div>
        </div>`;
    }

    if (preview) {
        return `<div class="mk mk-video" data-preview style="${style}">
            <div class="mk-video-screen">
                <video src="${src}" muted loop playsinline preload="metadata"></video>
                <div class="mk-overlay"><span class="mk-video-title">${title}</span><span class="mk-play">▶</span></div>
                <span class="mk-hd">HD</span>
            </div>
            <div class="mk-video-bar"><span>▶</span><i class="mk-progress"><b></b></i><small>Hover to preview</small></div>
        </div>`;
    }

    return `<div class="mk mk-video" data-player style="${style}">
        <div class="mk-video-screen">
            <video src="${src}" playsinline preload="metadata"></video>
            <div class="mk-overlay"><span class="mk-video-title">${title}</span>
                <button class="mk-play" type="button" aria-label="Play ${title}">▶</button></div>
            <span class="mk-hd">HD</span>
        </div>
        <div class="mk-video-bar">
            <button class="mk-toggle" type="button" aria-label="Play or pause">▶</button>
            <i class="mk-progress" role="slider" aria-label="Seek" tabindex="0"><b></b></i>
            <small class="mk-time">0:00 / 0:00</small>
            <button class="mk-full" type="button" aria-label="Full screen">⛶</button>
        </div>
    </div>`;
}

/* ---------- make the real players work ---------- */
function initVideoPlayers() {
    const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
    const players = [...document.querySelectorAll(".mk-video[data-player]")];

    players.forEach((box) => {
        const video = box.querySelector("video");
        const bar = box.querySelector(".mk-progress");
        const fill = bar.querySelector("b");
        const time = box.querySelector(".mk-time");
        const toggle = box.querySelector(".mk-toggle");

        const update = () => {
            fill.style.width = video.duration ? `${(video.currentTime / video.duration) * 100}%` : "0%";
            time.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration)}`;
        };
        const playPause = (e) => {
            e.preventDefault();
            e.stopPropagation(); // don't trigger card links / tilt
            if (video.paused) {
                players.forEach((other) => other !== box && other.querySelector("video").pause()); // one at a time
                video.play();
            } else {
                video.pause();
            }
        };

        box.querySelector(".mk-overlay").addEventListener("click", playPause);
        toggle.addEventListener("click", playPause);
        video.addEventListener("click", playPause);

        video.addEventListener("play", () => { box.classList.add("is-playing"); toggle.textContent = "❚❚"; });
        video.addEventListener("pause", () => { box.classList.remove("is-playing"); toggle.textContent = "▶"; });
        video.addEventListener("ended", () => { video.currentTime = 0; update(); });
        video.addEventListener("timeupdate", update);
        video.addEventListener("loadedmetadata", update);

        // click / arrow keys on the bar to jump
        bar.addEventListener("click", (e) => {
            e.stopPropagation();
            const r = bar.getBoundingClientRect();
            if (video.duration) video.currentTime = ((e.clientX - r.left) / r.width) * video.duration;
        });
        bar.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight") video.currentTime += 5;
            if (e.key === "ArrowLeft") video.currentTime -= 5;
        });

        box.querySelector(".mk-full").addEventListener("click", (e) => {
            e.stopPropagation();
            (video.requestFullscreen || video.webkitEnterFullscreen || (() => {})).call(video);
        });
    });

    // home cards: silent preview while hovering the card
    document.querySelectorAll(".mk-video[data-preview]").forEach((box) => {
        const card = box.closest(".project-card") || box;
        const video = box.querySelector("video");
        card.addEventListener("mouseenter", () => { video.play().catch(() => {}); box.classList.add("is-playing"); });
        card.addEventListener("mouseleave", () => { video.pause(); box.classList.remove("is-playing"); });
    });
}

// small mockup inside a home-page card
function cardMockup(p) {
    const s = p.screen;
    if (p.mockup === "poster") return posterHtml(p);
    if (p.mockup === "banner") return bannerHtml(p);
    if (p.mockup === "video") return videoHtml(p, {}, true); // hover preview in cards
    if (p.mockup === "phone") {
        return `<div class="phone"><i></i><b>${s.title}</b><span>${s.text}</span></div>`;
    }
    if (p.mockup === "laptop") {
        const img = s.image ? `, url('${s.image}') center/cover` : "";
        return `<div class="laptop-screen" style="background: linear-gradient(rgba(10,32,61,.25), rgba(10,32,61,.25))${img}, ${p.colors[3]}">
                    <span>${s.text}</span><strong>${s.title}</strong></div>`;
    }
    // bottle
    return `<div class="bottle"></div><div class="package" style="background: linear-gradient(135deg, ${p.colors[1]}, ${p.colors[2]}); color:#fff"><strong>${s.title}</strong></div>`;
}

/* ---------- HOME PAGE: cards built with .map() ---------- */
function renderProjectCards() {
    const grid = document.getElementById("project-grid");
    if (!grid) return;

    const SHOW_FIRST = 3; // the rest appear after "View All Projects"

    grid.innerHTML = PROJECTS.map((p, i) => `
        <article class="project-card glass reveal${i >= SHOW_FIRST ? " is-extra" : ""}" data-tilt>
            <div class="project-image ${MOCKUP_CLASS[p.mockup]}" style="background: ${projectBg(p)}">
                ${cardMockup(p)}
                <span class="tag">${p.category}</span>
            </div>
            <div class="project-info">
                <div><h3>${p.title}</h3><p>${p.tagline}</p></div>
                <a class="go" href="${projectLink(p)}" aria-label="Open ${p.title}">→</a>
            </div>
        </article>`).join("");

    // "View All Projects" shows / hides the extra cards
    const toggle = document.getElementById("view-all");
    if (toggle && PROJECTS.length > SHOW_FIRST) {
        toggle.addEventListener("click", (e) => {
            e.preventDefault();
            const open = grid.classList.toggle("show-all");
            toggle.innerHTML = open ? "Show Less <b>↑</b>" : "View All Projects <b>→</b>";
        });
    } else if (toggle) {
        toggle.hidden = true;
    }
}

/* ---------- DETAIL PAGE (poster.html?id=...) built with .find() + .map() ---------- */

// big 3D mockup for the detail page hero (classes from project.css)
function stageMockup(p) {
    const s = p.screen;
    if (p.mockup === "poster") return posterHtml(p);
    if (p.mockup === "banner") return bannerHtml(p);
    if (p.mockup === "video") return videoHtml(p);
    if (p.mockup === "phone") {
        return `<div class="device-phone">
            <div class="app-top"><div><small>${p.category}</small><b>${s.title}</b></div><span class="app-avatar"></span></div>
            <div class="ring" style="--p:72"><span>${p.year}<small>${s.text}</small></span></div>
            ${barsHtml("")}
        </div>`;
    }
    if (p.mockup === "laptop") {
        const img = s.image ? `, url('${s.image}') center / cover` : "";
        return `<div class="device-laptop"><div class="screen">
            <div class="browser-bar"><i></i><i></i><i></i><span>${p.id}.com</span></div>
            <div class="site-hero" style="background: linear-gradient(90deg, rgba(10,20,45,.75), rgba(10,20,45,.1))${img}, ${p.colors[0]}">
                <div class="site-nav"><b>${p.title}</b></div>
                <h5>${s.title}</h5><p>${p.tagline}</p>
            </div></div><div class="base"></div></div>`;
    }
    return `<div class="nova-scene">
        ${bottleHtml(p, "", p.colors[3], p.colors[1])}
        ${boxHtml(p)}
    </div>`;
}

// small reusable pieces
const barsHtml = (extra) =>
    `<div class="bars ${extra}">${[40, 65, 50, 90, 70, 35, 55].map((h, i) => `<i class="${i === 3 ? "hi" : ""}" style="height:${h}%"></i>`).join("")}</div>`;

const bottleHtml = (p, size, light, dark) =>
    `<div class="nova-bottle ${size}" style="--c1:${light}; --c2:#ffffff; --c3:${dark}">
        <div class="label">${p.screen.title}${size ? "" : `<small>${p.screen.text.toUpperCase()}</small>`}</div><span class="led"></span>
    </div>`;

const boxHtml = (p) =>
    `<div class="nova-box" style="background: linear-gradient(135deg, ${p.colors[1]}, ${p.colors[2]})">${p.screen.title}<small>${p.category.toUpperCase()}</small></div>`;

const tilesHtml = (p) =>
    `<div class="dest-grid">${p.features.map((f, i) =>
        `<div style="background: linear-gradient(135deg, ${p.colors[i % 4]}, ${p.colors[(i + 1) % 4]})">${f.title}</div>`).join("")}</div>`;

// one gallery view — what it draws depends on the project's mockup + the item's kind
function galleryShot(p, g) {
    const top = (small, big) => `<div class="app-top"><div><small>${small}</small><b>${big}</b></div><span class="app-avatar"></span></div>`;
    const browser = (path, body) => `<div class="mini-browser">
        <div class="browser-bar"><i></i><i></i><i></i><span>${p.id}.com/${path}</span></div>
        <div class="mini-body">${body}</div></div>`;

    switch (g.kind) {
        // poster / banner / video views
        case "poster": return posterHtml(p, g);
        case "banner": return bannerHtml(p, g);
        case "video": return videoHtml(p, g);

        // phone views
        case "ring":
            return `<div class="device-phone sm">${top(p.category, p.screen.title)}
                <div class="ring" style="--p:72"><span>72%<small>${p.screen.text}</small></span></div></div>`;
        case "list":
            return `<div class="device-phone sm">${top(p.title, "Choose one")}
                <div class="app-list">${p.features.slice(0, 3).map((f) =>
                    `<div><i>${f.icon}</i><p style="margin:0"><b>${f.title}</b></p></div>`).join("")}</div>
                <div class="app-btn">Start</div></div>`;
        case "bars":
            return `<div class="device-phone sm">${top("This week", "Progress")}${barsHtml("tall")}<div class="app-btn">View</div></div>`;

        // laptop views
        case "grid":
            return browser("explore", `<h5>${p.screen.title}</h5>${tilesHtml(p)}`);
        case "form":
            return browser("deals", `<h5>${p.title}</h5>
                ${p.features.slice(0, 2).map((f) => `<div class="form-row">${f.icon} ${f.title}</div>`).join("")}
                <div class="price-line"><span>${p.category}</span><b>${p.year}</b></div>
                <div class="app-btn">${p.screen.text}</div>`);
        case "phone":
            return `<div class="device-phone sm">${top(p.tagline, p.title)}${tilesHtml(p)}</div>`;

        // bottle views
        case "bottles":
            return `<div class="nova-scene">
                ${bottleHtml(p, "sm", p.colors[1], p.colors[0])}
                ${bottleHtml(p, "sm", p.colors[2], p.colors[0])}
                ${bottleHtml(p, "sm", p.colors[3], p.colors[1])}</div>`;
        case "box":
            return `<div class="nova-scene">${boxHtml(p)}</div>`;
        case "label":
            return `<div class="label-sheet"><h5>${p.screen.title}</h5><p>${p.tagline.toUpperCase()}</p>
                <div class="lines"><i></i><i></i><i style="background:${p.colors[2]}"></i></div></div>`;
    }
    return "";
}

function renderProjectDetail() {
    const root = document.getElementById("project-detail");
    if (!root) return;

    // 1. read ?id= from the URL   2. find that project in the data
    const id = new URLSearchParams(window.location.search).get("id");
    const index = Math.max(0, PROJECTS.findIndex((p) => p.id === id)); // unknown id → first project
    const p = PROJECTS[index];
    const next = PROJECTS[(index + 1) % PROJECTS.length];

    document.title = `${p.title} — Chomroeun Polin`;

    // split the title for the two-colour heading: "Fit" + "Track", "Angkor " + "Brew"
    const words = p.title.split(" ");
    const half = Math.ceil(p.title.length / 2);
    const [first, second] = words.length > 1
        ? [words[0] + " ", words.slice(1).join(" ")]
        : [p.title.slice(0, half), p.title.slice(half)];

    const meta = [
        ["Role", p.role],
        ["Category", p.category],
        ["Year", p.year],
        ["Tools", p.tools.join(" · ")]
    ];

    // gallery background per view, taken from the project's colours
    const shotBg = [[0, 1], [2, 1], [0, 3]];

    root.innerHTML = `
        <section class="p-hero">
            <div class="reveal">
                <span class="p-tag">${p.category}</span>
                <h1>${first}<span>${second}</span></h1>
                <p class="p-lead">${p.description}</p>
                <div class="p-meta">
                    ${meta.map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join("")}
                </div>
                <div class="p-actions">
                    <a class="primary-button" href="#gallery">See the Work <span>→</span></a>
                    <a class="ghost-button" href="#process">Design Process</a>
                </div>
            </div>
            <div class="p-stage reveal" data-tilt data-tilt-max="8" style="background: ${projectBg(p)}">
                <div class="float-chip c1"><b>${p.year}</b>${p.category}</div>
                <div class="float-chip c2"><b>${p.tools.length} tools</b>${p.tools[0]}</div>
                ${stageMockup(p)}
            </div>
        </section>

        <section class="p-section" id="gallery">
            <div class="section-heading reveal"><h2>Gallery</h2><p>Hover a view to bring it forward</p></div>
            <div class="p-gallery">
                ${p.gallery.map((g, i) => `
                    <figure class="shot glass reveal" data-tilt data-tilt-max="6">
                        <div class="shot-view" style="background: ${projectBg(p, ...shotBg[i % 3])}">${galleryShot(p, g)}</div>
                        <figcaption><h4>${g.title}</h4><p>${g.text}</p></figcaption>
                    </figure>`).join("")}
            </div>
        </section>

        <section class="p-section" id="process">
            <div class="section-heading reveal"><h2>Design Process</h2></div>
            <div class="p-process reveal">
                ${p.process.map((s) => `<div class="step"><h4>${s.title}</h4><p>${s.text}</p></div>`).join("")}
            </div>
        </section>

        <section class="p-section">
            <div class="section-heading reveal"><h2>Style Guide</h2></div>
            <div class="p-style">
                <div class="glass reveal" data-tilt data-tilt-max="4">
                    <h3>Colour Palette</h3>
                    <div class="swatches">
                        ${p.colors.map((c) => `<div class="swatch"><span style="background:${c}"></span>${c.toUpperCase()}</div>`).join("")}
                    </div>
                </div>
                <div class="glass reveal" data-tilt data-tilt-max="4">
                    <h3>Tools Used</h3>
                    <div class="type-sample">${p.tools.map((t) => t.split(" ").map((w) => w[0]).join("")).join(" · ")}</div>
                    <p>${p.tools.join(", ")}</p>
                </div>
            </div>
        </section>

        <a class="p-next glass reveal" href="${projectLink(next)}" data-tilt data-tilt-max="4">
            <div><small>Next Project</small><strong>${next.title}</strong></div>
            <span class="go">→</span>
        </a>`;
}

// run now (this file loads before main.js, so tilt / reveal / mouse effects
// in main.js attach to the cards created here)
renderProjectCards();
renderProjectDetail();
initVideoPlayers();
