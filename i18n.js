// Подписи меню и кнопок на двух языках
window.I18N = {
  en: {
    cats:{commercial:"Commercial",art:"Art",portrait:"Portrait",clips:"Music videos"}, types:{photo:"Photo",video:"Video"},
    n:(n,t)=>`${n} ${t}${n===1?"":"s"}`, title:(c,t)=>c==="Music videos"?c:`${c} ${t.toLowerCase()}`,
    tag:["Visual stories.","Creative vision."], explore:"Explore our work", next:"Next slide", contact:"Contact", about:"About", work:"Let’s work",
    selected:"Selected works", all:"All", choose:"Choose a section.", feed:"Feed", grid:"Grid", open:"Open", tell:"Tell me about your project.",
    cta:"Have a project in mind?", ctaText:"Let’s create something meaningful together.", contactUs:"Contact us",
    email:"Email", phone:"Phone", skip:"Skip to content", menu:"Menu", close:"Close", prev:"Previous", nextWork:"Next", home:"Kvitka Production, home",
    page:"Kvitka Production — Photography & Video"
  },
  uk: {
    cats:{commercial:"Комерція",art:"Арт",portrait:"Портрет",clips:"Кліпи"}, types:{photo:"Фото",video:"Відео"},
    n:(n,t)=>`${n} ${t==="photo"?"фото":"відео"}`, title:(c,t)=>c==="Кліпи"?c:`${c}, ${t.toLowerCase()}`,
    tag:["Візуальні історії.","Творче бачення."], explore:"Дивитися роботи", next:"Наступний слайд", contact:"Контакти", about:"Про мене", work:"Співпраця",
    selected:"Вибрані роботи", all:"Усі", choose:"Оберіть розділ.", feed:"Стрічка", grid:"Сітка", open:"Відкрити", tell:"Розкажіть про свій проєкт.",
    cta:"Маєте ідею проєкту?", ctaText:"Створімо разом щось особливе.", contactUs:"Зв’язатися",
    email:"Пошта", phone:"Телефон", skip:"До вмісту", menu:"Меню", close:"Закрити", prev:"Попередня", nextWork:"Наступна", home:"Kvitka Production, головна",
    page:"Kvitka Production — фото та відео"
  }
};
