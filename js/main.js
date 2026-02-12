// main.js - comportamento: idioma, tema, conteúdo dinâmico e geração de cards

// Dicionário de traduções
const translations = {
  pt: {
    heroTitle: "Dev • Cibersecurity • Programador",
    heroLocation: "23 anos • Estação, RS",
    heroDesc: "Dev + Cibersecurity. Programador focado em automação, ferramentas de pentest e soluções práticas para segurança.",
    aboutTitle: "Sobre",
    aboutDesc: "Olá, me chamo Victor Gabriel Amaral Faccio, mais conhecido como Gabriel Dev, Desenvolvedor com foco em segurança (cibersecurity) e automação. Trabalho com Python, ferramentas de pentest, e desenvolvimento de soluções escaláveis para análise e automação. Entrego código limpo, ferramentas confiáveis e soluções orientadas a resultados.",
    projectsTitle: "Projetos",
    projectButton: "Ver no GitHub",
    experienceTitle: "Experiência",
    experienceExp1: "Red Team & Recon",
    experienceExpDesc1: "Reconhecimento ofensivo, análise de superfície de ataque e identificação de vetores.",
    experienceExp2: "Desenvolvimento de Ferramentas",
    experienceExpDesc2: "PortScan, ICMP, Web Crawler, BruteForce e ferramentas internas.",
    experienceExp3: "Automação e Python",
    experienceExpDesc3: "Soluções em Python para automação, extração e GUIs com foco em performance.",
    testimonialsTitle: "Depoimentos",
    contactTitle: "Contato",
    emailLabel: "E-mail:",
    locationLabel: "Localização:",
    footerText: "© YEAR Gabriel Dev — Developer & Pentester",
    viewProjects: "Ver Projetos",
    contactProfessional: "Contato Profissional",
    projects: [
      { title: "PortScan", tag: ["Python","Pentest","Redes"], icon:"🔍", desc:"Scan otimizado com fingerprinting e detecção de serviços.", url:"https://github.com/gabrielgaucho02" },
      { title: "Web Crawler", tag: ["Python","Automação","Recon"], icon:"🕸️", desc:"Crawler avançado com execução de JS e extração completa de links.", url:"https://github.com/gabrielgaucho02" },
      { title: "BruteForce", tag: ["Pentest","Automação"], icon:"⚡", desc:"Framework modular para testes controlados (uso ético e autorizado).", url:"https://github.com/gabrielgaucho02" },
      { title: "ICMP Tool", tag: ["Redes","Performance"], icon:"📡", desc:"Descoberta de hosts de alta velocidade e análise de disponibilidade.", url:"https://github.com/gabrielgaucho02" },
      { title: "SAAS - PromptGen IA", tag: ["SaaS","AI","Produtividade"], icon:"🤖", desc:"Gerador de prompts IA para criação de apps, sites e designs.", url:"https://github.com/gabrielgaucho02" }
    ]
    ,
    testimonials: [
      { text: "Gabriel é um desenvolvedor excepcional com habilidades sólidas em segurança. Entrega trabalho de qualidade e se destaca em pentest.", name: "João Carlos", role: "Tech Lead • Startup", avatar: "assets/images/techlead.png" },
      { text: "Trabalhar com o Gabriel foi incrível. Código limpo, soluções eficientes e muita dedicação. Superou minhas expectativas completamente.", name: "Marina Pereira", role: "Tech Company", avatar: "assets/images/techcompany.png" },
      { text: "Gabriel demonstrou profundo conhecimento em ferramentas de pentest. Muito técnico, profissional e resultado-orientado. Recomendo!", name: "Roberto Henrique", role: "Security Manager", avatar: "assets/images/securitymanager.png" },
      { text: "Entrega rápida, comunicação clara e soluções bem pensadas. Gabriel é um profissional que se importa com o resultado final.", name: "Ana Silva", role: "Project Manager", avatar: "assets/images/projectmanager.png" }
    ]
  },
  en: {
    heroTitle: "Developer & Pentester",
    heroLocation: "23 years old • Estação, RS",
    heroDesc: "Full-stack developer focused on security, automation and tools for pentesting. Python-driven solutions with a focus on performance and reliability.",
    aboutTitle: "About",
    aboutDesc: "Full-stack developer with a focus on cybersecurity and automation. I work with Python, pentesting tools, and scalable solutions for analysis and automation. I deliver clean code, reliable tools and results-oriented solutions.",
    projectsTitle: "Projects",
    projectButton: "View on GitHub",
    experienceTitle: "Experience",
    experienceExp1: "Red Team & Recon",
    experienceExpDesc1: "Offensive reconnaissance, attack surface analysis and vector identification.",
    experienceExp2: "Tool Development",
    experienceExpDesc2: "PortScan, ICMP, Web Crawler, BruteForce and internal tools.",
    experienceExp3: "Automation & Python",
    experienceExpDesc3: "Python solutions for automation, extraction and GUIs with focus on performance.",
    testimonialsTitle: "Testimonials",
    contactTitle: "Contact",
    emailLabel: "E-mail:",
    locationLabel: "Location:",
    footerText: "© YEAR Gabriel Dev — Developer & Pentester",
    viewProjects: "View Projects",
    contactProfessional: "Professional Contact",
    projects: [
      { title: "PortScan", tag: ["Python","Pentest","Networks"], icon:"🔍", desc:"Optimized scan with fingerprinting and service detection.", url:"https://github.com/gabrielgaucho02" },
      { title: "Web Crawler", tag: ["Python","Automation","Recon"], icon:"🕸️", desc:"Advanced crawler with JS execution and complete link extraction.", url:"https://github.com/gabrielgaucho02" },
      { title: "BruteForce", tag: ["Pentest","Automation"], icon:"⚡", desc:"Modular framework for controlled testing (ethical use only).", url:"https://github.com/gabrielgaucho02" },
      { title: "ICMP Tool", tag: ["Networks","Performance"], icon:"📡", desc:"High-speed host discovery and availability analysis.", url:"https://github.com/gabrielgaucho02" },
      { title: "SAAS - PromptGen AI", tag: ["SaaS","AI","Productivity"], icon:"🤖", desc:"AI prompt generator for creating apps, websites and designs.", url:"https://github.com/gabrielgaucho02" }
    ]
    ,
    testimonials: [
      { text: "Gabriel is an exceptional developer with strong security skills. Delivers high-quality work and stands out in pentesting.", name: "João Carlos", role: "Tech Lead • Startup", avatar: "assets/images/techlead.png" },
      { text: "Working with Gabriel was amazing. Clean code, efficient solutions and lots of dedication. He exceeded my expectations completely.", name: "Marina Pereira", role: "CTO • Tech Company", avatar: "assets/images/techcompany.png" },
      { text: "Gabriel demonstrated deep knowledge in pentesting tools. Very technical, professional and results-oriented. I recommend him!", name: "Roberto Henrique", role: "Security Manager", avatar: "assets/images/securitymanager.png" },
      { text: "Fast delivery, clear communication and well-thought solutions. Gabriel is a professional who cares about the final result.", name: "Ana Silva", role: "Project Manager", avatar: "assets/images/projectmanager.png" }
    ]
  }
};

