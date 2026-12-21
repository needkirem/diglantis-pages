const copy = {
  en: {
    first: 'Drill deeper.', second: 'Find treasure.',
    story: 'Drill through rock, collect treasure and keep an eye on your oxygen. A mysterious signal is coming from the bottom of the trench.',
    support: 'Support', privacy: 'Privacy Policy', terms: 'Terms of Use',
    notice: 'This page is still in the works.', close: 'Close', language: 'Language'
  },
  ru: {
    first: 'Бури глубже.', second: 'Находи сокровища.',
    story: 'Бури скалы, собирай сокровища и следи за запасом кислорода. Со дна впадины доносится загадочный сигнал.',
    support: 'Поддержка', privacy: 'Конфиденциальность', terms: 'Условия использования',
    notice: 'Мы ещё готовим эту страницу.', close: 'Закрыть', language: 'Язык'
  },
  cs: {
    first: 'Vrtej hlouběji.', second: 'Objevuj poklady.',
    story: 'Provrtej se skálou, sbírej poklady a hlídej si zásobu kyslíku. Ze dna příkopu se ozývá tajemný signál.',
    support: 'Podpora', privacy: 'Ochrana soukromí', terms: 'Podmínky použití',
    notice: 'Tuto stránku ještě připravujeme.', close: 'Zavřít', language: 'Jazyk'
  },
  pt: {
    first: 'Perfura mais fundo.', second: 'Encontra tesouros.',
    story: 'Perfura rochas, recolhe tesouros e vigia a tua reserva de oxigénio. Um sinal misterioso vem do fundo da fossa oceânica.',
    support: 'Apoio', privacy: 'Política de privacidade', terms: 'Termos de utilização',
    notice: 'Ainda estamos a preparar esta página.', close: 'Fechar', language: 'Idioma'
  },
  tr: {
    first: 'Daha derine kaz.', second: 'Hazineler bul.',
    story: 'Kayaları del, hazineleri topla ve oksijen seviyeni takip et. Okyanus çukurunun dibinden gizemli bir sinyal geliyor.',
    support: 'Destek', privacy: 'Gizlilik politikası', terms: 'Kullanım koşulları',
    notice: 'Bu sayfayı hazırlıyoruz.', close: 'Kapat', language: 'Dil'
  }
};

const select = document.querySelector('select');
const dialog = document.querySelector('dialog');
function translate(code) {
  document.documentElement.lang = code;
  select.value = code;
  select.setAttribute('aria-label', copy[code].language);
  document.querySelector('#lang').textContent = code.toUpperCase();
  document.querySelectorAll('[data-copy]').forEach(node => {
    node.textContent = copy[code][node.dataset.copy];
  });
}
const url = new URL(location.href);
const languages = [url.searchParams.get('lang'), ...navigator.languages];
translate(languages.map(tag => tag?.split('-')[0]).find(code => Object.hasOwn(copy, code)) || 'en');
select.addEventListener('change', () => {
  translate(select.value);
  url.searchParams.set('lang', select.value);
  history.replaceState(null, '', url);
});
document.querySelectorAll('nav button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#heading').textContent = button.textContent;
    dialog.showModal();
  });
});
dialog.addEventListener('click', event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
});
