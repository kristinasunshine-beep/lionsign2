# BIOSPECTRA PWA R28 — ažuriranje ikonice

- **Originalni znak**: kvadrat, kružnica i neprekinuta vertikalna linija od gornje do donje ivice kvadrata.
- Znak je smanjen i centriran, sa ravnomerno raspoređenim praznim prostorom.
- Pozadina: topla, svetla **#F7F6F2**. Simbol: antracit **#171818**.
- Ažurirani su: `icons/` (pet datoteka), `manifest.webmanifest`, `index.html` (samo head deklaracije), `service-worker.js` (cache verzija), `README.md`.
- R28 ne menja izgled stranice, tekst, animaciju lampe niti PET stranicu.

## GitHub upload

Otpakujte ZIP. Za ažuriranje dovoljno je preneti sadržaj paketa za **update** u koren repozitorijuma: `index.html`, `manifest.webmanifest`, `service-worker.js` i `icons/`. Potvrdite commit na `main`. Nemojte uploadovati samo ZIP datoteku.

Nakon GitHub Pages objavljivanja: u Brave-u osvežite sajt, uklonite postojeću BIOSPECTRA prečicu/aplikaciju sa početnog ekrana i dodajte je ponovo. Android launcher može privremeno zadržati staru ikonicu.

**Brave oznaka:** mala narandžasta oznaka Brave nije deo naše slike. Ako je browser prikazuje uz prečicu, ne može se ukloniti promenom PNG-a. Za samostalnu PWA bez browser oznake Brave mora ponuditi instalaciju aplikacije (ne samo Create shortcut), što zavisi od verzije browsera i podrške uređaja.
