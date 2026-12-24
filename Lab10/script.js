const btnBasic = document.getElementById('btnBasic');
const btnFull = document.getElementById('btnFull');
const btnSuede = document.getElementById('btnSuede');
const serviceInput = document.getElementById('serviceInput');

btnBasic.addEventListener('click', function () {
  serviceInput.value = 'Базова чистка – 300 грн';
});

btnFull.addEventListener('click', function () {
  serviceInput.value = 'Повне відновлення – 550 грн';
});

btnSuede.addEventListener('click', function () {
  serviceInput.value = 'Замша та нубук – 450 грн';
});

const orderForm = document.getElementById('orderForm');
const message = document.getElementById('message');

orderForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('nameInput').value;
  message.textContent = 'Дякуємо, ' + name + '! Вашу заявку прийнято.';
  orderForm.reset();
});
