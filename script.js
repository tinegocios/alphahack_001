document.addEventListener('DOMContentLoaded', () => {
    // Este script es intencionalmente minimalista para mantener el estilo retro.
    // Podríamos añadir más efectos si lo deseas, como un texto que se escribe solo.
    
    console.log("Initializing system grid... Alfahack001 online.");

    const ctaButton = document.querySelector('.neon-button');

    ctaButton.addEventListener('mouseenter', () => {
        console.log("User engaged with CTA. Standby for registration input.");
    });

    ctaButton.addEventListener('mouseleave', () => {
        console.log("User disengaged. Awaiting further action.");
    });
});
