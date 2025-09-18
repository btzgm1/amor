document.addEventListener('DOMContentLoaded', () => {
    const initialContainer = document.getElementById('initial-container');
    const mainContainer = document.getElementById('main-container');
    const loveMessageElement = document.getElementById('love-message');
    const countdownElement = document.getElementById('countdown');

    // Mensaje de amor
    const loveMessage = `Para el amor de mi vida:

te amo demaciado mi niño
hermoso, gracias por este
tiempo a mi lado, gracias por 
apoyarme y por siempre cuidarme
realmente estoy muy enamorada de ti
nunca te vallas de mi vida ermozo
ya hay que cazarnoz.`;

    // Modifica esta fecha a la fecha en la que comenzó su relación (YYYY-MM-DD)
    const startDate = new Date('2024-12-18');

    initialContainer.addEventListener('click', () => {
        initialContainer.classList.add('hidden');
        mainContainer.classList.remove('hidden');
        
        // Animación del mensaje
        let i = 0;
        function typeWriter() {
            if (i < loveMessage.length) {
                loveMessageElement.innerHTML += loveMessage.charAt(i) === '\n' ? '<br>' : loveMessage.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        typeWriter();

        // Reloj
        const updateClock = () => {
            const now = new Date();
            const difference = now - startDate;

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            countdownElement.innerHTML = `${days} días ${hours} horas ${minutes} minutos ${seconds} segundos`;
        };
        setInterval(updateClock, 1000);
        updateClock();
    });
});