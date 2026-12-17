'use strict';
const button = document.querySelector('#lang');
const labels = [...document.querySelectorAll('[data-en]')].map(el => ({el, ta: el.textContent, en: el.dataset.en}));
button.hidden = false;
button.addEventListener('click', () => {
  const language = document.documentElement.lang === 'ta' ? 'en' : 'ta';
  document.documentElement.lang = language;
  for (const item of labels) item.el.textContent = item[language];
  button.textContent = language === 'ta' ? 'EN' : 'தமிழ்';
  button.lang = language === 'ta' ? 'en' : 'ta';
  button.setAttribute('aria-label', language === 'ta' ? 'Switch to English' : 'தமிழுக்கு மாற்று');
  document.title = language === 'ta' ? 'Antara · ஜாதகத்தின் நூல்' : 'Antara · The Book of the Sky';
});
