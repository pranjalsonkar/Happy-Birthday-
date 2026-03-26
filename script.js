// --- 1. GLOBAL 3D BACKGROUND (FROM CODE 1) ---
let scene, camera, renderer, cake;

function init3DBackground() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-3d').appendChild(renderer.domElement);

    const particles = 6000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particles * 3);
    const colors = new Float32Array(particles * 3);

    for (let i = 0; i < particles; i++) {
        const angle = (i / particles) * Math.PI * 2 * 25; 
        const radius = 3 + Math.random() * 0.5;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = (i / particles) * 6 - 3;
        positions[i * 3 + 2] = Math.sin(angle) * radius;

        colors[i * 3] = Math.random();
        colors[i * 3 + 1] = 0.5 + Math.random() * 0.5;
        colors[i * 3 + 2] = 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size: 0.03, vertexColors: true });
    cake = new THREE.Points(geometry, material);
    scene.add(cake);
    camera.position.z = 8;
}

// --- 2. TERMINAL LOADER ---
const type = (el, text, speed = 50) => {
    let i = 0;
    const timer = setInterval(() => {
        el.textContent += text[i];
        if (++i === text.length) {
            clearInterval(timer);
            gsap.to("#progress", { width: "100%", duration: 2, ease: "power2.inOut", onComplete: revealMainStage });
        }
    }, speed);
};

// --- 3. REVEAL & CONFETTI ---
function revealMainStage() {
    gsap.to("#loader", { duration: 1, opacity: 0, onComplete: () => {
        document.getElementById("loader").style.display = "none";
        const main = document.getElementById("main-stage");
        main.style.visibility = "visible";
        gsap.to(main, { opacity: 1, duration: 1 });
        startConfetti();
    }});
}

function startConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = [];
    const colors = ["#00f2fe", "#4facfe", "#ffffff", "#f093fb"];

    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 8 + 4;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.velocity = { x: (Math.random() - 0.5) * 3, y: Math.random() * 3 + 2 };
        }
        update() {
            this.y += this.velocity.y;
            this.x += this.velocity.x;
            if (this.y > canvas.height) this.y = -20;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
    }
    for (let i = 0; i < 100; i++) particles.push(new Confetti());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cake.rotation.y += 0.002;
        renderer.render(scene, camera);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- START ---
init3DBackground();
document.getElementById("typewriter").textContent = "";
type(document.getElementById("typewriter"), "> Loading_Universe_2026...");

document.getElementById("card").onclick = function() {
    this.classList.toggle("flipped");
};

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
