document.addEventListener("DOMContentLoaded", function() {
    
    // 1. MENYU YA SIMU
    const toggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = toggle.querySelector('i');
            icon.classList.contains('fa-bars') ? icon.classList.replace('fa-bars', 'fa-xmark') : icon.classList.replace('fa-xmark', 'fa-bars');
        });
    }

    // 2. ANIMATIONS (Reveal & Slide)
    const reveals = document.querySelectorAll('.reveal, .slide-left');
    function revealOnScroll() {
        var windowHeight = window.innerHeight;
        var elementVisible = 50;
        reveals.forEach(function(el) {
            var elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // 3. MFUMO WA LUGHA (SW / EN)
    const langBtns = document.querySelectorAll('.lang-switch');
    let currentLang = localStorage.getItem('siteLang') || 'sw';

    const flagSwahili = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 7'><rect width='10' height='7' fill='%231EB53A'/><rect x='0' y='0' width='10' height='7' fill='%2300A3DD'/><polygon points='0,7 10,0 10,7 0,7' fill='%231EB53A'/><polygon points='0,7 10,0 6,0 0,4' fill='%23000'/><polygon points='0,7 4,7 10,3 10,0' fill='%23FCD116'/></svg>";
    const flagEnglish = "https://upload.wikimedia.org/wikipedia/commons/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg";

    function translatePage(lang) {
        // Badilisha maandishi yote yenye data-sw/data-en
        document.querySelectorAll('[data-sw]').forEach(el => {
            el.innerHTML = el.getAttribute(`data-${lang}`);
        });
        
        // Badilisha kitufe cha lugha
        langBtns.forEach(btn => {
            const flagImg = btn.querySelector('.flag-icon');
            const textSpan = btn.querySelector('.lang-text');
            if(lang === 'sw') {
                if(flagImg) flagImg.src = flagSwahili;
                if(textSpan) textSpan.textContent = "SWAHILI";
            } else {
                if(flagImg) flagImg.src = flagEnglish;
                if(textSpan) textSpan.textContent = "ENGLISH";
            }
        });
    }

    // Washa tafsiri mara ya kwanza
    translatePage(currentLang);

    // Bonyeza kitufe kubadilisha lugha
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = currentLang === 'sw' ? 'en' : 'sw';
            localStorage.setItem('siteLang', currentLang);
            translatePage(currentLang);
            
            // Kama tuko kwenye mafunzo, washa upya orodha ili ibadilishe lugha
            if(typeof renderLessons === 'function') {
                renderLessons(); 
            }
        });
    });
});