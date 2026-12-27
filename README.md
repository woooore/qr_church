# Church Bulletin Offering QR

Static mobile web app and printable QR code assets for church bulletin bank transfers.

## Current Test Account

- **Bank**: KB Kookmin Bank (`KB국민은행`)
- **Account Number**: `729602-04-113142` (`72960204113142`)

Update `config.js` when switching to the official church account, then regenerate the QR code images if the Toss direct QR is used.

## Files

- `index.html`: Mobile offering landing page (Toss 1-tap deep link, optional amount presets, 1-tap account copy for KakaoBank and Korean banking apps)
- `qr.html`: Printable QR download page for bulletin editors
- `config.js`: Central configuration for bank name, account number, account holder, and optional KakaoPay link
- `styles.css`: Mobile-first accessible stylesheet with print support
- `app.js` / `qr.js`: Client-side behavior
- `assets/qr-offering.png`: Recommended bulletin QR pointing to `https://woooore.github.io/qr_church/`
- `assets/qr-toss-direct.png`: Direct Toss deep link QR (`supertoss://send?bank=%EA%B5%AD%EB%AF%BC&accountNo=72960204113142`)

## GitHub Pages Deployment

1. Open the repository on GitHub (`https://github.com/woooore/qr_church`).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then click **Save**.
5. Once deployed, the offering page is live at `https://woooore.github.io/qr_church/` and the printable QR page at `https://woooore.github.io/qr_church/qr.html`.

## Bank App Deep Link Notes

- **Toss**: Supports public URL scheme `supertoss://send?bank=...&accountNo=...&amount=...`, opening the transfer screen with bank, account number, and optional amount prefilled.
- **KakaoPay**: Does not support arbitrary bank account parameters via public URL schemes. If you have an official KakaoPay transfer link (`https://qr.kakaopay.com/...` or `https://link.kakaopay.com/...`), set `kakaoPayLink` in `config.js` to display a dedicated KakaoPay button.
- **KakaoBank / KB / Shinhan / Woori / Hana / NH**: Security policies block external deep links from prefilling third-party bank account transfers. Users can tap **Copy Account Number** and paste it directly into their banking app.
