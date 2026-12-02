// AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
const anioActual = new Date().getFullYear();

const piePagina = document.querySelector('footer p');

if (piePagina) {
    piePagina.textContent = `© ${anioActual} JacSolution. Todos los derechos reservados.`;
}

// DESPLAZAMIENTO SUAVE ENTRE SECCIONES
document.querySelectorAll('.menu a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener('click', (evento) => {
        const destino = document.querySelector(enlace.getAttribute('href'));

        if (destino) {
            evento.preventDefault();
            destino.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// MENSAJE PERSONALIZADO PARA WHATSAPP
const botonWhatsApp = document.querySelector('.contacto a[href*="wa.me"]');

if (botonWhatsApp) {
    const mensaje = encodeURIComponent(
        'Hola, estoy interesado en los servicios de JacSolution. Me gustaría recibir información sobre sus soluciones digitales.',
    );

    botonWhatsApp.href = `https://wa.me/50700000000?text=${mensaje}`;
}
