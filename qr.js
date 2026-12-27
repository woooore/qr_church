(() => {
  const config = window.OFFERING_CONFIG;
  if (!config) return;

  const summaryEl = document.getElementById('qr-account-summary');
  const webUrlEl = document.getElementById('web-qr-url');
  const tossUrlEl = document.getElementById('toss-qr-url');
  const printBtnEl = document.getElementById('print-btn');

  if (summaryEl) {
    summaryEl.textContent = `${config.bankName} ${config.accountNumberFormatted} (${config.accountHolder})`;
  }

  if (webUrlEl) {
    webUrlEl.textContent = config.publicUrl;
  }

  if (tossUrlEl) {
    const params = new URLSearchParams({
      bank: config.tossBankParam,
      accountNo: config.accountNumber
    });
    tossUrlEl.textContent = `supertoss://send?${params.toString()}`;
  }

  if (printBtnEl) {
    printBtnEl.addEventListener('click', () => {
      window.print();
    });
  }
})();
