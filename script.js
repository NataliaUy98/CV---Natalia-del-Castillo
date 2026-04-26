const toggleButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');
const langButtons = document.querySelectorAll('.lang-btn');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('form-submit-btn');

const nameInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('mensaje');
const subjectInput = document.getElementById('form-subject');
const languageInput = document.getElementById('form-language');
const metaDescription = document.querySelector('meta[name="description"]');

let currentLang = localStorage.getItem('site-language') || 'es';

const translations = {
      es: {
        brand: "Natalia del Castillo",
        navAbout: "Sobre mí",
        navExperience: "Experiencia",
        navMethod: "Cómo trabajo",
        navTools: "Herramientas",
        navContact: "Contacto",
        badge: "Perfil profesional · Sitio web estático",
        heroTitle: "Científica en Datos & Analista",
        heroLead: "Como Científica en Datos, me dedico a transformar información en decisiones estratégicas que permiten a las empresas optimizar procesos y tomar decisiones informadas. \nMi experiencia abarca el análisis de bases de datos, la creación de informes claros y el desarrollo de modelos predictivos con Python, R y SQL. \nMi objetivo es aportar soluciones reales que resuelvan problemas actuales y generen mejoras a largo plazo para el negocio.",
        heroBtnPrimary: "Contactarme",
        heroBtnSecondary: "Ver experiencia",
        heroBtnServices: "Otros Servicios",
        summaryTitle: "Enfoque profesional",
        summaryText: "Mi objetivo es ayudar a las empresas a tomar decisiones más informadas a través de datos claros y procesables. Trabajo de forma colaborativa, siempre adaptando las soluciones a las necesidades específicas de cada proyecto y enfocándome en generar resultados que aporten valor real y duradero.",
        kpi1: "Modelos predictivos y automatización",
        kpi2: "Pronósticos a partir de patrones y tendencias",
        kpi3: "Gráficos claros y fáciles de interpretar",
        kpi4: "Maximización de la eficiencia operativa",
        aboutTitle: "Sobre mí",
        aboutText: "Analista con formación en ciencia de datos y experiencia en gestión de bases de datos, análisis exploratorio y desarrollo de modelos de machine learning. \nTrabajo con Python, R y SQL para extraer, procesar y analizar información, aplicando técnicas de EDA, estadística y modelos supervisados y no supervisados.",
        focusTitle: "En qué me enfoco",
        focus1: "Análisis de datos",
        focus2: "Visualización de información",
        focus3: "Calidad y orden de la información",
        focus4: "Machine Learning",
        focus5: "Orden y calidad de datos",
        focus6: "Automatización operativa",
        experienceTitle: "Experiencia laboral",
        experienceLead: "",
        exp1Date: "2024 — Actualidad",
        exp1Title: "UruAi | Analista en Datos ",
        exp1Text: "Manejo de bases de datos con SQL, Supabase y Excel. \nGestión de modelos analíticos utilizando RStudio y Python. \nElaboración y manejo de indicadores e informes en Power BI y Looker Studio ",
        exp2Date: "2020 – 2024",
        exp2Title: "Avanza - Skytel | Administrativa | Operaciones",
        exp2Text: "CPO BBVA: Administrativa en operaciones de tarjetas de crédito y débito. \nCrédito Valor: Atención al Cliente, Recupero y Prevención de Fraude. \nFarmashop: Atención al cliente y Back office.",
        exp3Title: "Dividato | Recruiter IT",
        exp3Text: "Búsqueda y selección de perfiles IT. \nIdentificación de candidatos adecuados para roles técnicos específicos. \nAdaptación de perfiles a las necesidades de cada propuesta.",
        methodTitle: "Cómo trabajo",
        methodLead: "Mi objetivo principal es generar resultados concretos y medibles. Cada proyecto es una oportunidad para aprender, optimizar y aportar valor. \nComienzo con una evaluación clara de las necesidades del negocio y diseño soluciones que no solo resuelvan los problemas inmediatos, sino que también abran oportunidades para mejoras futuras. A través de la implementación de modelos predictivos y la creación de paneles de control intuitivos, ayudo a las empresas a tomar decisiones más informadas y a mejorar su eficiencia operativa continuamente",
        methodCard1Title: "1. Entender el contexto",
        methodCard1Text: "Antes de sumergirme en los datos, me aseguro de entender el negocio, los problemas y los objetivos. Para mí, el contexto es clave; sin él, los datos no tienen sentido",
        methodCard2Title: "2. Orden en la información",
        methodCard2Text: "Me enfoco en la limpieza y organización de los datos, aplicando técnicas de EDA (Análisis Exploratorio de Datos) para entender sus patrones, detectar valores atípicos y asegurarme de que la información esté lista para ser utilizada de manera efectiva",
        methodCard3Title: "3. Traduzco en decisiones",
        methodCard3Text: "Mi trabajo no es solo analizar números, sino transformar esa información en algo que realmente se pueda usar. Mi objetivo es que los datos se conviertan en decisiones claras y accionables",
        toolsTitle: "Herramientas y Frameworks",
        siteExtrasTitle: "Mi recorrido profesional",
        siteExtrasText: "Comencé mi carrera en operaciones, donde aprendí la importancia de optimizar procesos y gestionar datos de manera eficiente. Con el tiempo, me di cuenta de que los datos eran clave para tomar decisiones más informadas. Motivada por esto, decidí realizar una Certificación Profesional en Ciencia de Datos en la Facultad de Ciencias Económicas y Administración, lo que me permitió adquirir nuevas habilidades y herramientas que aplico para mejorar la toma de decisiones en los proyectos en los que trabajo.",
        contactTitle: "Contacto",
        contactText: "Si necesitas soluciones basadas en datos para optimizar procesos o tomar decisiones informadas, no dudes en ponerte en contacto. \nEstoy disponible para colaborar en tu próximo proyecto",
        contactLink1: "LinkedIn",
        contactLink2: "Descargar CV",
        contactLink3: "WhatsApp",
        contactLink4: "Email",
        formName: "Nombre",
        formEmail: "Correo electrónico",
        formMessage: "Mensaje",
        formSubmit: "Enviar mensaje",
        formSuccess: "Mensaje enviado con éxito. Me estaré contactando a la brevedad.",
        formError: "No se pudo enviar el mensaje. Revisá el formulario o configurá Formspree.",
        formSending: "Enviando...",
        footerText: "© Natalia del Castillo · Data Scientist & Analyst",
        formNamePlaceholder: "Tu nombre",
        formEmailPlaceholder: "tunombre@email.com",
        formMessagePlaceholder: "Contame brevemente en qué te puedo ayudar",
        pageTitle: "Natalia del Castillo | Perfil Profesional",
        pageDescription: "Perfil profesional de Natalia del Castillo. Ciencia de datos, análisis, visualización y modelos predictivos."
      },
      en: {
        brand: "Natalia del Castillo",
        navAbout: "About me",
        navExperience: "Experience",
        navMethod: "How I work",
        navTools: "Tools",
        navContact: "Contact",
        badge: "Professional profile · Static website",
        heroTitle: "Data Scientist & Analyst",
        heroLead: "As a Data Scientist, I focus on transforming information into strategic decisions that help businesses optimize processes and make informed decisions.\nMy experience includes database analysis, creating clear reports, and developing predictive models using Python, R, and SQL. \nMy goal is to provide real solutions that address current problems and generate long-term improvements for the business",
        heroBtnPrimary: "Contact me",
        heroBtnSecondary: "View experience",
        heroBtnServices: "Other Services",
        summaryTitle: "Professional Focus",
        summaryText: "My goal is to help businesses make more informed decisions through clear and actionable data.\nI work collaboratively, always adapting solutions to the specific needs of each project, focusing on generating results that provide real and lasting value.",
        kpi1: "Predictive models and automation",
        kpi2: "Forecasting based on patterns and trends",
        kpi3: "Clear and easy-to-interpret charts",
        kpi4: "Maximizing operational efficiency",
        aboutTitle: "About me",
        aboutText: "Analyst with a background in data science and experience in database management, exploratory analysis, and machine learning model development. \nI work with Python, R, and SQL to extract, process, and analyze data, applying EDA techniques, statistics, and both supervised and unsupervised models.",
        focusTitle: "What I focus on",
        focus1: "Data analysis",
        focus2: "Data Quality and Organization",
        focus3: "Process improvement",
        focus4: "Executive reporting",
        focus5: "Data quality and organization",
        focus6: "Operational automation",
        experienceTitle: "Work experience",
        experienceLead: "",
        exp1Date: "2024 – Present",
        exp1Title: "UruAi | Data Analyst",
        exp1Text: "Database management with SQL, Supabase, and Excel. \nManagement of analytical models using RStudio and Python. \nDevelopment and management of indicators and reports in Power BI and Looker Studio.",

        exp2Date: "2020 – 2024",
        exp2Title: "Avanza - Skytel | Administrative | Operations",
        exp2Text: "CPO BBVA: Administrative in operational tasks. \nCrédito Valor: Customer service, collections, and fraud prevention. \nFarmashop: Customer service and back office.",

        exp3Date: "2019 - 2020",
        exp3Title: "Dividato | Recruiter IT",
        exp3Text: "Profile management, recruitment.",
        methodTitle: "How I work",
        methodLead: "My main goal is always to generate concrete and measurable results. Each project is an opportunity to learn, optimize, and add value. I start with a clear assessment of the business needs and design solutions that not only address immediate problems but also open up opportunities for future improvements. Through the implementation of predictive models and the creation of intuitive dashboards, I help companies make more informed decisions and continuously improve their operational efficiency.",
        methodCard1Title: "1. I understand the context",
        methodCard1Text: "Before diving into the data, I make sure to understand the business, the problems, and the goals. For me, context is key; without it, the data has no meaning.",
        methodCard2Title: "2. Data Organization",
        methodCard2Text: "I focus on cleaning and organizing the data, applying EDA (Exploratory Data Analysis) techniques to understand patterns, detect outliers, and ensure the information is ready to be used effectively.",
        methodCard3Title: "3. Turn into Decisions",
        methodCard3Text: "My job is not just to analyze numbers, but to transform that information into something that can actually be used. My goal is for the data to become clear, actionable decisions.",
        toolsTitle: "Tools and Frameworks",
        siteExtrasTitle: "My Professional Journey",
        siteExtrasText: "I began my career in operations, where I learned the importance of optimizing processes and efficiently managing data. Over time, I realized that data was key to making more informed decisions. Motivated by this, I decided to pursue a Professional Certification in Data Science at the Faculty of Economics and Business Administration, which allowed me to acquire new skills and tools that I now apply to improve decision-making in the projects I work on.",
        contactTitle: "Contact",
        contactText: "If you need data-driven solutions to optimize processes or make informed decisions, feel free to get in touch. \nI’m available to collaborate on your next project.",
        contactLink1: "LinkedIn",
        contactLink2: "Download CV",
        contactLink3: "WhatsApp",
        contactLink4: "Email",
        formName: "Name",
        formEmail: "Email",
        formMessage: "Message",
        formSubmit: "Send message",
        formSuccess: "Message sent successfully. I’ll be in touch shortly.",
        formError: "The message could not be sent. Please check the form or configure Formspree.",
        formSending: "Sending...",
        footerText: "© Natalia del Castillo · Data Scientist & Analyst",
        formNamePlaceholder: "Your name",
        formEmailPlaceholder: "yourname@email.com",
        formMessagePlaceholder: "Tell me briefly how I can help you",
        pageTitle: "Natalia del Castillo | Professional Profile",
        pageDescription: "Professional profile and work experience."
      }
    };

