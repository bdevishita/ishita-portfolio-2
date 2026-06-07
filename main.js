const words = [
    { text: 'Hello' },
    { text: 'Bonjour' },
    { text: 'नमस्ते' },
    { text: 'こんにちは' },
    { text: 'Hola' },
    { text: 'வணக்கம்' },
    { text: 'Ciao' },
  ];

  const wordEl  = document.getElementById('word-el');
  const loader  = document.getElementById('loader');
  const main    = document.getElementById('main');

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  function wipeUp() {
    return new Promise(resolve => {
      const duration = 800;
      const start = performance.now();
      function ease(t) { return 1 - Math.pow(1 - t, 3); }
      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const e = ease(t);
        loader.style.transform = `translateY(-${e * 100}%)`;
        main.style.transform   = `translateY(${(1 - e) * 100}%)`;
        if (t < 1) requestAnimationFrame(tick);
        else { loader.style.display = 'none'; resolve(); }
      }
      requestAnimationFrame(tick);
    });
  }

  async function runLoader() {
    for (let i = 0; i < words.length; i++) {
      wordEl.textContent  = words[i].text;
          await wait(i === words.length - 1 ? 350 : 280);
    }
    await wipeUp();
  }

  runLoader();

  // About toggle
  const toggleBtns = document.querySelectorAll('.about-toggle');
  const views = document.querySelectorAll('.about-view');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.view;
      views.forEach(v => {
        v.classList.toggle('hidden', v.id !== 'view-' + target);
      });
    });
  });