document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentIndex = 0;
    let slideInterval;

    function showSlide(index) {
        // Odstranění aktivní třídy ze všech slidů
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Korekce indexu (pokud přeteče rozsah)
        if (index >= slides.length) currentIndex = 0;
        if (index < 0) currentIndex = slides.length - 1;
        
        // Přidání aktivní třídy správnému slidu
        slides[currentIndex].classList.add('active');
    }

    function nextSlide() {
        currentIndex++;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex--;
        showSlide(currentIndex);
    }

    // Ruční ovládání tlačítky
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer(); // Po kliknutí se resetuje časovač, aby to nepřeskočilo hned znova
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Automatické otáčení fotografií každých 5 vteřin
    function startTimer() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    // Spuštění karuselu
    startTimer();
});