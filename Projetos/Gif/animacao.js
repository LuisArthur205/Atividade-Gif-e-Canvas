
const canvas = document.getElementById('spriteCanvas');
const ctx = canvas.getContext('2d');

const totalFrames = 9;
const frames = [];
let framesCarregados = 0;
let frameAtual = 0;
const velocidadeFPS = 10; 

const CENTER_X = canvas.width / 2;
const CENTER_Y = canvas.height / 2;
const TAMANHO_SPRITE = 300;


function carregarFrames() {

    for (let i = 1; i <= totalFrames; i++) {

        const img = new Image();

        img.onload = () => {
            
            framesCarregados++;
            if (framesCarregados === totalFrames) {
                iniciarAnimacao();
            }
        };

        img.src = `sprites/${i}.svg`; 
        frames.push(img);
    }
}

function renderizar() {
   
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    
    const frame = frames[frameAtual];
    if (frame) {
        
        const dx = CENTER_X - TAMANHO_SPRITE / 2;
        const dy = CENTER_Y - TAMANHO_SPRITE / 2;

        ctx.drawImage(frame, dx, dy, TAMANHO_SPRITE, TAMANHO_SPRITE);
    }
    
    frameAtual = (frameAtual + 1) % totalFrames;
}

let ultimoTimestamp = 0;
const intervalo = 1000 / velocidadeFPS; 

function loopAnimacao(timestamp) {
    if (timestamp - ultimoTimestamp > intervalo) {
        renderizar();
        ultimoTimestamp = timestamp;
    }
    requestAnimationFrame(loopAnimacao); 
}


function iniciarAnimacao() {
    requestAnimationFrame(loopAnimacao);
}

carregarFrames();