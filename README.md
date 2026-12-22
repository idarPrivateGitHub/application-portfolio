# Application Portfolio

A multilingual job application portfolio, built with Next.js App Router,
TypeScript, and Tailwind CSS.

## Local setup

Install the latest Node.js LTS release (including npm) and Git. Then run:

```bash
git clone https://github.com/idarPrivateGitHub/application-portfolio.git
cd application-portfolio
npm ci
npm run dev
```

Open http://localhost:3000. The repository is private, so Git must authenticate
with an account that has access. Windows PowerShell users can use `npm.cmd`
instead of `npm` if script execution is blocked.

## Invitation access setup

The invitation gate requires a Supabase project. Until you configure it, the
site deliberately cannot redeem codes or show the document dashboard. Never
put real documents in this repository or its `public/` directory.

1. Create a Supabase project and open its SQL Editor.
2. Run the SQL in
   `supabase/migrations/20261108170000_invitation_access.sql`.
3. Copy `.env.example` to `.env.local`. Set `SUPABASE_URL` and the Supabase
   server-only `service_role` key from the project's API settings. Never use a
   `NEXT_PUBLIC_` prefix for the service role key or expose it to browser code.
   The production host must also provide a trusted `x-real-ip` header (or
   trusted `x-forwarded-for` chain) for per-client attempt limiting.
4. Generate `RATE_LIMIT_SECRET` with:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   ```

5. Restart the dev server after changing `.env.local`.
6. Create an invitation with `npm run invitation:create` (PowerShell:
   `npm.cmd run invitation:create`). Enter a company label, then send the
   displayed code only to that recruiter using a private channel. The raw code
   is shown once and is not stored. Keep the displayed invitation ID to revoke
   the code later; it is not itself an access credential.
7. Revoke a code and all sessions created from it with
   `npm run invitation:revoke` (PowerShell: `npm.cmd run invitation:revoke`),
   then enter its invitation ID when prompted.

To offer an email request link on the invitation screen, set `CONTACT_EMAIL` in
`.env.local` and restart the server. **This address is public**: every visitor
can see it. Use a public-facing address you are comfortable sharing. The link
opens the visitor's email application; it does not send an email automatically
or issue a code. Review requests and send codes manually. When the setting is
absent or invalid, the page displays a contact-unavailable message instead.

An invitation is valid for seven days and can be redeemed once. It creates a
24-hour HTTP-only session. Logout revokes that session; revoking the invitation
also invalidates its sessions. Invitation codes and session tokens are stored
only as hashes; rate-limit client identifiers use a keyed hash. Attempts are
limited to five per client address per 15 minutes. Generate the rate-limit
secret with at least 32 random bytes, and keep it identical across deployed
instances.

The header shows the session status and sign-out control throughout the
onboarding flow. Returning to the language screen does not require the
one-time code again. Session status is checked periodically and when the page
regains focus; expired or revoked sessions return to the invitation screen.
If the check fails due to a connection problem, the header says access could
not be verified rather than claiming it is active.

Apply the migration and configure the same environment variables in the
production host before deploying. Keep the Supabase service role key server-only.
The SQL tables have row-level security enabled and no anonymous/authenticated
access. Admin scripts intentionally require the service role key locally.

## Private document storage

The document routes require a **private** Supabase Storage bucket named
`application-documents`. Create it in Storage with the public setting disabled,
an `application/pdf` allowed MIME type, and a 10 MB per-file limit. Do not add
anonymous or authenticated access policies, and never enable public access.
The server checks that the bucket is private before listing or retrieving files;
however, a public bucket can expose files directly outside the application.

First use four **synthetic test PDFs**, not personal documents. Upload one PDF
per category to the bucket root, named as below. The two- or three-letter lowercase
language code identifies each document's actual language, not the interface language.

```text
cv.de.pdf
diploma.de.pdf
transcript.de.pdf
references.de.pdf
```

For example, `cv.en.pdf` indicates an English CV. Use only one file per
category: remove the previous file before changing its language code. Combine
multiple pages or related references into the category PDF before uploading.
Only the four named categories are served by the application; do not put other
files in the bucket. PDF files must be valid and not password-protected for
the combined PDF to work.

After uploading synthetic files, sign in with a new invitation and check each
preview, each individual download, the combined PDF, and the ZIP. Sign out
and check that the direct URLs refuse access. Also test an expired or revoked
invitation/session in Supabase before adding real files. An active user can
copy and redistribute documents; invitations cannot prevent this.

The combined PDF and ZIP are assembled from the four current files on each
request and are available only when all four categories exist. The ZIP keeps
the original PDFs; combining PDFs does not preserve their digital signatures
as signatures of the merged document. Files are returned through the server,
not public URLs. Each request checks the session and prevents caching.

Before deploying, confirm your hosting provider allows responses large enough
for your files and combined downloads. Some serverless hosts impose response
size limits below the 10 MB per-file bucket limit. Preview support depends on
the visitor's browser. Test your actual deployment before inviting companies.

## Vercel deployment and testing

The existing database migration only needs to be applied when setting up a new
Supabase project; do not rerun it on a project already configured for this app.
In Vercel, import the private GitHub repository as a Next.js project. Configure
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RATE_LIMIT_SECRET`, and the public
`CONTACT_EMAIL` for the intended environment using the project settings; keep
the service key and rate-limit secret private. Redeploy after changing variables.
Restrict preview deployments or avoid putting production secrets in them.
Public deployment URLs are accessible to anyone who knows them; document
endpoints still require a valid session.

