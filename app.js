(() => {
  const config = window.OFFERING_CONFIG;
  if (!config) return;

  const churchNameEl = document.getElementById('church-name');
  const subtitleEl = document.getElementById('page-subtitle');
  const bankNameEl = document.getElementById('bank-name');
  const accountNumberEl = document.getElementById('account-number');
  const accountHolderEl = document.getElementById('account-holder');
  const presetGridEl = document.getElementById('preset-grid');
  const amountInputEl = document.getElementById('amount-input');
  const transferFormEl = document.getElementById('transfer-form');
  const tossSendBtnEl = document.getElementById('toss-send-btn');
  const kakaoPayBtnEl = document.getElementById('kakaopay-send-btn');
  const copyBtnEl = document.getElementById('copy-account-btn');
  const offeringTypeTagsEl = document.getElementById('offering-type-tags');
  const toastEl = document.getElementById('status-toast');

  let selectedAmount = 0;
  let toastTimer = null;

  function formatKRW(value) {
    return value.toLocaleString('ko-KR');
  }

  function parseDigits(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    if (!digits) return 0;
    const parsed = Number.parseInt(digits, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function buildTossUrl(amount) {
    const params = new URLSearchParams({
      bank: config.tossBankParam,
      accountNo: config.accountNumber
    });
    if (amount > 0) {
      params.set('amount', String(amount));
    }
    return `supertoss://send?${params.toString()}`;
  }

  function updateTossButtonLabel() {
    if (!tossSendBtnEl) return;
    const labelSpan = tossSendBtnEl.querySelector('span');
    if (!labelSpan) return;
    if (selectedAmount > 0) {
      labelSpan.textContent = `토스로 ${formatKRW(selectedAmount)}원 송금하기`;
    } else {
      labelSpan.textContent = '토스로 바로 송금하기';
    }
  }

  function syncPresetPressedState() {
    if (!presetGridEl) return;
    const buttons = presetGridEl.querySelectorAll('button[data-amount]');
    buttons.forEach((btn) => {
      const btnAmount = Number.parseInt(btn.dataset.amount || '0', 10);
      btn.setAttribute('aria-pressed', String(btnAmount === selectedAmount && selectedAmount > 0));
    });
  }

  async function copyAccountNumber() {
    const textToCopy = config.accountNumber;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = textToCopy;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      showToast('계좌번호가 복사되었습니다. 은행 앱에서 붙여넣기 해주세요.');
    } catch {
      showToast(`계좌번호를 직접 복사해주세요: ${config.accountNumberFormatted}`);
    }
  }

  function renderInitialState() {
    if (churchNameEl) churchNameEl.textContent = config.churchName;
    if (subtitleEl) subtitleEl.textContent = config.subtitle;
    if (bankNameEl) bankNameEl.textContent = config.bankName;
    if (accountNumberEl) accountNumberEl.textContent = config.accountNumberFormatted;
    if (accountHolderEl) accountHolderEl.textContent = config.accountHolder;

    if (kakaoPayBtnEl && config.kakaoPayLink) {
      kakaoPayBtnEl.href = config.kakaoPayLink;
      kakaoPayBtnEl.hidden = false;
    }

    if (presetGridEl && Array.isArray(config.presetAmounts)) {
      config.presetAmounts.forEach((amount) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'preset-btn';
        button.dataset.amount = String(amount);
        button.setAttribute('aria-pressed', 'false');
        button.textContent = `${formatKRW(amount / 10000)}만원`;
        button.addEventListener('click', () => {
          if (selectedAmount === amount) {
            selectedAmount = 0;
            if (amountInputEl) amountInputEl.value = '';
          } else {
            selectedAmount = amount;
            if (amountInputEl) amountInputEl.value = formatKRW(amount);
          }
          syncPresetPressedState();
          updateTossButtonLabel();
        });
        presetGridEl.appendChild(button);
      });
    }

    if (offeringTypeTagsEl && Array.isArray(config.offeringTypes)) {
      config.offeringTypes.forEach((label) => {
        const span = document.createElement('span');
        span.className = 'tag-chip';
        span.textContent = label;
        offeringTypeTagsEl.appendChild(span);
      });
    }

    updateTossButtonLabel();
  }

  if (amountInputEl) {
    amountInputEl.addEventListener('input', () => {
      selectedAmount = parseDigits(amountInputEl.value);
      amountInputEl.value = selectedAmount > 0 ? formatKRW(selectedAmount) : '';
      syncPresetPressedState();
      updateTossButtonLabel();
    });
  }

  if (copyBtnEl) {
    copyBtnEl.addEventListener('click', copyAccountNumber);
  }

  if (transferFormEl) {
    transferFormEl.addEventListener('submit', (event) => {
      event.preventDefault();
      const tossUrl = buildTossUrl(selectedAmount);
      window.location.href = tossUrl;
    });
  }

  renderInitialState();
})();
