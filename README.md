# Orange Lab price directory

A static site: one HTML page, one script, one stylesheet, and the catalogue as a
single encrypted file. It runs from GitHub Pages with no server and no build step.

Open the page, type the passphrase, and the browser decrypts the catalogue in
memory. Nothing is stored on a server and nothing readable is in the files: the
page, the script, the stylesheet and the ciphertext are all that is published.

## Files

- `index.html` - the page and the unlock screen.
- `app.js` - search, grouping, cards, the detail card and printing.
- `style.css` - the design, including the print layout.
- `catalog.enc` - the catalogue: AES-256-GCM over gzip, key from PBKDF2-SHA256 at
  310,000 rounds with a fresh salt and IV on every build.
- `cairo-arabic.woff2`, `cairo-latin.woff2` - the typeface, served from here so
  the page makes no request to any outside service.

## What this protection is, and is not

The files are public. What protects them is that the catalogue is encrypted: without
the passphrase the file is noise. Anyone who has the passphrase can read everything,
and a static site cannot tell one reader from another - there are no per-user
accounts, no audit of who looked, and no way to revoke one person's access except by
changing the passphrase for everybody.

## Changing the passphrase

The plaintext catalogue is deliberately not in this repository, so the only way to
change the passphrase is to re-encrypt the existing ciphertext with a new key: decrypt
`catalog.enc` with the current passphrase, encrypt the same payload again with the new
one (fresh salt and IV), and only publish the result after it decrypts back to the
identical catalogue. Keep both passphrases in files or the environment, never in this
repository.
