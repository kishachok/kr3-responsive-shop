// ===== Данные товаров для product.html и order.html =====
const PRODUCTS = {
  uno:   { title: 'Arduino Uno',   price: '500 ₽', img: 'ArduinoUno',
           desc: 'Классическая универсальная плата на базе микроконтроллера ATmega328P с тактовой частотой 16 МГц. Отлично подходит для обучения и первых проектов. Рекомендуемое напряжение питания: 7–12 В.',
           specs: [['Микроконтроллер','ATmega328P'],['Память','Flash 32 КБ, SRAM 2 КБ, EEPROM 1 КБ'],['Цифровые входы/выводы','14 (6 с ШИМ)'],['Аналоговые входы','6 (10 бит)'],['Интерфейсы','USB Type-B, ICSP, кнопка сброса']] },
  micro: { title: 'Arduino Micro', price: '636 ₽', img: 'ArduinoMicro',
           desc: 'Компактная плата с встроенным USB-контроллером ATmega32U4. Подходит для носимой электроники и HID-устройств.',
           specs: [['Микроконтроллер','ATmega32U4'],['Тактовая частота','16 МГц'],['Память','Flash 32 КБ, SRAM 2.5 КБ, EEPROM 1 КБ'],['Цифровые входы/выводы','20 (7 с ШИМ)'],['Аналоговые входы','12 (10 бит)'],['Интерфейсы','Micro-USB, ICSP']] },
  nano:  { title: 'Arduino Nano',  price: '631 ₽', img: 'ArduinoNano',
           desc: 'Ультракомпактная версия с теми же возможностями, что и Uno, но в форм-факторе для макетной платы.',
           specs: [['Микроконтроллер','ATmega328P'],['Тактовая частота','16 МГц'],['Память','Flash 32 КБ, SRAM 2 КБ, EEPROM 1 КБ'],['Цифровые входы/выводы','14 (6 с ШИМ)'],['Аналоговые входы','8 (10 бит)'],['Интерфейсы','Mini/Micro-USB']] },
};

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const key = params.get('product');
  const product = PRODUCTS[key] || PRODUCTS.uno;

  // ===== 1. Мобильное меню =====
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mainNav.classList.toggle('is-active');
    });
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mainNav.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // ===== 2. Мобильный фильтр каталога =====
  const filterToggle = document.querySelector('.catalog-filter__toggle');
  const filterContent = document.getElementById('filter-content');
  if (filterToggle && filterContent) {
    filterToggle.addEventListener('click', () => {
      const open = filterToggle.getAttribute('aria-expanded') === 'true';
      filterToggle.setAttribute('aria-expanded', String(!open));
      filterContent.classList.toggle('is-active');
    });
  }

  // ===== 3. Заполнение product.html =====
  if (document.getElementById('product-title')) {
    document.title = product.title + ' — Учебный магазин';
    document.getElementById('product-title').textContent = product.title;
    document.getElementById('crumb-name').textContent = product.title;
    document.getElementById('product-price').textContent = product.price;
    document.getElementById('product-desc').textContent = product.desc;
    const img = document.getElementById('product-img');
    img.src = 'images/' + product.img + '.jpg';
    img.srcset = 'images/' + product.img + '-480.jpg 480w, images/' + product.img + '-640.jpg 640w, images/' + product.img + '-960.jpg 960w';
    img.alt = 'Плата ' + product.title;
    document.getElementById('product-order-link').href = 'order.html?product=' + (key || 'uno');
    document.getElementById('specs-body').innerHTML = product.specs
      .map(([k, v]) => '<tr><th scope="row">' + k + '</th><td>' + v + '</td></tr>').join('');
  }

  // ===== 4. Подстановка товара в order.html =====
  const orderLabel = document.getElementById('order-product-label');
  if (orderLabel && key && PRODUCTS[key]) {
    document.getElementById('selected-product').value = product.title;
    orderLabel.textContent = 'Товар: ' + product.title + ' — ' + product.price;
  }

  // ===== 5. Валидация и отправка всех форм =====
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      Array.from(form.elements).forEach(el => { if (el.willValidate) el.removeAttribute('aria-invalid'); });
      if (!form.checkValidity()) {
        Array.from(form.elements).forEach(el => { if (el.willValidate && !el.checkValidity()) el.setAttribute('aria-invalid', 'true'); });
        form.reportValidity();
        return;
      }
      const success = form.parentElement.querySelector('.form-success');
      if (success) { success.hidden = false; form.hidden = true; }
      form.reset();
    });
  });
});