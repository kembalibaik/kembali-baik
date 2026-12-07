// GANTI nomor berikut dengan nomor WhatsApp resmi komunitas.
// Gunakan kode negara tanpa tanda +, spasi, atau angka 0 di depan. Contoh Indonesia: 62812xxxxxxx
const WHATSAPP_NUMBER = '628XXXXXXXXXX';

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('registrationForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    'Assalamu’alaikum, saya ingin mendaftar di komunitas Kembali Baik.', '',
    `Nama: ${data.get('nama')}`,
    `Usia: ${data.get('usia')}`,
    `Jenis kelamin: ${data.get('gender')}`,
    `Domisili: ${data.get('domisili')}`,
    `WhatsApp: ${data.get('whatsapp')}`,
    `Program diminati: ${data.get('program')}`,
    `Cerita singkat: ${data.get('cerita') || '-'}`,
    '', 'Mohon informasi langkah selanjutnya. Terima kasih.'
  ].join('\n');
  const status = document.getElementById('formStatus');
  if (!/^62\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    status.textContent = 'Formulir sudah siap, tetapi nomor WhatsApp pengelola belum diatur. Silakan hubungi pengelola atau perbarui WHATSAPP_NUMBER di js/script.js.';
    return;
  }
  status.textContent = 'Membuka WhatsApp untuk mengirim pendaftaran…';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
