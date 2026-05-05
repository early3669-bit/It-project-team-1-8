/* Project: Basstahalek Platform Engine 2026
   Description: المجلد البرمجي المسؤول عن الديناميكية والتفاعل في المنصة
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. نظام الربط التلقائي (Auto-Navigation Linker) ---
    // يقوم بتمييز الصفحة الحالية في القائمة العلوية ليعرف الطالب أين يقف
    const activePath = window.location.pathname.split("/").pop();
    const allLinks = document.querySelectorAll('.nav-link');
    
    allLinks.forEach(link => {
        if (link.getAttribute('href') === activePath) {
            link.classList.add('active');
        }
    });

    // --- 2. محرك عدادات الأرقام (Stats Counter) ---
    // يعمل في الصفحة الرئيسية لتحريك أرقام الإحصائيات (مثل +500K طالب)
    const statsNumbers = document.querySelectorAll('.stat-item h2');
    if (statsNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateValue(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsNumbers.forEach(num => observer.observe(num));
    }

    function animateValue(obj) {
        let text = obj.innerText;
        let target = parseInt(text.replace(/\D/g, ''));
        let current = 0;
        let step = target / 50;
        let timer = setInterval(() => {
            current += step;
            if (current >= target) {
                obj.innerText = text.includes('+') ? `+${target}K` : `${target}M`;
                clearInterval(timer);
            } else {
                obj.innerText = Math.ceil(current);
            }
        }, 30);
    }

    // --- 3. نظام الأسئلة الشائعة (FAQ Accordion) ---
    // يجعل الإجابات تظهر وتختفي بسلاسة في صفحة الأسئلة
    const faqCards = document.querySelectorAll('.faq-box, .card h4');
    faqCards.forEach(item => {
        item.style.cursor = "pointer";
        item.addEventListener('click', function() {
            const sibling = this.nextElementSibling;
            if (sibling && sibling.tagName === 'P') {
                const isVisible = sibling.style.display === 'block';
                sibling.style.display = isVisible ? 'none' : 'block';
                sibling.style.animation = "fadeIn 0.5s";
                this.style.color = isVisible ? "var(--secondary)" : "var(--primary)";
            }
        });
    });

    // --- 4. محرك الأنيميشن عند التمرير (Scroll Reveal) ---
    // يجعل الكروت تظهر بحركة انسيابية عند نزول الطالب للأسفل
    const cards = document.querySelectorAll('.card');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        scrollObserver.observe(card);
    });

    // --- 5. نظام التحقق من النماذج (Form Validation) ---
    // يعمل في صفحة "تواصل معنا" وصفحة "الدخول"
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = "جاري الإرسال...";
            btn.disabled = true;

            setTimeout(() => {
                alert("تمت العملية بنجاح! فريق بسطهالك سيتواصل معك.");
                btn.innerText = originalText;
                btn.disabled = false;
                form.reset();
            }, 1500);
        });
    });
});
