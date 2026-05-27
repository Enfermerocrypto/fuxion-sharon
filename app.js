document.addEventListener('DOMContentLoaded', () => {
  // --- Constants ---
  const WHATSAPP_NUM = '5492215236576';
  const AFFILIATE_LINK = 'https://Sharon89.sites.fuxion.com';

  // --- Scroll Effect for Header ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
      spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
      spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(6px, -7px)' : 'none';
    });
    
    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // --- Tabs for Product Info ---
  const tabsContainers = document.querySelectorAll('.product-meta-tabs');
  tabsContainers.forEach(container => {
    const headers = container.querySelectorAll('.tab-header');
    const panes = container.querySelectorAll('.tab-pane');

    headers.forEach(header => {
      header.addEventListener('click', () => {
        const tabTarget = header.getAttribute('data-tab');

        headers.forEach(h => h.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        header.classList.add('active');
        container.querySelector(`.tab-pane[data-tab-content="${tabTarget}"]`).classList.add('active');
      });
    });
  });

  // --- FAQs Accordion ---
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      // Close all first
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- Testimonial Slider & Before/After ---
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prevTesti');
  const nextBtn = document.getElementById('nextTesti');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides[currentSlide].classList.add('active');
  }

  if (prevBtn && nextBtn && slides.length > 0) {
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  }

  // Before/After toggles
  const compButtons = document.querySelectorAll('.comp-btn');
  compButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.testi-visual');
      const action = btn.getAttribute('data-comp');
      
      container.querySelectorAll('.comp-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (action === 'after') {
        container.classList.add('show-after');
      } else {
        container.classList.remove('show-after');
      }
    });
  });

  // --- Interactive Quiz ---
  const quizStep = document.getElementById('quizStep');
  const quizResult = document.getElementById('quizResult');
  const quizOptions = document.querySelectorAll('.quiz-option');
  const restartQuizBtn = document.getElementById('restartQuiz');
  
  // Quiz Database
  const productsDB = {
    beauty: {
      name: 'Beauty In',
      tagline: 'Colágeno Optimizado + Coenzima Q10',
      desc: 'Formulación que nutre tu piel desde adentro hacia afuera, devolviéndole firmeza y elasticidad, además de fortalecer tu cabello y uñas de manera natural.',
      img: 'assets/beauty_in.png',
      whatsappText: 'Hola Sharon! Hice el test de bienestar en tu web y mi resultado fue Beauty In. Quiero asesoramiento para comprarlo.',
      storeUrl: `${AFFILIATE_LINK}/store/beauty-in`
    },
    youth: {
      name: 'Youth Elixir (Vidhax)',
      tagline: 'Resveratrol & Antioxidantes Premium',
      desc: 'Combinación poderosa de antioxidantes de uva y frutos negros que combate los radicales libres, retrasa los signos del envejecimiento celular y revitaliza tu energía.',
      img: 'assets/youth_elixir.png',
      whatsappText: 'Hola Sharon! Realicé el test de bienestar y me recomendó Youth Elixir. Me gustaría saber precios y formas de envío.',
      storeUrl: `${AFFILIATE_LINK}/store/youth-elixir`
    },
    probal: {
      name: 'Probal',
      tagline: 'Equilibrio y Nutrición Femenina',
      desc: 'Fórmula herbal diseñada para balancear el organismo femenino, aliviando las molestias del ciclo menstrual y del climaterio, favoreciendo tu calma y bienestar.',
      img: 'assets/probal.png',
      whatsappText: 'Hola Sharon! Hice el quiz en tu página y me recomendó Probal para el balance hormonal. ¿Cómo puedo realizar la compra?',
      storeUrl: `${AFFILIATE_LINK}/store/probal`
    }
  };

  quizOptions.forEach(option => {
    option.addEventListener('click', () => {
      quizOptions.forEach(opt => opt.classList.remove('selected'));
      option.classList.add('selected');
      
      const val = option.getAttribute('data-value');
      
      // Simulating a delay for interactive feel
      setTimeout(() => {
        showQuizResult(val);
      }, 400);
    });
  });

  function showQuizResult(key) {
    const product = productsDB[key];
    if (!product) return;

    // Fill details
    document.getElementById('resName').textContent = product.name;
    document.getElementById('resTagline').textContent = product.tagline;
    document.getElementById('resDesc').textContent = product.desc;
    
    // Set Action links
    const btnBuy = document.getElementById('resBuyBtn');
    const btnWa = document.getElementById('resWaBtn');

    btnBuy.href = product.storeUrl;
    btnWa.href = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(product.whatsappText)}`;

    // Toggle steps
    quizStep.style.display = 'none';
    quizResult.classList.add('active');
    quizResult.style.display = 'block';
  }

  if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', () => {
      quizOptions.forEach(opt => opt.classList.remove('selected'));
      quizResult.classList.remove('active');
      quizResult.style.display = 'none';
      quizStep.style.display = 'block';
    });
  }

  // --- WhatsApp Floating Widget ---
  const waWidgetBtn = document.getElementById('waWidgetBtn');
  const waWidget = document.getElementById('waWidget');
  const waChatClose = document.getElementById('waChatClose');
  const waQuickReplies = document.querySelectorAll('.wa-reply-btn');

  if (waWidgetBtn && waWidget) {
    waWidgetBtn.addEventListener('click', () => {
      waWidget.classList.toggle('open');
      if (waWidget.classList.contains('open')) {
        // Remove the pulse notification once opened
        const pulse = waWidgetBtn.querySelector('.wa-badge-pulse');
        if (pulse) pulse.remove();
      }
    });

    waChatClose.addEventListener('click', (e) => {
      e.stopPropagation();
      waWidget.classList.remove('open');
    });

    // Handle Quick Replies
    waQuickReplies.forEach(reply => {
      reply.addEventListener('click', () => {
        const queryText = reply.getAttribute('data-msg');
        let textToSend = 'Hola Sharon! ';
        
        if (queryText === 'beauty') {
          textToSend += 'Quiero asesoramiento sobre el colágeno Beauty In. ¿Qué promociones hay?';
        } else if (queryText === 'youth') {
          textToSend += 'Me interesa conocer más sobre el antiedad Youth Elixir (Vidhax). ¿Cómo se toma?';
        } else if (queryText === 'comprar') {
          textToSend += 'Hola! Quiero realizar una compra en la página oficial y tengo algunas dudas.';
        } else {
          textToSend += 'Hola! Me gustaría hacerte una consulta sobre los productos FuXion de Belleza.';
        }

        const url = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(textToSend)}`;
        window.open(url, '_blank');
        waWidget.classList.remove('open');
      });
    });
  }

  // --- Intersection Observer for Scroll Animations ---
  const fadeElements = document.querySelectorAll('.fade-in-up');
  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates only once
      }
    });
  }, observerOptions);

  fadeElements.forEach(element => {
    observer.observe(element);
  });
});
