/* =========================================================
   Chomroeun Polin — 3D Portfolio scripts
   1. Three.js 3D background (neon grid, floating shapes, stars)
   2. 3D tilt cards
   3. Scroll reveal
   4. Active nav link
   ========================================================= */

(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;

    /* ---------------- 1. Three.js background ---------------- */
    function initBackground() {
        var canvas = document.getElementById("bg3d");
        if (!canvas || typeof THREE === "undefined") return; // CSS fallback stays

        var renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
        } catch (e) {
            return; // WebGL not available
        }
        document.body.classList.add("has-3d");

        var COLORS = {
            bg: 0x06061a,
            violet: 0x7b6cff,
            violetSoft: 0xa99dff,
            orange: 0xff8a4c
        };

        // phones: lower resolution keeps the 3D scene smooth and saves battery
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 760 ? 1.5 : 2));
        renderer.setClearColor(COLORS.bg, 1);

        var scene = new THREE.Scene();
        scene.fog = new THREE.Fog(COLORS.bg, 18, 70);

        var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
        camera.position.set(0, 2, 14);

        /* lights */
        scene.add(new THREE.AmbientLight(0x404070, 0.9));
        var violetLight = new THREE.PointLight(COLORS.violet, 2.2, 60);
        violetLight.position.set(-10, 8, 8);
        scene.add(violetLight);
        var orangeLight = new THREE.PointLight(COLORS.orange, 2, 60);
        orangeLight.position.set(12, -4, 6);
        scene.add(orangeLight);

        /* neon grid floor + ceiling (matches the original bg1 grid look) */
        var CELL = 2;
        function makeGrid(color1, color2, y) {
            var grid = new THREE.GridHelper(160, 80, color1, color2);
            grid.position.y = y;
            grid.material.transparent = true;
            grid.material.opacity = 0.55;
            scene.add(grid);
            return grid;
        }
        var floor = makeGrid(COLORS.violetSoft, COLORS.violet, -6);
        var ceiling = makeGrid(COLORS.violet, 0x2a2670, 16);
        ceiling.material.opacity = 0.18;

        /* glowing "sun" on the horizon */
        var sunTex = (function () {
            var c = document.createElement("canvas");
            c.width = c.height = 256;
            var g = c.getContext("2d");
            var grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
            grad.addColorStop(0, "rgba(255,170,120,1)");
            grad.addColorStop(0.25, "rgba(255,138,76,0.8)");
            grad.addColorStop(0.55, "rgba(123,108,255,0.35)");
            grad.addColorStop(1, "rgba(123,108,255,0)");
            g.fillStyle = grad;
            g.fillRect(0, 0, 256, 256);
            return new THREE.CanvasTexture(c);
        })();
        var sun = new THREE.Sprite(new THREE.SpriteMaterial({
            map: sunTex, transparent: true, depthWrite: false, fog: false,
            blending: THREE.AdditiveBlending
        }));
        sun.scale.set(42, 42, 1);
        sun.material.opacity = 0.5; // softer glow behind the Earth
        sun.position.set(0, 1, -62); // now sits behind the Earth as a rim glow
        scene.add(sun);

        /* ---------- spinning Earth on the horizon ---------- */
        var EARTH_R = 11;
        var EARTH_Y = 4;
        var earth = new THREE.Group();
        earth.position.set(0, EARTH_Y, -48);
        earth.rotation.z = THREE.MathUtils.degToRad(23.4); // real axial tilt
        scene.add(earth);

        var TEX = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/";
        var loader = new THREE.TextureLoader();
        loader.setCrossOrigin("anonymous");

        // starts as a plain blue planet; real textures swap in when loaded
        var earthMat = new THREE.MeshPhongMaterial({
            color: 0x2a5bd7, specular: 0x1c1c2c, shininess: 10,
            emissive: 0x05051a, fog: false
        });
        var earthMesh = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 64, 64), earthMat);
        earth.add(earthMesh);

        var cloudMat = new THREE.MeshLambertMaterial({
            transparent: true, opacity: 0, depthWrite: false, fog: false
        });
        var clouds = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R * 1.012, 64, 64), cloudMat);
        earth.add(clouds);

        function loadTex(file, apply) {
            loader.load(TEX + file, function (tex) {
                apply(tex);
            }, undefined, function () { /* offline: keep the plain planet */ });
        }
        loadTex("earth_atmos_2048.jpg", function (t) { earthMat.map = t; earthMat.color.set(0x9a9ab0); earthMat.needsUpdate = true; }); // < 0xffffff = dimmer surface
        loadTex("earth_specular_2048.jpg", function (t) { earthMat.specularMap = t; earthMat.needsUpdate = true; });
        loadTex("earth_normal_2048.jpg", function (t) { earthMat.normalMap = t; earthMat.normalScale.set(0.8, 0.8); earthMat.needsUpdate = true; });
        loadTex("earth_clouds_1024.png", function (t) { cloudMat.map = t; cloudMat.opacity = 0.45; cloudMat.needsUpdate = true; });

        // glowing violet atmosphere (fresnel rim)
        var atmosphere = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_R * 1.16, 64, 64),
            new THREE.ShaderMaterial({
                uniforms: { glowColor: { value: new THREE.Color(0x5546c0) } },
                vertexShader:
                    "varying vec3 vNormal;" +
                    "void main(){ vNormal = normalize(normalMatrix * normal);" +
                    "gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
                fragmentShader:
                    "uniform vec3 glowColor; varying vec3 vNormal;" +
                    "void main(){ float i = pow(0.72 - dot(vNormal, vec3(0.0,0.0,1.0)), 3.0);" +
                    "gl_FragColor = vec4(glowColor, 1.0) * i * 0.6; }",
                side: THREE.BackSide,
                blending: THREE.AdditiveBlending,
                transparent: true,
                depthWrite: false
            })
        );
        earth.add(atmosphere);

        // sunlight for the Earth (from the upper left, so you see day + night edge)
        var sunLight = new THREE.DirectionalLight(0xfff1e0, 0.7);
        sunLight.position.set(-30, 14, 22);
        scene.add(sunLight);

        /* floating 3D shapes */
        var shapes = [];
        var shapeDefs = [
            // kept toward the edges + deep in the scene so they never fight the text
            { geo: new THREE.IcosahedronGeometry(2.2, 0), color: COLORS.violet, pos: [17, 8, -22] },
            { geo: new THREE.TorusKnotGeometry(1.4, 0.42, 120, 16), color: COLORS.orange, pos: [-19, 9, -26] },
            { geo: new THREE.OctahedronGeometry(1.8, 0), color: COLORS.violetSoft, pos: [-22, -2, -30] },
            { geo: new THREE.TorusGeometry(2, 0.5, 20, 80), color: COLORS.violet, pos: [23, -1, -32] },
            { geo: new THREE.DodecahedronGeometry(1.5, 0), color: COLORS.orange, pos: [6, 13, -38] },
            { geo: new THREE.IcosahedronGeometry(1.2, 1), color: COLORS.violetSoft, pos: [-8, 14, -40] },
            { geo: new THREE.TetrahedronGeometry(1.6, 0), color: COLORS.orange, pos: [12, -3, -44] }
        ];

        shapeDefs.forEach(function (d, i) {
            var group = new THREE.Group();
            var solid = new THREE.Mesh(d.geo, new THREE.MeshStandardMaterial({
                color: d.color, metalness: 0.4, roughness: 0.25, flatShading: true,
                emissive: d.color, emissiveIntensity: 0.18, transparent: true, opacity: 0.85
            }));
            var wire = new THREE.LineSegments(
                new THREE.EdgesGeometry(d.geo),
                new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
            );
            wire.scale.setScalar(1.08);
            group.add(solid);
            group.add(wire);
            group.position.set(d.pos[0], d.pos[1], d.pos[2]);
            group.userData = {
                baseX: d.pos[0],
                baseY: d.pos[1],
                depth: 1 + (-d.pos[2] / 20), // nearer shapes drift more with the mouse
                speed: 0.25 + Math.random() * 0.35,
                phase: i * 1.3,
                spinX: (Math.random() - 0.5) * 0.6,
                spinY: (Math.random() - 0.5) * 0.8
            };
            scene.add(group);
            shapes.push(group);
        });

        /* star particles */
        var STAR_COUNT = window.innerWidth < 760 ? 900 : 2000;
        var starPos = new Float32Array(STAR_COUNT * 3);
        var starCol = new Float32Array(STAR_COUNT * 3);
        var cViolet = new THREE.Color(COLORS.violetSoft);
        var cOrange = new THREE.Color(COLORS.orange);
        var cWhite = new THREE.Color(0xffffff);
        for (var s = 0; s < STAR_COUNT; s++) {
            starPos[s * 3] = (Math.random() - 0.5) * 120;
            starPos[s * 3 + 1] = (Math.random() - 0.3) * 60;
            starPos[s * 3 + 2] = -Math.random() * 90 + 10;
            var r = Math.random();
            var c = r < 0.15 ? cOrange : r < 0.55 ? cViolet : cWhite;
            starCol[s * 3] = c.r; starCol[s * 3 + 1] = c.g; starCol[s * 3 + 2] = c.b;
        }
        var starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
        var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
            size: 0.14, vertexColors: true, transparent: true, opacity: 0.9,
            depthWrite: false, blending: THREE.AdditiveBlending
        }));
        scene.add(stars);

        /* a light that follows the mouse through the scene */
        var mouseLight = new THREE.PointLight(0xffc2a0, 2.6, 45);
        mouseLight.position.set(0, 2, 4);
        scene.add(mouseLight);

        /* interaction: mouse parallax + scroll */
        var mouse = { x: 0, y: 0 };
        var smooth = { x: 0, y: 0 };
        var scroll = 0;
        window.addEventListener("pointermove", function (e) {
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
        }, { passive: true });
        window.addEventListener("scroll", function () {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            scroll = max > 0 ? window.scrollY / max : 0;
        }, { passive: true });

        function resize() {
            var w = window.innerWidth, h = window.innerHeight;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }
        window.addEventListener("resize", resize);
        resize();

        var clock = new THREE.Clock();
        var lookTarget = new THREE.Vector3(0, 0, -10);

        function render() {
            var earthT = clock.getElapsedTime();     // Earth always auto-spins
            var t = reduceMotion ? 0 : earthT;       // everything else freezes if the OS asks for less motion

            // grids glide toward the viewer (endless runway effect)
            var travel = (t * 2.2) % CELL;
            floor.position.z = travel;
            ceiling.position.z = travel;

            // eased mouse position so everything glides instead of snapping
            smooth.x += (mouse.x - smooth.x) * 0.05;
            smooth.y += (mouse.y - smooth.y) * 0.05;

            shapes.forEach(function (g) {
                var u = g.userData;
                // drift against the mouse (parallax) and lean toward it
                g.position.x = u.baseX - smooth.x * u.depth * 1.6;
                g.position.y = u.baseY + Math.sin(t * u.speed + u.phase) * 0.8 + smooth.y * u.depth * 1.1;
                g.rotation.x = t * u.spinX + scroll * 4 + smooth.y * 1.2;
                g.rotation.y = t * u.spinY + scroll * 6 + smooth.x * 1.2;
            });

            stars.rotation.y = t * 0.01 + smooth.x * 0.08;
            stars.rotation.x = smooth.y * 0.05;

            mouseLight.position.set(smooth.x * 24, -smooth.y * 14 + 2, 2);
            // Earth spins on its axis (faster while you scroll) and drifts with the mouse
            // auto spin: 0.25 rad/s ≈ one full turn every 25 seconds
            earthMesh.rotation.y = earthT * 0.25 + scroll * 3 + smooth.x * 0.4;
            clouds.rotation.y = earthT * 0.3 + scroll * 3.3 + smooth.x * 0.4;
            earth.position.x = smooth.x * -3;
            earth.position.y = EARTH_Y + smooth.y * 1.5;
            sun.position.x = earth.position.x;
            sun.position.y = earth.position.y;

            // camera: follows mouse softly, sinks + tilts as you scroll
            var targetX = mouse.x * 2.2;
            var targetY = 2 - mouse.y * 1.4 - scroll * 5;
            camera.position.x += (targetX - camera.position.x) * 0.04;
            camera.position.y += (targetY - camera.position.y) * 0.04;
            camera.position.z = 14 - scroll * 6;
            lookTarget.y = -scroll * 4;
            camera.lookAt(lookTarget);

            violetLight.position.x = -10 + Math.sin(t * 0.5) * 4;
            orangeLight.position.y = -4 + Math.cos(t * 0.4) * 4;

            renderer.render(scene, camera);
        }

        // always animate so the Earth keeps spinning on its own
        renderer.setAnimationLoop(render);

        // on/off switch used by the settings panel
        return {
            set: function (on) {
                renderer.setAnimationLoop(on ? render : null); // stop drawing when off (saves battery)
                canvas.style.display = on ? "" : "none";
                document.body.classList.toggle("has-3d", on);  // off → CSS grid image fallback shows
            }
        };
    }

    /* ---------------- 2. 3D tilt ---------------- */
    function initTilt() {
        if (!finePointer || reduceMotion) return;
        document.querySelectorAll("[data-tilt]").forEach(function (el) {
            var max = parseFloat(el.getAttribute("data-tilt-max")) || 12;
            el.addEventListener("pointermove", function (e) {
                var rect = el.getBoundingClientRect();
                var px = (e.clientX - rect.left) / rect.width;
                var py = (e.clientY - rect.top) / rect.height;
                el.classList.add("is-tilting");
                el.style.setProperty("--ry", ((px - 0.5) * 2 * max).toFixed(2) + "deg");
                el.style.setProperty("--rx", ((0.5 - py) * 2 * max).toFixed(2) + "deg");
                el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
                el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
            });
            el.addEventListener("pointerleave", function () {
                el.classList.remove("is-tilting");
                el.style.setProperty("--rx", "0deg");
                el.style.setProperty("--ry", "0deg");
            });
        });
    }

    /* ---------------- 2b. Mouse-follow effects ----------------
       custom cursor (dot + lagging ring), sparkle trail, glow spotlight,
       magnetic buttons, and hero parallax (via --px / --py) */
    function initMouseFollow() {
        if (!finePointer || reduceMotion) return;

        var root = document.documentElement;
        root.classList.add("has-cursor");
        var enabled = true;

        function make(tag, cls) {
            var el = document.createElement(tag);
            el.className = cls;
            el.setAttribute("aria-hidden", "true");
            document.body.appendChild(el);
            return el;
        }
        var glow = make("div", "cursor-glow");
        var trail = make("canvas", "cursor-trail");
        var ring = make("div", "cursor-ring");
        var dot = make("div", "cursor-dot");
        var ctx = trail.getContext("2d");

        var pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        var ringPos = { x: pos.x, y: pos.y };
        var glowPos = { x: pos.x, y: pos.y };
        var last = { x: pos.x, y: pos.y };
        var par = { x: 0, y: 0, tx: 0, ty: 0 };
        var particles = [];
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        // sparkle trail colours: red shades + a few pink-white sparks
        var colors = ["255,40,60", "255,90,90", "200,16,46", "255,190,190"];

        function sizeTrail() {
            trail.width = window.innerWidth * dpr;
            trail.height = window.innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        sizeTrail();
        window.addEventListener("resize", sizeTrail);

        window.addEventListener("pointermove", function (e) {
            if (!enabled) return;
            pos.x = e.clientX;
            pos.y = e.clientY;
            par.tx = (e.clientX / window.innerWidth) * 2 - 1;
            par.ty = (e.clientY / window.innerHeight) * 2 - 1;
            root.classList.remove("cursor-hidden");

            // sparkles along the path, more when moving fast
            var dx = pos.x - last.x, dy = pos.y - last.y;
            var n = Math.min(5, Math.floor(Math.sqrt(dx * dx + dy * dy) / 7));
            for (var i = 0; i < n && particles.length < 240; i++) {
                var k = i / n;
                particles.push({
                    x: last.x + dx * k, y: last.y + dy * k,
                    vx: (Math.random() - 0.5) * 1.2 - dx * 0.02,
                    vy: (Math.random() - 0.5) * 1.2 - dy * 0.02,
                    r: 1.5 + Math.random() * 3,
                    life: 1,
                    c: colors[(Math.random() * colors.length) | 0]
                });
            }
            last.x = pos.x;
            last.y = pos.y;
        }, { passive: true });

        document.addEventListener("pointerleave", function () { root.classList.add("cursor-hidden"); });
        window.addEventListener("pointerdown", function () { root.classList.add("cursor-down"); });
        window.addEventListener("pointerup", function () { root.classList.remove("cursor-down"); });

        // ring grows over anything clickable / cards
        var hoverSel = "a, button, [data-tilt], .skill-list div";
        document.addEventListener("pointerover", function (e) {
            if (e.target.closest(hoverSel)) root.classList.add("cursor-hover");
        });
        document.addEventListener("pointerout", function (e) {
            if (e.target.closest(hoverSel) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(hoverSel))) {
                root.classList.remove("cursor-hover");
            }
        });

        // magnetic buttons: pulled toward the cursor while it's nearby
        var magnets = Array.prototype.map.call(
            document.querySelectorAll(".talk-button, .primary-button, .small-button, .cta a, .go, .brand-mark"),
            function (el) { return { el: el, x: 0, y: 0, tx: 0, ty: 0 }; }
        );
        magnets.forEach(function (m) {
            var strength = m.el.classList.contains("go") ? 0.45 : 0.3;
            m.el.addEventListener("pointermove", function (e) {
                if (!enabled) return;
                var r = m.el.getBoundingClientRect();
                m.tx = (e.clientX - (r.left + r.width / 2)) * strength;
                m.ty = (e.clientY - (r.top + r.height / 2)) * strength;
            });
            m.el.addEventListener("pointerleave", function () { m.tx = 0; m.ty = 0; });
        });

        function loop() {
            // cursor pieces, each with a different lag
            ringPos.x += (pos.x - ringPos.x) * 0.18;
            ringPos.y += (pos.y - ringPos.y) * 0.18;
            glowPos.x += (pos.x - glowPos.x) * 0.08;
            glowPos.y += (pos.y - glowPos.y) * 0.08;
            dot.style.transform = "translate3d(" + pos.x + "px," + pos.y + "px,0)";
            ring.style.transform = "translate3d(" + ringPos.x + "px," + ringPos.y + "px,0)";
            glow.style.transform = "translate3d(" + glowPos.x + "px," + glowPos.y + "px,0)";

            // hero parallax variables
            par.x += (par.tx - par.x) * 0.06;
            par.y += (par.ty - par.y) * 0.06;
            root.style.setProperty("--px", par.x.toFixed(4));
            root.style.setProperty("--py", par.y.toFixed(4));

            magnets.forEach(function (m) {
                m.x += (m.tx - m.x) * 0.2;
                m.y += (m.ty - m.y) * 0.2;
                m.el.style.translate = m.x.toFixed(2) + "px " + m.y.toFixed(2) + "px";
            });

            // sparkle trail
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.globalCompositeOperation = "lighter";
            for (var i = particles.length - 1; i >= 0; i--) {
                var p = particles[i];
                p.life -= 0.025;
                if (p.life <= 0) { particles.splice(i, 1); continue; }
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.03;
                p.vx *= 0.97;
                var rad = p.r * p.life;
                var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * 3);
                g.addColorStop(0, "rgba(" + p.c + "," + (p.life * 0.9).toFixed(3) + ")");
                g.addColorStop(1, "rgba(" + p.c + ",0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(p.x, p.y, rad * 3, 0, Math.PI * 2);
                ctx.fill();
            }

            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);

        // on/off switch used by the settings panel
        return {
            set: function (on) {
                enabled = on;
                root.classList.toggle("has-cursor", on);     // off → normal system cursor
                root.classList.toggle("fx-mouse-off", on === false);
                if (!on) {
                    particles.length = 0;                    // clear the trail
                    par.tx = par.ty = 0;                     // hero eases back to centre
                    magnets.forEach(function (m) { m.tx = m.ty = 0; });
                }
            }
        };
    }

    /* ---------------- 5b. Tool badges orbit around the photo ----------------
       Ps / Ai / Ae / Pr travel on a tilted ellipse (matching the rings).
       Front half: bigger, brighter, in front of the photo.
       Back half: smaller, dimmer, behind the photo. */
    function initToolOrbit() {
        var art = document.querySelector(".hero-art");
        var tools = art ? art.querySelectorAll(".tool") : [];
        if (!tools.length) return;

        var root = document.documentElement;
        var SPEED = 0.45;                        // radians per second (≈ 14 s per lap)
        var TILT = -12 * Math.PI / 180;          // tilt of the ellipse, like the rings
        var angle = 0, speedNow = 1, speedTarget = 1;
        var rx = 0, ry = 0;

        function measure() {
            var w = art.clientWidth, h = art.clientHeight, size = tools[0].offsetWidth;
            rx = Math.min(w * 0.44, w / 2 - size / 2 - 4); // keep badges inside on phones
            ry = h * 0.17;
        }

        function place() {
            for (var i = 0; i < tools.length; i++) {
                var a = angle + i * (Math.PI * 2 / tools.length);
                var x = Math.cos(a) * rx;
                var y = Math.sin(a) * ry;
                var depth = Math.sin(a);         // +1 = front (lower), -1 = back (upper)
                var front = (depth + 1) / 2;     // 0 … 1
                var s = tools[i].style;
                s.setProperty("--ox", (x * Math.cos(TILT) - y * Math.sin(TILT)).toFixed(1) + "px");
                s.setProperty("--oy", (x * Math.sin(TILT) + y * Math.cos(TILT)).toFixed(1) + "px");
                s.setProperty("--oz", (60 + depth * 90).toFixed(1) + "px"); // photo sits at 60px
                s.setProperty("--os", (0.72 + front * 0.33).toFixed(3));
                s.setProperty("--oo", (0.45 + front * 0.55).toFixed(3));
            }
        }

        // slow down while hovering a badge so its name is easy to read
        tools.forEach(function (t) {
            t.addEventListener("pointerenter", function () { speedTarget = 0.12; });
            t.addEventListener("pointerleave", function () { speedTarget = 1; });
        });

        measure();
        place();
        window.addEventListener("resize", function () { measure(); place(); });
        if (reduceMotion) return; // static, evenly spaced around the photo

        var last = performance.now();
        function frame(now) {
            var dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            speedNow += (speedTarget - speedNow) * 0.08;
            if (!root.classList.contains("fx-anim-off")) angle += SPEED * speedNow * dt; // "Animations" switch pauses it
            place();
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    /* ---------------- 6. Settings panel (on/off switches) ----------------
       Floating ⚙ button, bottom-right, on every page. Choices are remembered
       in this browser only (localStorage), and the page works fine without it. */
    function initFxPanel(bgCtl, mouseCtl) {
        var KEY = "polin-fx";
        var state = { bg: true, mouse: true, anim: true };
        try {
            var saved = JSON.parse(localStorage.getItem(KEY) || "{}");
            Object.keys(state).forEach(function (k) { if (typeof saved[k] === "boolean") state[k] = saved[k]; });
        } catch (e) { /* storage blocked → defaults */ }

        var items = [
            { key: "bg", label: "3D Background", hint: "Earth, grid & shapes", ctl: bgCtl },
            { key: "mouse", label: "Mouse Effects", hint: "Cursor, trail & glow", ctl: mouseCtl },
            { key: "anim", label: "Animations", hint: "Rings & floating", ctl: {
                set: function (on) { document.documentElement.classList.toggle("fx-anim-off", !on); }
            } }
        ].filter(function (it) { return it.ctl; }); // hide switches for effects this device doesn't run

        function apply(it) { it.ctl.set(state[it.key]); }
        function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
        items.forEach(apply);

        var wrap = document.createElement("div");
        wrap.className = "fx-wrap";
        wrap.innerHTML =
            '<div class="fx-panel" id="fx-panel" role="group" aria-label="Effect settings">' +
            '<p class="fx-title">Effects</p>' +
            items.map(function (it) {
                return '<label class="fx-row"><span><b>' + it.label + '</b><small>' + it.hint + '</small></span>' +
                    '<input type="checkbox" data-key="' + it.key + '"' + (state[it.key] ? " checked" : "") + '>' +
                    '<i class="fx-switch" aria-hidden="true"></i></label>';
            }).join("") +
            '</div>' +
            '<button class="fx-button" type="button" aria-expanded="false" aria-controls="fx-panel" aria-label="Effect settings">⚙</button>';
        document.body.appendChild(wrap);

        var btn = wrap.querySelector(".fx-button");
        function setOpen(open) {
            wrap.classList.toggle("open", open);
            btn.setAttribute("aria-expanded", open ? "true" : "false");
        }
        btn.addEventListener("click", function () { setOpen(!wrap.classList.contains("open")); });
        document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) setOpen(false); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

        wrap.querySelectorAll("input[data-key]").forEach(function (input) {
            input.addEventListener("change", function () {
                var key = input.getAttribute("data-key");
                state[key] = input.checked;
                items.forEach(function (it) { if (it.key === key) apply(it); });
                save();
            });
        });
    }

    /* ---------------- 3. Scroll reveal ---------------- */
    function initReveal() {
        var items = document.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window)) {
            items.forEach(function (el) { el.classList.add("is-visible"); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el, i) {
            el.style.setProperty("--d", (i % 3) * 0.1 + "s");
            io.observe(el);
        });
    }

    /* ---------------- 4. Active nav link ---------------- */
    function initActiveNav() {
        var links = document.querySelectorAll(".nav-links a");
        if (!("IntersectionObserver" in window)) return;
        var map = {};
        links.forEach(function (a) {
            var href = a.getAttribute("href");
            if (href.charAt(0) === "#") map[href.slice(1)] = a; // only in-page links
        });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && map[entry.target.id]) {
                    links.forEach(function (a) { a.classList.remove("active"); });
                    map[entry.target.id].classList.add("active");
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        Object.keys(map).forEach(function (id) {
            var sec = document.getElementById(id);
            if (sec) io.observe(sec);
        });
    }

    /* ---------------- 5. Whole project card is clickable ---------------- */
    function initCardLinks() {
        document.querySelectorAll(".project-card").forEach(function (card) {
            var link = card.querySelector("a.go");
            if (!link) return;
            card.addEventListener("click", function (e) {
                if (e.target.closest("a")) return; // the arrow link handles itself
                window.location.href = link.href;
            });
        });
    }

    var bgCtl = initBackground();
    initCardLinks();
    initTilt();
    var mouseCtl = initMouseFollow();
    initReveal();
    initActiveNav();
    initToolOrbit();
    initFxPanel(bgCtl, mouseCtl);
})();
