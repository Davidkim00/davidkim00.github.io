(() => {
  function setupEmailCopy() {
    const button = document.getElementById('copy-email');
    const status = document.getElementById('copy-email-status');
    if (!button || !status || button.dataset.copyReady) return;
    button.dataset.copyReady = 'true';
    let resetTimer;
    button.addEventListener('click', async () => {
      clearTimeout(resetTimer);
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText('davidkim29625@gmail.com');
        status.textContent = 'Copied!';
        resetTimer = setTimeout(() => { status.textContent = ''; }, 4000);
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(button);
        selection?.removeAllRanges();
        selection?.addRange(range);
        status.textContent = 'Select and copy the email address manually.';
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupEmailCopy, { once: true });
  } else {
    setupEmailCopy();
  }
})();
