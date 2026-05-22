// Importamos el CSS para que Vite lo detecte y procese con Tailwind
import '../css/input.css';

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');

    // Efecto de sombra y reducción de opacidad en el header al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'shadow-slate-900/50', 'bg-slate-950/95');
            header.classList.remove('bg-slate-950/80');
        } else {
            header.classList.remove('shadow-lg', 'shadow-slate-900/50', 'bg-slate-950/95');
            header.classList.add('bg-slate-950/80');
        }
    });

    // Opcional: Smooth scroll manual por si el de CSS falla en algún navegador antiguo
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});