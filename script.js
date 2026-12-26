let language = 'fa';
const langToggle = document.getElementById('langToggle');
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fa][data-en]').forEach(el => {
    const value = el.dataset[next];
    if (value && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') el.innerHTML = value;
  });
  langToggle.textContent = next === 'fa' ? 'EN' : 'فا';
}
langToggle.addEventListener('click', () => setLanguage(language === 'fa' ? 'en' : 'fa'));
const modal = document.getElementById('accountModal');
document.getElementById('openAccount').addEventListener('click', () => { modal.hidden = false; });
document.getElementById('closeAccount').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.hidden = true; });
const form = document.getElementById('orderForm');
const statusBox = document.getElementById('formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  statusBox.textContent = language === 'fa'
    ? 'این فقط پیش‌نمایش است؛ هنوز سفارشی برای مدیر سایت ارسال نشده است.'
    : 'Preview only: no order has been sent to the site owner.';
  form.reset();
});
