/**
 * Oziel Neves – Engenheiro de IA | Personal Site
 * main.js (padrão ivo-jr-site / techhub-site: vanilla JS puro, sem dependências)
 * Interações, animações e lógica de carregamento
 */

(function () {
  'use strict';

  /* ========================================================
     1. MOBILE MENU TOGGLE (idêntico ao ivo-jr-site)
     ======================================================== */
  var menuToggle = document.getElementById('menuToggle');
  var navLinks   = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var isActive = navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isActive));
    });

    // Fecha o menu ao clicar em qualquer link (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================
     2. NAVBAR – EFEITO DE SCROLL (adiciona classe .scrolled)
     ======================================================== */
  var navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ========================================================
     3. SCROLL-REVEAL (Intersection Observer)
        Adiciona .visible aos elementos com classe .reveal
        quando entram na viewport
     ======================================================== */
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && reveals.length > 0) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target); // dispara apenas uma vez
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: exibe todos imediatamente se IntersectionObserver não for suportado
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ========================================================
     4. SMOOTH SCROLL PARA ÂNCORAS INTERNAS
        (reforço para navegadores que não suportam CSS scroll-behavior)
     ======================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navbarHeight = navbar ? navbar.offsetHeight : 0;
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ========================================================
     5. ATUALIZAÇÃO DINÂMICA DO ANO NO FOOTER
        (mantém o copyright sempre atual)
     ======================================================== */
  var footerBottom = document.querySelector('.footer-bottom p');
  if (footerBottom) {
    var currentYear = new Date().getFullYear();
    footerBottom.innerHTML = footerBottom.innerHTML.replace(/\d{4}/, currentYear);
  }

})();