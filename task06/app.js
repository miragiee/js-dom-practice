const INPUT_NAME = document.querySelector('#name');
const INPUT_EMAIL = document.querySelector('#email');
const SEND_BTN = document.querySelector('.send');
const NOTIF = document.querySelector('.notif');
const DEFAULT_NOTIF_TEXT = 'Введите данные';

function validateForm() {
  const name = INPUT_NAME.value.trim();
  const email = INPUT_EMAIL.value.trim();
  const emailMask = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "") {
    updateNotif('Заполните все поля!', 'error');
    return;
  }

  if (!emailMask.test(email)) {
    updateNotif('Некорректный формат почты!', 'error');
    return;
  }

  updateNotif('Данные успешно отправлены!', 'success');
  
  INPUT_NAME.value = '';
  INPUT_EMAIL.value = '';

  setTimeout(() => {
    updateNotif(DEFAULT_NOTIF_TEXT, '');
  }, 3000);
}

function updateNotif(text, statusClass) {
  NOTIF.textContent = text;
  NOTIF.classList.remove('error', 'success');
  
  if (statusClass) {
    NOTIF.classList.add(statusClass);
  }
}

SEND_BTN.addEventListener('click', validateForm);

[INPUT_NAME, INPUT_EMAIL].forEach(input => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      validateForm();
    }
  });
});
