const ornamentsContainer = document.getElementById('ornaments');
const tree = document.getElementById('tree');
const toggleLightsBtn = document.getElementById('toggleLights');
const changeModeBtn = document.getElementById('changeMode');
const toggleSnowBtn = document.getElementById('toggleSnow');

const lightColors = ['#ff3b30', '#ffd700', '#34c759', '#00e5ff', '#ff9500', '#ff2d55'];
const ballColors = ['#e11d48', '#fbbf24', '#c084fc', '#38bdf8'];

let lightsOn = true;
let snowActive = true;
let modeIndex = 0;
const modes = ['Pisca-Pisca', 'Rápido', 'Acesso Fixo'];
const lightElements = [];

// 1. Gerar luzes e bolas respeitando o formato triangular da árvore
function createOrnaments() {
    const totalLights = 45;
    const totalBalls = 16;

    // Luzes
    for (let i = 0; i < totalLights; i++) {
        const light = document.createElement('div');
        light.classList.add('light');

        // Posição Y entre o topo (40px) e a base (325px)
        const y = 40 + Math.random() * 285;
        // Largura máxima da árvore naquela altura Y
        const maxWidth = (y - 20) * 0.82;
        const x = 150 + (Math.random() - 0.5) * maxWidth;

        const color = lightColors[i % lightColors.length];
        light.style.top = `${y}px`;
        light.style.left = `${x}px`;
        light.style.backgroundColor = color;
        light.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
        light.style.animation = `twinkle ${1 + Math.random() * 1.5}s infinite ${Math.random() * 2}s`;

        ornamentsContainer.appendChild(light);
        lightElements.push(light);
    }

    // Bolas de Natal
    for (let i = 0; i < totalBalls; i++) {
        const ball = document.createElement('div');
        ball.classList.add('ball');

        const y = 65 + Math.random() * 255;
        const maxWidth = (y - 25) * 0.78;
        const x = 150 + (Math.random() - 0.5) * maxWidth;

        ball.style.top = `${y}px`;
        ball.style.left = `${x}px`;
        ball.style.backgroundColor = ballColors[i % ballColors.length];

        ornamentsContainer.appendChild(ball);
    }
}

createOrnaments();

// 2. Controles das luzes
toggleLightsBtn.addEventListener('click', () => {
    lightsOn = !lightsOn;
    lightElements.forEach(light => {
        light.classList.toggle('off', !lightsOn);
    });
    toggleLightsBtn.textContent = lightsOn ? '💡 Desligar Luzes' : '💡 Ligar Luzes';
});

changeModeBtn.addEventListener('click', () => {
    modeIndex = (modeIndex + 1) % modes.length;
    const currentMode = modes[modeIndex];
    changeModeBtn.textContent = `⚡ Modo: ${currentMode}`;

    lightElements.forEach(light => {
        if (currentMode === 'Pisca-Pisca') {
            light.style.animation = `twinkle ${1 + Math.random() * 1.5}s infinite ${Math.random() * 2}s`;
        } else if (currentMode === 'Rápido') {
            light.style.animation = `twinkle ${0.25 + Math.random() * 0.3}s infinite ${Math.random()}s`;
        } else {
            light.style.animation = 'none';
            light.style.opacity = '1';
        }
    });
});

// 3. Sistema de Neve e Partículas Mágicas (Canvas)
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 120 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 3 + 1,
    speed: Math.random() * 1.5 + 0.5,
    wind: Math.random() * 0.8 - 0.4
}));

let sparkles = [];

// Efeito ao clicar na árvore
tree.addEventListener('click', (e) => {
    for (let i = 0; i < 25; i++) {
        sparkles.push({
            x: e.clientX,
            y: e.clientY,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6 - 2,
            life: 1,
            color: lightColors[Math.floor(Math.random() * lightColors.length)],
            size: Math.random() * 4 + 2
        });
    }
});

toggleSnowBtn.addEventListener('click', () => {
    snowActive = !snowActive;
    toggleSnowBtn.textContent = snowActive ? '❄️ Parar Neve' : '❄️ Ativar Neve';
});

function animate() {
    ctx.clearRect(0, 0, width, height);

    // Desenhar neve
    if (snowActive) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        snowflakes.forEach(flake => {
            ctx.moveTo(flake.x, flake.y);
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

            flake.y += flake.speed;
            flake.x += flake.wind;

            if (flake.y > height) {
                flake.y = -5;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;
        });
        ctx.fill();
    }

    // Desenhar partículas mágicas do clique
    sparkles.forEach((s, index) => {
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.1; // gravidade leve
        s.life -= 0.025;

        if (s.life <= 0) sparkles.splice(index, 1);
    });
    ctx.globalAlpha = 1;

    requestAnimationFrame(animate);
}

animate();