# Bhoomi Mitra · భూమి మిత్ర

A Telugu and English guide to Telangana property services. It helps people prepare for a search and opens the relevant government service in a new tab. Users enter their details on the official site. This project is independent of the government.

## Run the web app

Use Node.js 24 and pnpm 11. From the project root, run the following commands once you have the application branch checked out.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. No API keys or database are required.

## Read a saved EC

Choose **Read EC PDF** on the homepage or EC guide, or open `#ec/import`. Select **Try an example** to read a fictional [practice PDF](public/ec-example.pdf). To review a personal statement, save it from IGRS and choose the file on your device. Compare the displayed details with every page of the original.

The reader runs PDF.js locally and loads the browser code and worker from this site. It never sends the selected file, its name or its text to an API. Clear the view with **Clear PDF** or leave the reader. Language selection is the only preference stored by the app.

Use an unlocked, text-based PDF with an English EC heading on the first page. Limits are 10 MB and 50 pages. The reader groups recognizable six-column tables by page. Page text remains available when the layout varies or rows span pages. Scans need a text version. Empty or incomplete extraction says nothing about the property. The reader does not authenticate a document or query government records.

Use fictional files for development and screenshots. The import tests cover local file selection, privacy, keyboard navigation, layout changes, incomplete pages, invalid files and clearing results.

## Try the EC search locally

The optional [EC integration guide](docs/ec-retrieval.md) explains how to run a read-only search with fictional entries in Telugu and English. The default site still opens the IGRS guide. Live access requires provider approval and a server integration. See the [access request template](docs/ec-access-request.md).

## Test and build

```sh
pnpm exec playwright install chromium
pnpm test
pnpm build
pnpm preview
```

If Google Chrome is installed, you can skip the browser download and run `USE_CHROME=1 pnpm test`. The tests use a separate local server. Check both languages, a phone and a desktop window, and keyboard navigation. After building, use `TEST_PREVIEW=1 pnpm test` to run the same checks on the production preview. Combine this with `USE_CHROME=1` when using the installed Chrome browser.

## Publish

After review and merge, build a clean checkout of `main` with the locked dependencies. Publish only the contents of `dist/` to the static host over HTTPS. No server rewrites are needed. Repeat the EC guide on the live URL in both languages and check the official destination without entering personal data.

## Sources

Use [Telangana Registration & Stamps](https://registration.telangana.gov.in/) for EC and certified copy services and [Bhu Bharati](https://bhubharati.telangana.gov.in/login) for land information. The [Telangana government FAQ](https://mgov.telangana.gov.in/faqnew.html) describes the identifying details used for EC searches. Recheck the entry pages and help numbers when editing instructions.
