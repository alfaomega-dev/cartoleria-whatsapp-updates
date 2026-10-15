/* ==========================================================================
   PrintZap Landing Page - Interactive Logic & Calculators
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Calculator Logic
  const filesSlider = document.getElementById('filesSlider');
  const filesCountDisplay = document.getElementById('filesCountDisplay');
  const timeSavedDay = document.getElementById('timeSavedDay');
  const timeSavedMonth = document.getElementById('timeSavedMonth');
  const stressSaved = document.getElementById('stressSaved');

  if (filesSlider) {
    const updateCalculator = () => {
      const files = parseInt(filesSlider.value, 10);
      filesCountDisplay.textContent = files;

      // Un operatore impiega mediamente 2.5 minuti a gestire a mano un file su WhatsApp Web
      // (cerca la chat, salva con nome, seleziona cartella, apre Acrobat, stampa, risponde "è pronto").
      // Con PrintZap ci vogliono ~10 secondi.
      const minutesSavedPerDay = Math.round(files * 2.2);
      const hoursSavedPerDay = (minutesSavedPerDay / 60).toFixed(1);
      
      // Calcolo mensile (25 giorni lavorativi di cartoleria)
      const hoursSavedPerMonth = Math.round(hoursSavedPerDay * 25);

      if (minutesSavedPerDay >= 60) {
        timeSavedDay.textContent = `${hoursSavedPerDay} ore`;
      } else {
        timeSavedDay.textContent = `${minutesSavedPerDay} min`;
      }

      timeSavedMonth.textContent = `${hoursSavedPerMonth} ore`;

      if (files < 30) {
        stressSaved.textContent = "Basso";
      } else if (files < 70) {
        stressSaved.textContent = "Elevatissimo";
      } else {
        stressSaved.textContent = "Totale (Zero Caos)";
      }
    };

    filesSlider.addEventListener('input', updateCalculator);
    updateCalculator();
  }

  // 2. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 3. Simulated Live Mockup Animation
  const mockupRows = document.querySelectorAll('.mockup-table tbody tr');
  let activeIndex = 0;

  setInterval(() => {
    if (mockupRows.length > 0) {
      mockupRows.forEach(r => r.style.backgroundColor = 'transparent');
      const row = mockupRows[activeIndex % mockupRows.length];
      row.style.backgroundColor = 'rgba(56, 189, 248, 0.08)';
      row.style.transition = 'background-color 0.5s ease';
      activeIndex++;
    }
  }, 3500);

  // 4. WhatsApp Contact Generator
  const waContactBtns = document.querySelectorAll('.js-wa-contact');
  waContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = btn.getAttribute('data-phone') || '';
      const text = encodeURIComponent("Ciao! Ho visto il sito di PrintZap e vorrei informazioni per attivare una prova gratuita nella mia cartoleria.");
      const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
      window.open(url, '_blank');
    });
  });
});
