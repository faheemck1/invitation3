const openButton = document.getElementById('openButton');
const opening = document.getElementById('opening');
const invitation = document.getElementById('invitation');
openButton.addEventListener('click', () => {
  opening.classList.add('closed');
  invitation.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'auto';
  setTimeout(() => opening.remove(), 950);
});

// Countdown to 3 January 2027, 11:00 AM (India Standard Time).
const eventDate = new Date('2027-01-03T11:00:00+05:30').getTime();
function updateCountdown() {
  let remaining = Math.max(0, eventDate - Date.now());
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000); remaining %= 60000;
  const seconds = Math.floor(remaining / 1000);
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown(); setInterval(updateCountdown, 1000);

// Scratch-card canvas: works with mouse, touch and stylus.
const canvas = document.getElementById('scratchCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
let drawing = false, scratched = false;
function setupScratch() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  gradient.addColorStop(0, '#762638'); gradient.addColorStop(1, '#4b101c');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, rect.width, rect.height);
  ctx.fillStyle = '#f2dfbd'; ctx.textAlign = 'center';
  ctx.font = '15px Georgia'; ctx.fillText('✧  SCRATCH HERE  ✧', rect.width / 2, rect.height / 2 + 5);
  ctx.globalCompositeOperation = 'destination-out';
}
function pointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}
function scratch(event) {
  if (!drawing) return;
  const p = pointFromEvent(event);
  ctx.beginPath(); ctx.arc(p.x, p.y, 19, 0, Math.PI * 2); ctx.fill();
  if (!scratched) {
    scratched = true;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 40) transparent++;
    if (transparent / (pixels.length / 4) > 0.42) canvas.style.opacity = '0';
  }
}
canvas.addEventListener('pointerdown', e => { drawing = true; canvas.setPointerCapture(e.pointerId); scratch(e); });
canvas.addEventListener('pointermove', scratch);
canvas.addEventListener('pointerup', () => drawing = false);
canvas.addEventListener('pointercancel', () => drawing = false);
setupScratch();
window.addEventListener('resize', () => { if (canvas.style.opacity !== '0') setupScratch(); });

// Download a calendar invitation (.ics) without requiring a backend.
document.getElementById('calendarButton').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Farhana and Sufail//Nikah Invitation//EN','CALSCALE:GREGORIAN',
    'BEGIN:VEVENT','UID:farhana-sufail-nikah-20270103@example.com','DTSTAMP:20261210T000000Z',
    'DTSTART:20270103T053000Z','DTEND:20270103T063000Z','SUMMARY:Nikah Ceremony - Farhana & Sufail',
    'LOCATION:Kuyyalil House','DESCRIPTION:You are warmly invited to the Nikah ceremony of Farhana and Sufail.',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = 'Farhana-and-Sufail-Nikah.ics'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
});
