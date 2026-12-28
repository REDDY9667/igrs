# EC lookup inside Bhoomi Mitra

## Scope

Return permitted Encumbrance Certificate details for one user-requested Telangana property search. Keep searches read-only. No bulk retrieval, payments, certificate issuance or unrelated property services are part of this integration.

## Access status

The [IGRS EC page](https://registration.telangana.gov.in/EncumbranceSearch.htm) requires a login and CAPTCHA. It is the manual fallback. No authorized API specification, sandbox or credentials have been provided. Keep direct lookup disabled until onboarding is complete. Never automate the portal login or forward browser sessions.

The [official department directory](https://www.telangana.gov.in/departments/revenue-registration-and-stamps/) lists the Commissioner and Inspector General. Use the [unsent access request](ec-access-request.md) to confirm eligibility and the official integration channel.

## Information to confirm

The [Telangana FAQ](https://mgov.telangana.gov.in/faqnew.html) describes a document number, registration year, Sub-Registrar Office (SRO) and search period. These are provisional app inputs. Confirm office codes and permitted search ranges with the provider.

Retain document numbers as text, including leading zeros. Match each result to its requested document, year, office and period. Preserve the source order of transactions. Show the property, document reference, registration date and deed type. Include names and values only where authorized. Never infer ownership or absence of debts from a search.

## Before connecting live records

- Obtain written approval and a sandbox. Confirm the authentication flow, response fields, pagination, coverage, quotas, fees, consent and data handling requirements.
- Implement server-side access control for each request, including caller identity, permission for the specific search and rate limits. Do not use a shared provider key as proof of user authorization.
- Configure the approved endpoint and secrets in the server environment. Keep secrets, OTPs, real records, query values and response bodies out of Git, frontend bundles, logs and screenshots.
- Test a known match, multiple entries, no matches, missing pages, mismatched identifiers, expired access and a timeout against authorized test cases. Reject incomplete or ambiguous responses. Review all fields and wording in both languages with the provider.
- Release only when the official test results match and the production provider has approved access. Keep the manual IGRS route available during outages.
