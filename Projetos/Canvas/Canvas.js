document.addEventListener('DOMContentLoaded', () => {
    
    const canvas = document.getElementById('canvas1');
        
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#8B4513';
    ctx.fillRect(90, 80, 20, 70); 

    ctx.fillStyle = '#228B22';
    ctx.beginPath();
    ctx.arc(100, 80, 40, 0, Math.PI * 2); 
    ctx.fill();

    ctx.fillStyle = '#FF69B4';

    for (let i = 0; i < 5; i++) {
        const xPos = 60 + (i * 20); // 60, 80, 100, 120, 140
        const yPos = 130;
        
        ctx.beginPath();
        ctx.arc(xPos, yPos, 5, 0, Math.PI * 2);
        ctx.fill();
    }
});