**Deployment is not yet verified for real documents.** Vercel documents a
4.5 MB limit for non-streamed function responses (streamed responses are
exempt, subject to execution limits). This is lower than our 10 MB per-file
storage limit, and combined files can be larger still. Test the actual
deployed routes with realistic synthetic file sizes and verify downloaded
contents before relying on them; use a different verified hosting/storage
approach if any responses fail. See
[Vercel Function limits](https://vercel.com/docs/functions/limitations).
For rate limiting, Vercel documents `x-real-ip` as identical to its
`x-forwarded-for` header; review its
[header and proxy behavior](https://vercel.com/docs/headers/request-headers)
and verify the deployed configuration, especially if using an external proxy.

Before uploading personal documents or inviting testers, use synthetic PDFs
in the private bucket and check the production HTTPS site: request an invitation
by email, redeem a fresh code once, refresh, sign out, test revocation, and
confirm unauthenticated direct requests are denied. Preview and download each
of the four PDFs and both combined files, and verify their contents and sizes.
Confirm the bucket is private. A private bucket and invitation checks cannot
prevent a recipient from sharing downloaded files.

## Commands

```bash
npm run lint
npm run build
npm run test:documents
npm start
```

`npm start` serves the production application after `npm run build`.
`npm run test:documents` also requires a production build; it uses only local,
synthetic PDFs and a mock Supabase server, never the configured project.

## Structure

- `src/app/page.tsx`: homepage.
- `src/app/layout.tsx`: shared layout and metadata.
- `src/app/globals.css`: global styles and Tailwind setup.
- `src/components/onboarding.tsx`: welcome and language selection flow.
- `src/lib/i18n.ts`: typed interface translations for five languages.
- `src/components/document-dashboard.tsx`: document category selection and bundle preview.
- `src/lib/documents.ts`: typed document categories and dashboard translations.
- `src/lib/access.ts`: server-only Supabase access and token hashing.
- `src/lib/private-documents.ts`: private bucket and session checks.
- `src/app/api/access/`: invitation redemption and session logout endpoints.
- `src/app/api/documents/`: authenticated listing, previews, and downloads.
- `supabase/migrations/`: private invitation, session, and attempt-limit tables.
- `scripts/`: local-only invitation creation and revocation commands.
- `public/`: public assets only.

## Implementation status

The welcome experience and five-language interface (German, English, Italian,
Russian, Serbian) are implemented. The invitation gate and its Supabase-backed
one-time code/session lifecycle are implemented, but require the setup above.
The authenticated dashboard includes CV, diploma, transcript, and work reference
cards, protected PDF previews/downloads, and combined PDF/ZIP downloads. Set up
the private bucket and test with synthetic files before adding any personal
documents. Real Supabase storage and the deployed hosting configuration still
need end-to-end testing. The interface language does not imply document
translation. Translations are initial drafts for review before launch.

Animations respect reduced-motion settings. Language choices are keyboard
accessible, and screen transitions move focus to the new heading.

The content panel is centered with left-aligned text. The Christmas-tree button
in the header switches between the default warm palette and a muted wine,
reddish-brown, and cream palette. It is keyboard accessible and its label is
translated in all five languages. The theme stays selected while navigating
the onboarding screens; refreshing resets it to the default palette.

The complete technology guide and architecture diagram will be prepared after
the website implementation is finished.

Do not put CVs, diplomas, transcripts, references, or credentials in this
repository or in `public/`. A private GitHub repository does not make deployed
website assets private. Documents will require private storage and server-side
authorization before upload.
