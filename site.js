const labels = {
  "en": [
    "Contact support",
    "Topic",
    "Game support",
    "Bug report",
    "Privacy and data requests",
    "Reply email",
    "Message",
    "Send message",
    "Sending…",
    "Message submitted. Thank you!",
    "Could not confirm submission. Please try again later.",
    "Formspree will forward your email, topic and message to Diglantis support. Leave out passwords, full logs and sensitive details.",
    "Privacy Policy"
  ],
  "ru": [
    "Связаться с поддержкой",
    "Тема",
    "Помощь с игрой",
    "Ошибка в игре",
    "Конфиденциальность и данные",
    "Почта для ответа",
    "Сообщение",
    "Отправить",
    "Отправляем…",
    "Сообщение отправлено. Спасибо!",
    "Не удалось подтвердить отправку. Попробуй позже.",
    "Formspree передаст почту, тему и сообщение поддержке Diglantis. Не указывай пароли, полные журналы и конфиденциальные сведения.",
    "Политика конфиденциальности"
  ],
  "cs": [
    "Kontaktovat podporu",
    "Téma",
    "Pomoc se hrou",
    "Hlášení chyby",
    "Soukromí a osobní údaje",
    "E-mail pro odpověď",
    "Zpráva",
    "Odeslat",
    "Odesílání…",
    "Zpráva byla odeslána. Děkujeme!",
    "Odeslání se nepodařilo potvrdit. Zkus to později.",
    "Formspree předá e-mail, téma a zprávu podpoře Diglantis. Vynech hesla, úplné protokoly a citlivé údaje.",
    "Ochrana soukromí"
  ],
  "pt": [
    "Contactar o apoio",
    "Assunto",
    "Ajuda com o jogo",
    "Comunicar um erro",
    "Privacidade e dados",
    "E-mail para resposta",
    "Mensagem",
    "Enviar mensagem",
    "A enviar…",
    "Mensagem enviada. Obrigado!",
    "Não foi possível confirmar o envio. Tenta novamente mais tarde.",
    "O Formspree envia o e-mail, o assunto e a mensagem ao apoio do Diglantis. Não incluas palavras-passe, registos completos ou dados sensíveis.",
    "Política de privacidade"
  ],
  "tr": [
    "Destekle iletişime geç",
    "Konu",
    "Oyun yardımı",
    "Hata bildirimi",
    "Gizlilik ve veri talepleri",
    "Yanıt için e-posta",
    "Mesaj",
    "Mesaj gönder",
    "Gönderiliyor…",
    "Mesaj gönderildi. Teşekkürler!",
    "Gönderim doğrulanamadı. Daha sonra tekrar dene.",
    "Formspree e-posta adresini, konuyu ve mesajı Diglantis destek ekibine iletir. Şifreleri, tam günlükleri ve hassas bilgileri paylaşma.",
    "Gizlilik politikası"
  ]
};

const form = document.getElementById('contact');
let statusKey;
function updateContact(code) {
  if (!form) return;
  form.querySelectorAll('[data-label]').forEach(node => {
    node.textContent = labels[code][node.dataset.label];
  });
  form.querySelector('[role=status]').textContent = statusKey ? labels[code][statusKey] : '';
}

if (form) {
  const submit = form.querySelector('button');
  if (new URLSearchParams(location.search).get('topic') === 'privacy') {
    form.elements.subject.selectedIndex = 2;
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    if (!form.elements.message.value.trim()) {
      form.elements.message.value = '';
      form.reportValidity();
      return;
    }
    const body = new FormData(form);
    const controls = [...form.elements];
    controls.forEach(control => control.disabled = true);
    statusKey = 8;
    updateContact(document.documentElement.lang);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body, headers: {Accept: 'application/json'}, signal: controller.signal
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      statusKey = 9;
    } catch {
      statusKey = 10;
    } finally {
      clearTimeout(timeout);
      controls.forEach(control => control.disabled = false);
      updateContact(document.documentElement.lang);
    }
  });
  form.addEventListener('input', () => {
    statusKey = null;
    form.querySelector('[role=status]').textContent = '';
  });
}

const copy = {
  en: {
    first: 'Drill deeper.', second: 'Find treasure.',
    story: 'Drill through rock, collect treasure and keep an eye on your oxygen. A mysterious signal is coming from the bottom of the trench.',
    support: 'Support', privacy: 'Privacy Policy', terms: 'Terms of Use',
    language: 'Language'
  },
  ru: {
    first: 'Бури глубже.', second: 'Находи сокровища.',
    story: 'Бури скалы, собирай сокровища и следи за запасом кислорода. Со дна впадины доносится загадочный сигнал.',
    support: 'Поддержка', privacy: 'Конфиденциальность', terms: 'Условия использования',
    language: 'Язык'
  },
  cs: {
    first: 'Vrtej hlouběji.', second: 'Objevuj poklady.',
    story: 'Provrtej se skálou, sbírej poklady a hlídej si zásobu kyslíku. Ze dna příkopu se ozývá tajemný signál.',
    support: 'Podpora', privacy: 'Ochrana soukromí', terms: 'Podmínky použití',
    language: 'Jazyk'
  },
  pt: {
    first: 'Perfura mais fundo.', second: 'Encontra tesouros.',
    story: 'Perfura rochas, recolhe tesouros e vigia a tua reserva de oxigénio. Um sinal misterioso vem do fundo da fossa oceânica.',
    support: 'Apoio', privacy: 'Política de privacidade', terms: 'Termos de utilização',
    language: 'Idioma'
  },
  tr: {
    first: 'Daha derine kaz.', second: 'Hazineler bul.',
    story: 'Kayaları del, hazineleri topla ve oksijen seviyeni takip et. Okyanus çukurunun dibinden gizemli bir sinyal geliyor.',
    support: 'Destek', privacy: 'Gizlilik politikası', terms: 'Kullanım koşulları',
    language: 'Dil'
  }
};

const select = document.querySelector('select');
const sections = document.querySelectorAll('article[lang]');
const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="https:"])');
function translate(code) {
  document.documentElement.lang = code;
  sections.forEach(section => {
    section.hidden = section.lang !== code;
    if (!section.hidden) document.title = section.querySelector('h1').textContent + ' · Diglantis';
  });
  links.forEach(link => {
    const target = new URL(link.href);
    target.searchParams.set('lang', code);
    link.href = target;
  });
  updateContact(code);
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