function closeMenu() {
  if (!toggleButton || !mobileMenu) return;
  mobileMenu.classList.remove('is-open');
  toggleButton.classList.remove('is-open');
  toggleButton.setAttribute('aria-expanded', 'false');
}

function getFormSubject(lang) {
  return lang === 'en'
    ? 'New message from Natalia del Castillo website'
    : 'Nuevo mensaje desde el sitio web de Natalia del Castillo';
}

function updateLanguageButtons(lang) {
  langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;
  metaDescription?.setAttribute('content', dict.pageDescription);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  if (nameInput) nameInput.placeholder = dict.formNamePlaceholder;
  if (emailInput) emailInput.placeholder = dict.formEmailPlaceholder;
  if (messageInput) messageInput.placeholder = dict.formMessagePlaceholder;
  if (subjectInput) subjectInput.value = getFormSubject(lang);
  if (languageInput) languageInput.value = lang;

  updateLanguageButtons(lang);
  localStorage.setItem('site-language', lang);
}

function setupMenu() {
  if (!toggleButton || !mobileMenu) return;

  toggleButton.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    toggleButton.classList.toggle('is-open', isOpen);
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  menuLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (event) => {
    const clickedInsideMenu = mobileMenu.contains(event.target);
    const clickedToggle = toggleButton.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

function setupLanguageSwitcher() {
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

function setFormState({ type = '', message = '', loading = false }) {
  if (!formStatus || !submitBtn) return;

  formStatus.className = 'form-status';
  if (type) formStatus.classList.add(type, 'show');
  else if (message) formStatus.classList.add('show');

  formStatus.textContent = message;
  submitBtn.disabled = loading;
  submitBtn.classList.toggle('is-loading', loading);
}

function setupContactForm() {
  if (!contactForm || !formStatus || !submitBtn) return;

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const dict = translations[currentLang];

    if (contactForm.action.includes('TU_ENDPOINT')) {
      setFormState({ type: 'error', message: dict.formError, loading: false });
      return;
    }

    const formData = new FormData(contactForm);
    setFormState({ message: dict.formSending, loading: true });

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        setFormState({ type: 'success', message: dict.formSuccess, loading: false });
        contactForm.reset();
        if (subjectInput) subjectInput.value = getFormSubject(currentLang);
        if (languageInput) languageInput.value = currentLang;
      } else {
        setFormState({ type: 'error', message: dict.formError, loading: false });
      }
    } catch {
      setFormState({ type: 'error', message: dict.formError, loading: false });
    }
  });
}

function setupRevealAnimations() {
  const items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || !items.length) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupAutoHideNavbar() {
  const navbar = document.querySelector('.nav');
  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbar() {
    const currentScrollY = window.scrollY;

    navbar.classList.toggle('scrolled', currentScrollY > 20);

    if (currentScrollY <= 10) {
      navbar.classList.remove('nav-hidden');
      lastScrollY = currentScrollY;
      ticking = false;
      return;
    }

    const scrollingDown = currentScrollY > lastScrollY;
    const scrollDifference = Math.abs(currentScrollY - lastScrollY);

    if (scrollDifference < 10) {
      ticking = false;
      return;
    }

    navbar.classList.toggle('nav-hidden', scrollingDown);
    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  });
}

setupMenu();
setupLanguageSwitcher();
setupContactForm();
setupRevealAnimations();
setupAutoHideNavbar();
setLanguage(currentLang);
