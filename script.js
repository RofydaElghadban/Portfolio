document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Feather Icons
    feather.replace();

    // 2. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.remove('nav-scrolled');
            navbar.classList.add('py-4');
        }
    });

    // 3. Vibrant Typing Effect
    const typedTextSpan = document.getElementById("typed-text");
    const textArray = ["Software Engineer.", "Competitive Programmer.", "Problem Solver."];
    const typingDelay = 80;
    const erasingDelay = 40;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    if (textArray.length) setTimeout(type, newTextDelay);

    // 4. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // 5. Mobile Menu - Vibrant Theme
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'fixed inset-0 bg-[#07060f]/95 z-40 hidden flex-col items-center justify-center space-y-8 backdrop-blur-lg transition-opacity duration-500 opacity-0';
    mobileMenu.innerHTML = `
        <a href="#about" class="text-2xl font-bold text-white hover:text-cyan-400 mobile-link transition-colors">About</a>
        <a href="#skills" class="text-2xl font-bold text-white hover:text-cyan-400 mobile-link transition-colors">Skills</a>
        <a href="#experience" class="text-2xl font-bold text-white hover:text-cyan-400 mobile-link transition-colors">Experience</a>
        <a href="#projects" class="text-2xl font-bold text-white hover:text-cyan-400 mobile-link transition-colors">Projects</a>
        <a href="#contact" class="text-2xl font-bold text-white hover:text-cyan-400 mobile-link transition-colors">Contact</a>
        <button class="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors p-2" id="close-menu-btn">
            <i data-feather="x" class="w-8 h-8"></i>
        </button>
    `;
    document.body.appendChild(mobileMenu);
    feather.replace();

    const toggleMenu = () => {
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => mobileMenu.classList.remove('opacity-0'), 10);
            document.body.style.overflow = 'hidden'; 
        } else {
            mobileMenu.classList.add('opacity-0');
            setTimeout(() => { mobileMenu.classList.add('hidden'); document.body.style.overflow = ''; }, 500);
        }
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    document.getElementById('close-menu-btn').addEventListener('click', toggleMenu);
    document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', toggleMenu));
});
