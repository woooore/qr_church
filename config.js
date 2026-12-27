// Church offering configuration
// Update these values when switching from the test account to the official church account.
window.OFFERING_CONFIG = {
  churchName: '온라인 헌금 안내',
  subtitle: '주보 QR 계좌이체',
  bankName: 'KB국민은행',
  // Bank name parameter used by the Toss deep link (e.g., '국민', '신한', '우리', '하나', '농협', '카카오뱅크', '토스뱅크')
  tossBankParam: '국민',
  // Digits only for deep links and clipboard auto-detection in banking apps
  accountNumber: '72960204113142',
  // Formatted display string
  accountNumberFormatted: '729602-04-113142',
  accountHolder: '테스트 계좌',
  // Optional: Paste a KakaoPay transfer link (https://qr.kakaopay.com/... or https://link.kakaopay.com/...)
  // Leave empty to hide the KakaoPay direct button.
  kakaoPayLink: '',
  // Public GitHub Pages URL encoded in the bulletin QR code
  publicUrl: 'https://woooore.github.io/qr_church/',
  // Quick amount presets in KRW
  presetAmounts: [10000, 30000, 50000, 100000],
  // Reference offering categories
  offeringTypes: ['주일헌금', '십일조', '감사헌금', '선교헌금']
};
