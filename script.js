document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Scroll Reveal Animation Logic
    const reveals = document.querySelectorAll(".reveal");
    
    const revealOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target); 
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 2. Animated Number Trackers
    const counters = document.querySelectorAll(".counter-number");
    
    const counterOptions = {
        threshold: 0.5 
    };

    const startCounters = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            const targetElement = entry.target;
            const targetNumber = +targetElement.getAttribute("data-target");
            const duration = 2000; 
            const frameRate = 16; 
            const totalFrames = duration / frameRate;
            const increment = targetNumber / totalFrames;
            
            let currentNumber = 0;

            const updateCounter = () => {
                currentNumber += increment;
                if (currentNumber < targetNumber) {
                    targetElement.innerText = Math.ceil(currentNumber).toLocaleString() + "+";
                    requestAnimationFrame(updateCounter);
                } else {
                    targetElement.innerText = targetNumber.toLocaleString() + "+";
                }
            };

            updateCounter();
            observer.unobserve(targetElement); 
        });
    }, counterOptions);

    counters.forEach(counter => {
        startCounters.observe(counter);
    });
});