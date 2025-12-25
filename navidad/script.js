// --- Secuencia de aparición del texto ---
window.onload = () => {
    // Tiempos en milisegundos para cada línea
    const times = [800, 3000, 5500, 8500];
    
    for(let i = 1; i <= 4; i++) {
        setTimeout(() => {
            const line = document.getElementById('line' + i);
            if(line) {
                line.classList.add('line-visible');
            }
        }, times[i-1]);
    }
};

// --- Función para crear Nieve ---
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    // Tamaño aleatorio
    const size = Math.random() * 4 + 2 + 'px';
    snowflake.style.width = size;
    snowflake.style.height = size;
    
    // Posición horizontal
    snowflake.style.left = Math.random() * 100 + 'vw';
    
    // Duración de la caída
    const duration = Math.random() * 8 + 4 + 's';
    snowflake.style.animationDuration = duration;
    
    document.body.appendChild(snowflake);
    
    // Eliminar al terminar la animación
    setTimeout(() => { 
        snowflake.remove(); 
    }, parseFloat(duration) * 1000);
}

// --- Función para crear Corazones y Estrellas flotantes ---
function createFloatingItem() {
    const item = document.createElement('div');
    item.classList.add('floating-item');
    
    // Decidir aleatoriamente si es corazón o estrella
    if (Math.random() > 0.5) {
        item.innerHTML = '❤';
        item.classList.add('heart-item');
    } else {
        item.innerHTML = '⭐';
        item.classList.add('star-item');
    }

    item.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 20 + 10 + 'px';
    item.style.fontSize = size;
    
    const duration = Math.random() * 10 + 6 + 's';
    item.style.animationDuration = duration;
    
    document.body.appendChild(item);
    
    setTimeout(() => { 
        item.remove(); 
    }, parseFloat(duration) * 1000);
}

// Iniciamos los intervalos de animación
setInterval(createSnowflake, 150); 
setInterval(createFloatingItem, 300);