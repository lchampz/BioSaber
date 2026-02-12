document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const backToTop = document.querySelector('.back-to-top');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('visible');
        }
    });

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });

    document.querySelectorAll('.topic-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');

        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            };

            updateCounter();
        });
    }

    const statsSection = document.querySelector('.stats-grid');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    const quizData = [
        {
            question: "Qual é o tempo médio de decomposição de uma garrafa plástica na natureza?",
            options: ["50 anos", "100 anos", "400 anos", "1000 anos"],
            correct: 2
        },
        {
            question: "Qual das seguintes ações mais contribui para a redução do consumo de água?",
            options: ["Lavar louça com água corrente", "Banhos de 15 minutos", "Fechar a torneira ao escovar os dentes", "Deixar a mangueira ligada ao lavar o carro"],
            correct: 2
        },
        {
            question: "O que significa a sigla '3Rs' da sustentabilidade?",
            options: ["Reciclar, Reutilizar, Renovar", "Reduzir, Reutilizar, Reciclar", "Restaurar, Reciclar, Recuperar", "Reduzir, Renovar, Reciclar"],
            correct: 1
        },
        {
            question: "Qual é a principal causa do aquecimento global?",
            options: ["Desmatamento", "Emissão de gases de efeito estufa", "Poluição dos oceanos", "Uso de energia nuclear"],
            correct: 1
        },
        {
            question: "Qual cor de lixeira é destinada ao descarte de papel?",
            options: ["Verde", "Amarela", "Azul", "Vermelha"],
            correct: 2
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    const quizQuestion = document.querySelector('.quiz-question');
    const quizOptions = document.querySelector('.quiz-options');
    const quizResult = document.querySelector('.quiz-result');
    const quizContent = document.querySelector('.quiz-content');
    const progressFill = document.querySelector('.progress-fill');
    const currentQuestionSpan = document.getElementById('current-question');
    const totalQuestionsSpan = document.getElementById('total-questions');
    const restartBtn = document.querySelector('.restart-quiz');

    if (totalQuestionsSpan) {
        totalQuestionsSpan.textContent = quizData.length;
    }

    function loadQuestion() {
        const data = quizData[currentQuestion];
        quizQuestion.textContent = data.question;
        quizOptions.innerHTML = '';

        data.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'quiz-option';
            button.textContent = option;
            button.addEventListener('click', () => selectOption(index));
            quizOptions.appendChild(button);
        });

        progressFill.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
        currentQuestionSpan.textContent = currentQuestion + 1;
    }

    function selectOption(index) {
        const options = document.querySelectorAll('.quiz-option');
        const correct = quizData[currentQuestion].correct;

        options.forEach((option, i) => {
            option.style.pointerEvents = 'none';
            if (i === correct) {
                option.classList.add('correct');
            } else if (i === index && i !== correct) {
                option.classList.add('incorrect');
            }
        });

        if (index === correct) {
            score++;
        }

        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < quizData.length) {
                loadQuestion();
            } else {
                showResult();
            }
        }, 1500);
    }

    function showResult() {
        quizContent.style.display = 'none';
        quizResult.classList.remove('hidden');

        const percentage = (score / quizData.length) * 100;
        const resultIcon = document.querySelector('.result-icon');
        const resultTitle = document.querySelector('.result-title');
        const resultText = document.querySelector('.result-text');

        if (percentage >= 80) {
            resultIcon.textContent = '🏆';
            resultTitle.textContent = 'Excelente!';
            resultText.textContent = `Você acertou ${score} de ${quizData.length} perguntas. Você é um verdadeiro defensor do meio ambiente!`;
        } else if (percentage >= 60) {
            resultIcon.textContent = '🌱';
            resultTitle.textContent = 'Muito bom!';
            resultText.textContent = `Você acertou ${score} de ${quizData.length} perguntas. Continue aprendendo sobre sustentabilidade!`;
        } else if (percentage >= 40) {
            resultIcon.textContent = '📚';
            resultTitle.textContent = 'Bom começo!';
            resultText.textContent = `Você acertou ${score} de ${quizData.length} perguntas. Que tal explorar mais sobre educação ambiental?`;
        } else {
            resultIcon.textContent = '🌍';
            resultTitle.textContent = 'Continue aprendendo!';
            resultText.textContent = `Você acertou ${score} de ${quizData.length} perguntas. A educação ambiental é uma jornada contínua!`;
        }
    }

    function restartQuiz() {
        currentQuestion = 0;
        score = 0;
        quizContent.style.display = 'block';
        quizResult.classList.add('hidden');
        loadQuestion();
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
    }

    if (quizQuestion) {
        loadQuestion();
    }


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: rgba(255, 255, 255, ${Math.random() * 0.3});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            heroParticles.appendChild(particle);
        }
    }

    const cards = document.querySelectorAll('.topic-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    function revealOnScroll() {
        const elements = document.querySelectorAll('.topic-card, .stat-item, .contact-form, .contact-info');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    document.querySelectorAll('.topic-card, .stat-item, .contact-form, .contact-info').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
});
