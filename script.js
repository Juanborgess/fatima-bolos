/* --- MOSTRAR MENU (Mobile) --- */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Validar se as constantes existem */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* --- ESCONDER MENU --- */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/* --- REMOVER MENU MOBILE AO CLICAR NO LINK --- */
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // Quando clicar em qualquer link, removemos a classe show-menu
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/* --- MUDAR FUNDO DO HEADER AO SCROLLAR --- */
const scrollHeader = () =>{
    const header = document.getElementById('header')
    // Quando o scroll for maior que 50 viewport height, adiciona a classe scroll-header
    this.scrollY >= 50 ? header.classList.add('scroll-header') 
                       : header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)


/* --- SCROLL REVEAL ANIMATION (Animação ao Rolar) --- */
const revealElements = document.querySelectorAll('section, .popular__card, .menu__card, .testimonial__card');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100; // Distância do topo para ativar

    revealElements.forEach((element) => {
        // Adiciona a classe inicial se ainda não tiver
        if(!element.classList.contains('reveal-element')){
            element.classList.add('reveal-element');
        }

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active-reveal");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
// Ativa uma vez ao carregar para mostrar o topo
revealOnScroll();