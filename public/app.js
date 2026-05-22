(function () {
  const synth = window.speechSynthesis;
  const voiceSelect = document.getElementById('voiceSelect');
  const rateInput = document.getElementById('rate');
  const stopBtn = document.getElementById('stopBtn');
  let voices = [];

  function loadVoices() {
    voices = synth.getVoices();
    voiceSelect.innerHTML = '';
    const preferred = voices.filter(v => v.lang.startsWith('en'));
    const list = preferred.length ? preferred : voices;
    list.forEach((v, i) => {
      const opt = document.createElement('option');
      opt.value = voices.indexOf(v);
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.default) opt.selected = true;
      voiceSelect.appendChild(opt);
    });
    const saved = localStorage.getItem('aac.voice');
    if (saved !== null && voices[saved]) voiceSelect.value = saved;
  }

  loadVoices();
  if (typeof synth.onvoiceschanged !== 'undefined') {
    synth.onvoiceschanged = loadVoices;
  }

  voiceSelect.addEventListener('change', () => {
    localStorage.setItem('aac.voice', voiceSelect.value);
  });

  const savedRate = localStorage.getItem('aac.rate');
  if (savedRate) rateInput.value = savedRate;
  rateInput.addEventListener('change', () => {
    localStorage.setItem('aac.rate', rateInput.value);
  });

  function speak(text) {
    if (!text) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const idx = parseInt(voiceSelect.value, 10);
    if (!isNaN(idx) && voices[idx]) u.voice = voices[idx];
    u.rate = parseFloat(rateInput.value) || 1;
    u.pitch = 1;
    u.volume = 1;
    synth.speak(u);
  }

  stopBtn.addEventListener('click', () => synth.cancel());

  document.querySelectorAll('.tile').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-say');
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 200);
      speak(text);
    });
  });

  // Prime speech synthesis on first user gesture (mobile browsers)
  document.body.addEventListener('touchstart', function prime() {
    const u = new SpeechSynthesisUtterance('');
    synth.speak(u);
    document.body.removeEventListener('touchstart', prime);
  }, { once: true });
})();
