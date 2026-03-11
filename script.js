// Script for Hello World App
document.addEventListener('DOMContentLoaded', () => {
    console.log('Hello World App Initialized');

    // Simple pulse animation for the text
    const text = document.querySelector('.hello-text');
    if (text) {
        let scale = 1;
        let growing = true;

        setInterval(() => {
            if (growing) {
                scale += 0.002;
                if (scale >= 1.05) growing = false;
            } else {
                scale -= 0.002;
                if (scale <= 1) growing = true;
            }
            text.style.transform = `scale(${scale})`;
        }, 50);
    }
});