const aboutEl = document.getElementById('aboutText');
const heroDescEl = document.getElementById('heroDesc');
const projGrid = document.getElementById('projectsGrid');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');

function buildProjects(currentLang = 'pt'){
  projGrid.innerHTML = '';
  const projectsList = translations[currentLang].projects;
  const buttonText = translations[currentLang].projectButton;
  const firstFour = projectsList.slice(0,4);
  firstFour.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.style.animation = `fadeUp .5s ease ${(i*80)}ms both`;
    card.innerHTML = `
      <div class="project-icon">${p.icon}</div>
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="project-tags">${p.tag.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
      <a href="${p.url}" target="_blank" rel="noopener" class="project-link">${buttonText} →</a>
    `;
    projGrid.appendChild(card);
  });
  projectsList.slice(4).forEach((p)=>{
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-icon">${p.icon}</div>
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="project-tags">${p.tag.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
      <a href="${p.url}" target="_blank" rel="noopener" class="project-link">${buttonText} →</a>
    `;
    projGrid.appendChild(card);
  });
}

function buildTestimonials(currentLang = 'pt'){
  const grid = document.querySelector('.testimonials-grid');
  if(!grid) return;
  grid.innerHTML = '';
  const items = translations[currentLang].testimonials || [];
  items.forEach((it, i) => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.style.animation = `fadeUp .5s ease ${(i*80)}ms both`;
    card.innerHTML = `
      <div class="testimonial-text">${it.text}</div>
      <div class="testimonial-author">
        <div class="testimonial-avatar"><img src="${it.avatar}" alt="${it.name}"></div>
        <div class="testimonial-info">
          <div class="testimonial-name">${it.name}</div>
          <div class="testimonial-role">${it.role}</div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// animations keyframes injection (small)
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeUp { from {opacity:0; transform: translateY(12px)} to {opacity:1; transform: translateY(0)} }
`;
document.head.appendChild(style);

// Function to update all content based on language
function updateLanguage(lang){
  const t = translations[lang];
  
  // Update hero section
  document.getElementById('heroTitle').textContent = t.heroTitle;
  document.getElementById('heroLocation').textContent = t.heroLocation;
  heroDescEl.textContent = t.heroDesc;
  
  // Update about section
  const aboutTitle = document.querySelector('[id="about"] .section-title');
  if(aboutTitle) aboutTitle.textContent = t.aboutTitle;
  aboutEl.textContent = t.aboutDesc;
  
  // Update projects section
  const projectsTitle = document.querySelector('[id="projects"] .section-title');
  if(projectsTitle) projectsTitle.textContent = t.projectsTitle;
  buildProjects(lang);
  
  // Update experience section
  const experienceTitle = document.querySelector('[id="experience"] .section-title');
  if(experienceTitle) experienceTitle.textContent = t.experienceTitle;
  
  const expCards = document.querySelectorAll('.experience-card');
  if(expCards[0]) expCards[0].innerHTML = `<h3>${t.experienceExp1}</h3><p>${t.experienceExpDesc1}</p>`;
  if(expCards[1]) expCards[1].innerHTML = `<h3>${t.experienceExp2}</h3><p>${t.experienceExpDesc2}</p>`;
  if(expCards[2]) expCards[2].innerHTML = `<h3>${t.experienceExp3}</h3><p>${t.experienceExpDesc3}</p>`;
  
  // Update testimonials section
  const testimonialsTitle = document.querySelector('[id="testimonials"] .section-title');
  if(testimonialsTitle) testimonialsTitle.textContent = t.testimonialsTitle;
  // rebuild testimonial cards
  buildTestimonials(lang);
  
  // Update contact section
  const contactTitle = document.querySelector('[id="contact"] .section-title');
  if(contactTitle) contactTitle.textContent = t.contactTitle;
  
  // Update buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    if(btn.textContent.includes('Projects') || btn.textContent.includes('Projetos')) btn.textContent = t.viewProjects;
    if(btn.textContent.includes('Contact') || btn.textContent.includes('Contato')) btn.textContent = t.contactProfessional;
  });
}

// Initial content load
let lang = localStorage.getItem('lang') || 'pt';
langToggle.textContent = lang.toUpperCase();
updateLanguage(lang);
document.getElementById('footerYear').textContent = new Date().getFullYear();

// language toggle
langToggle.addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  langToggle.textContent = lang.toUpperCase();
  updateLanguage(lang);
});

// theme toggle
let theme = localStorage.getItem('theme') || 'dark';
document.body.setAttribute('data-theme', theme);
themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
});

// small helper: if image missing, use emoji fallback
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.onerror = () => {
    const parent = profileImg.parentElement;
    profileImg.remove();
    parent.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px">👨‍💻</div>';
  };
}

// accessibility: ensure buttons focus visible
document.addEventListener('keydown', (e)=> {
  if(e.key === 'Tab') document.body.classList.add('show-focus');
});

// Cyber interactive effects
document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  document.documentElement.style.setProperty('--cursor-x', x);
  document.documentElement.style.setProperty('--cursor-y', y);
});

// Add glow effect ao entrar em cards
const cards = document.querySelectorAll('.project-card, .experience-card, .testimonial-card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.animation = 'none';
    setTimeout(() => {
      card.style.animation = '';
    }, 10);
  });
});

// Smooth scroll spy para seções
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href').slice(1) === current){
      link.classList.add('active');
    }
  });
});

// expose for future
window.app = { buildProjects, updateLanguage };
