 (function() {
            // preloader hide setelah 300ms / saat load
            const preloader = document.getElementById('preloader');
            window.addEventListener('load', () => {
                setTimeout(() => {
                    preloader.classList.add('preloader-hidden');
                }, 400); // biar keluar sebentar
            });

            // ---------- DARK MODE TOGGLE ----------
            const darkToggle = document.getElementById('darkToggle');
            const body = document.body;
            const sunMoonIcon = darkToggle.querySelector('i');
            const toggleSpan = darkToggle.querySelector('span');

            // cek localStorage
            if (localStorage.getItem('theme') === 'dark') {
                body.classList.add('dark-mode');
                sunMoonIcon.classList.remove('fa-moon');
                sunMoonIcon.classList.add('fa-sun');
                toggleSpan.textContent = 'Light';
            }

            darkToggle.addEventListener('click', () => {
                body.classList.toggle('dark-mode');
                if (body.classList.contains('dark-mode')) {
                    sunMoonIcon.classList.remove('fa-moon');
                    sunMoonIcon.classList.add('fa-sun');
                    toggleSpan.textContent = 'Light';
                    localStorage.setItem('theme', 'dark');
                } else {
                    sunMoonIcon.classList.remove('fa-sun');
                    sunMoonIcon.classList.add('fa-moon');
                    toggleSpan.textContent = 'Dark';
                    localStorage.setItem('theme', 'light');
                }
            });

            // ---------- COPY LINK BUTTON (toast + copy url) ----------
            const copyBtn = document.getElementById('copyLinkBtn');
            const toast = document.getElementById('toast');
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    toast.classList.add('show');
                    setTimeout(() => toast.classList.remove('show'), 2000);
                }).catch(() => {
                    alert('gagal menyalin link');
                });
            });

            // ---------- RIPPLE EFFECT pada semua .link-btn ----------
            const buttons = document.querySelectorAll('.link-btn');
            buttons.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    // untuk link biasa tetap jalan, ripple hanya visual
                    const rect = btn.getBoundingClientRect();
                    const ripple = document.createElement('span');
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size/2;
                    const y = e.clientY - rect.top - size/2;
                    ripple.style.width = ripple.style.height = size + 'px';
                    ripple.style.left = x + 'px';
                    ripple.style.top = y + 'px';
                    ripple.classList.add('ripple-effect');
                    ripple.style.position = 'absolute';
                    ripple.style.backgroundColor = 'rgba(255, 235, 205, 0.7)'; // almond
                    ripple.style.borderRadius = '50%';
                    ripple.style.pointerEvents = 'none';
                    btn.style.position = 'relative';
                    btn.appendChild(ripple);

                    setTimeout(() => {
                        ripple.remove();
                    }, 500);
                });
            });

            // ---------- PARTICLE BACKGROUND (ringan, dengan warna almond) ----------
            const canvas = document.getElementById('particle-canvas');
            const ctx = canvas.getContext('2d');
            let width, height;
            let particles = [];

            function initParticles() {
                const particleCount = 30; // ringan
                particles = [];
                for (let i = 0; i < particleCount; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        radius: Math.random() * 2 + 1.5,
                        speedX: (Math.random() - 0.5) * 0.2,
                        speedY: (Math.random() - 0.5) * 0.1,
                        opacity: Math.random() * 0.4 + 0.2
                    });
                }
            }

            function resizeCanvas() {
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = width;
                canvas.height = height;
                initParticles();
            }

            function drawParticles() {
                ctx.clearRect(0, 0, width, height);
                // warna particle: nuansa almond (coklat muda)
                const isDark = body.classList.contains('dark-mode');
                
                particles.forEach(p => {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
                    // warna disesuaikan almond: light mode coklat muda, dark mode krem gelap
                    ctx.fillStyle = isDark 
                        ? `rgba(210, 170, 120, ${p.opacity*0.5})` 
                        : `rgba(160, 120, 70, ${p.opacity*0.25})`;
                    ctx.fill();

                    // update pos
                    p.x += p.speedX;
                    p.y += p.speedY;

                    // loop
                    if (p.x < 0) p.x = width;
                    if (p.x > width) p.x = 0;
                    if (p.y < 0) p.y = height;
                    if (p.y > height) p.y = 0;
                });
                requestAnimationFrame(drawParticles);
            }

            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
            drawParticles();

            // update particle color saat dark mode toggle (otomatis karena draw loop pakai isDark tiap frame)
        })();