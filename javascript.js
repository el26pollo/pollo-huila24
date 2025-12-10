document.addEventListener('DOMContentLoaded', () => {
    const luces = document.querySelectorAll('.luz');
    const colores = ['rojo', 'azul', 'amarillo', 'verde'];

    // 1. Asignar un color aleatorio a cada luz
    luces.forEach(luz => {
        const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
        luz.dataset.color = colorAleatorio; // Guardamos el color en el elemento
    });

    // 2. Función para encender y apagar las luces de forma intermitente
    function parpadearLuces() {
        luces.forEach(luz => {
            // Con una probabilidad del 50%, cambiamos el estado de la luz
            if (Math.random() > 0.013) {
                luz.classList.toggle('on', !luz.classList.contains('on'));
                luz.classList.toggle(luz.dataset.color, luz.classList.contains('on'));

            }
        });
    }

    // 3. Iniciar el parpadeo a intervalos regulares
    setInterval(parpadearLuces, 500); // Cambia el estado de algunas luces cada ms

    // 4. Manejar el clic en una luz para mostrar su color
    luces.forEach(luz => {
        luz.addEventListener('click', () => {
            alert(`El color de esta luz es: ${luz.dataset.color}`);
        });
    });
});