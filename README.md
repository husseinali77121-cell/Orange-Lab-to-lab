# Orange Lab price directory

A static site: one HTML page, one script, one stylesheet, and the catalogue as a
single encrypted file. It runs from GitHub Pages with no server and no build step.

Open the page, type the passphrase, and the browser decrypts the catalogue in
memory. Nothing is stored on a server and nothing readable is in the files: the
page, the script, the stylesheet and the ciphertext are all that is published.

## Files

- `index.html` - the page and the unlock screen.
- `app.js` - search, cards, the detail card, printing, the lock.
- `merge.js` - which names are one test. Every laboratory writes a test its own way; this file reduces a name to
  what is measured, so one test is one card. It also takes wrong expansions of an abbreviation off a row (SMA is
  spinal muscular atrophy; ASMA is an antibody; the SMA (Actin) stain is pathology).
- `update.html`, `update.js` - the price update, done in the browser on the owner's device.
- `style.css` - the design, including the print layout.
- `catalog.enc` - the catalogue: AES-256-GCM over gzip, key from PBKDF2-SHA256 at
  310,000 rounds with a fresh salt and IV on every build. `built` is the date of the prices.
- `cairo-arabic.woff2`, `cairo-latin.woff2` - the typeface, served from here so
  the page makes no request to any outside service.
- `tests/` - run with `npm install` then `npm test`. They use an invented catalogue.

## Rules of the card

- One test is one card with every laboratory on it, the cheapest first. A price is always shown with the code, sample
  and time of its own row; a laboratory that lists two forms (titre, another method...) gets two lines.
- Never joined: free and total, IgG and IgM, qualitative and quantitative, rapid and laboratory tests, serum and
  urine, AM and PM, activity and antigen. When in doubt the tests stay apart.
- A name that says neither qualitative nor quantitative has its own card, linked to the other two, because the lab
  did not say which one it sells. Where the plain name has one everyday meaning (HBsAg and HIV Ab are yes/no; HBs Ab,
  BHCG, ASO, Troponin I, Troponin T, alcohol and semen fructose are quantitative) it joins that kind: `MEANS` in `merge.js`.
- To join or part a name, add it to `merge.js` **and** to `tests/merge.test.js`.
- Public prices, old prices and lists two years old or more are marked, and public prices never set the lowest price
  when a lab-to-lab price exists.

## Everyday words

People also ask for "مخزون الحديد", "تجلط", "ايدز" or "Ca++". `SAY` in `merge.js` says which tests each of these words
means, in the order they are shown; one slipped letter is accepted. The page then says what it understood, so the word is
never taken for a different test in silence. To add a word, add it to `SAY` **and** to `tests/words.test.js`.

## Updating the prices

Open `update.html` on the site: open the catalogue with the passphrase, download the readable copy, edit it, choose the
edited file. The page refuses a broken file, says how many prices changed and points at strange ones, then gives a new
`catalog.enc` to upload over the old one. **The readable copy is private: keep a backup of it somewhere safe and never
put it in this repository** (`.gitignore` refuses it). Without that copy and without the passphrase the prices cannot be
recovered. The euro rate can be set in the same file: `"settings": {"eur_rate": 58.52, "eur_date": "2026-12-15"}`.

## What this protection is, and is not

The files are public. What protects them is that the catalogue is encrypted: without
the passphrase the file is noise. Anyone who has the passphrase can read everything,
and a static site cannot tell one reader from another - there are no per-user
accounts, no audit of who looked, and no way to revoke one person's access except by
changing the passphrase for everybody.

The passphrase is not kept by the page. For the open tab only, the derived key is kept so a reload does not ask again;
the lock button or 20 minutes without use removes it.

## Changing the passphrase

In `update.html`, step 4 takes a new passphrase. The old `catalog.enc` stays in the public git history, so whoever knows
the old passphrase can still open the old prices: a new passphrase protects new prices only.
