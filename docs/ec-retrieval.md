# EC lookup inside Bhoomi Mitra

## Scope

Return permitted Encumbrance Certificate details for one user-requested Telangana property search. Keep searches read-only. No bulk retrieval, payments, certificate issuance or unrelated property services are part of this integration.

## Access status

The [IGRS EC page](https://registration.telangana.gov.in/EncumbranceSearch.htm) requires a login and CAPTCHA. It is the manual fallback. No authorized API specification, sandbox or credentials have been provided. Keep direct lookup disabled until onboarding is complete. Never automate the portal login or forward browser sessions.

The [official department directory](https://www.telangana.gov.in/departments/revenue-registration-and-stamps/) lists the Commissioner and Inspector General. Use the [unsent access request](ec-access-request.md) to confirm eligibility and the official integration channel.

## Information to confirm

The [Telangana FAQ](https://mgov.telangana.gov.in/faqnew.html) describes a document number, registration year, Sub-Registrar Office (SRO) and search period. These are provisional app inputs. Confirm office codes and permitted search ranges with the provider.

Retain document numbers as text, including leading zeros. Match each result to its requested document, year, office and period. Preserve the source order of transactions. Show the property, document reference, registration date and deed type. Include names and values only where authorized. Never infer ownership or absence of debts from a search.

## Run the local example

Use Python 3.12, Node.js 24 and pnpm 11. Run these commands in the repository root.

```sh
pnpm install --frozen-lockfile
python3.12 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.txt
.venv/bin/python -m unittest -v backend.test_ec
.venv/bin/python -m uvicorn backend.demo:app --host 127.0.0.1 --port 8010 --no-access-log
```

Leave that terminal running. Start the frontend in a second terminal from the same directory.

```sh
EC_LOCAL_API=1 VITE_EC_LOOKUP=1 pnpm dev --host 127.0.0.1 --port 5182 --strictPort
```

Open [the local EC search](http://127.0.0.1:5182/#ec/lookup). Select English and choose **Show example entries** to see a fictional sale and mortgage. Switch to Telugu to check the same entries. The example accepts only the preset search. Keep this server local and never deploy `backend.demo:app`.

To run the production preview tests, keep the example API running and use the following commands with Chrome installed. The sample search then uses the Python server. Browser fixtures cover other cases such as denied access and incomplete results.

```sh
pnpm build
USE_CHROME=1 EC_LOCAL_API=1 TEST_PREVIEW=1 pnpm test
```

## How the app connects

`VITE_EC_LOOKUP=1` changes the homepage links to open the search. By default they open the existing IGRS guide. `EC_LOCAL_API=1` tells Vite to forward local development and preview requests to port 8010. Neither flag grants access to government records. Never put credentials in a `VITE_` variable.

These same-origin routes belong to Bhoomi Mitra. The provider contract still needs confirmation.

- `GET /api/ec/status` reports `unavailable`, `example` with a fixed search, or `enabled`. The default server (`backend.ec:app`) reports `unavailable` and returns HTTP 503 for a valid lookup. The app keeps the manual guide available if it cannot reach the server.
- `POST /api/ec/lookup` accepts a JSON object with five strings. `documentNumber` preserves leading zeros, `registrationYear` uses four digits, `sro` identifies the office and `fromDate` and `toDate` use YYYY-MM-DD. Keep search details out of URLs and persistent browser storage.
- A successful response repeats the exact `search`, sets `complete` to true and returns `entries` with an `outcome` of `found` or `no_matches`. Only an explicit, complete `no_matches` response can show an empty result. Access failures, timeouts, mismatched searches and partial responses are errors.

After approval, implement the [Provider interface](../backend/ec.py) and pass that implementation to `create_app` in a separate server entry point. Check the caller and search in `authorize` before `lookup` retrieves and validates all pages. Route the two paths to this server on the app's own HTTPS origin. Publishing the static site alone leaves direct lookup unavailable.

## Before connecting live records

- Obtain written approval and a sandbox. Confirm the authentication flow, response fields, pagination, coverage, quotas, fees, consent and data handling requirements.
- Implement server-side access control for each request, including caller identity, permission for the specific search and rate limits. Do not use a shared provider key as proof of user authorization.
- Configure the approved endpoint and secrets in the server environment. Keep secrets, OTPs, real records, query values and response bodies out of Git, frontend bundles, logs and screenshots.
- Test a known match, multiple entries, no matches, missing pages, mismatched identifiers, expired access and a timeout against authorized test cases. Reject incomplete or ambiguous responses. Review all fields and wording in both languages with the provider.
- Release only when the official test results match and the production provider has approved access. Keep the manual IGRS route available during outages.
