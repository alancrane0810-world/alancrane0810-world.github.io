document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'snow-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1'; 
    
    // ВОТ ГЛАВНОЕ ИЗМЕНЕНИЕ: Привязываем маску к низу ДОКУМЕНТА, а не экрана.
    // Теперь снег будет идти по всей длине страницы, а исчезать ровно над сугробом.
    canvas.style.maskImage = 'linear-gradient(to bottom, black calc(100% - 150px), transparent 100%)';
    canvas.style.webkitMaskImage = 'linear-gradient(to bottom, black calc(100% - 150px), transparent 100%)';
    
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();

    const snowflakeImg = new Image();
    snowflakeImg.src = 'images/snowflake.png'; 
    
    let imageLoaded = false;
    snowflakeImg.onload = () => { imageLoaded = true; };

    const snowflakes = [];
    const maxSnowflakes = 100;

    for (let i = 0; i < maxSnowflakes; i++) {
        const depth = Math.random() * 0.8 + 0.2; 
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: depth * 20 + 10, 
            speedY: depth * 1.5 + 0.5, 
            speedX: Math.random() * 0.6 - 0.3, 
            rotation: Math.random() * Math.PI * 2, 
            rotSpeed: (Math.random() - 0.5) * 0.02, 
            opacity: depth * 0.7 + 0.3, 
            swing: Math.random() * Math.PI * 2 
        });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        if (!imageLoaded) {
            requestAnimationFrame(draw);
            return;
        }

        snowflakes.forEach(flake => {
            ctx.save();
            ctx.translate(flake.x, flake.y);
            ctx.rotate(flake.rotation);
            ctx.globalAlpha = flake.opacity;
            
            ctx.drawImage(snowflakeImg, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
            
            ctx.restore();

            flake.y += flake.speedY;
            flake.swing += 0.02;
            flake.x += flake.speedX + Math.sin(flake.swing) * 0.5;
            flake.rotation += flake.rotSpeed;

            if (flake.y > height) {
                flake.y = -flake.size;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;
        });

        requestAnimationFrame(draw);
    }

    draw();
});