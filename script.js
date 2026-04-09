// Simple client-side logic for the fundraiser page
(function(){
  const GOAL = 20000;
  let collected = 6200;

  const collectedEl = document.getElementById('collectedValue');
  const progressInner = document.getElementById('progressInner');
  const progressPercent = document.getElementById('progressPercent');
  const statLeft = document.getElementById('statLeft');

  const donationInput = document.getElementById('donationInput');
  const donateBtn = document.getElementById('donateBtn');

  function format(n){
    return n.toLocaleString('ru-RU');
  }

  function updateUI(){
    collectedEl.textContent = format(collected);
    const percent = Math.min(100, (collected / GOAL) * 100);
    progressInner.style.width = percent.toFixed(2) + '%';
    progressPercent.textContent = percent.toFixed(1) + ' %';
    statLeft.textContent = format(Math.max(0, GOAL - collected)) + ' ₪';
  }

  donateBtn.addEventListener('click', function(){
    const amount = Math.max(0, Math.floor(Number(donationInput.value) || 0));
    if(!amount) return alert('Введите сумму пожертвования');
    collected = Math.min(GOAL, collected + amount);
    updateUI();
    // NOTE: this is a demo. Integrate with real payment provider to process money.
  });

  // init
  updateUI();
})();
