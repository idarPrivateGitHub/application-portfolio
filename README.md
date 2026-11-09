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

An invitation is valid for seven days and can be redeemed once. It creates a
24-hour HTTP-only session. Logout revokes that session; revoking the invitation
also invalidates its sessions. Invitation codes and session tokens are stored
only as hashes; rate-limit client identifiers use a keyed hash. Attempts are
limited to five per client address per 15 minutes. Generate the rate-limit
secret with at least 32 random bytes, and keep it identical across deployed
instances.

Apply the migration and configure the same environment variables in the
production host before deploying. Keep the Supabase service role key server-only.
The SQL tables have row-level security enabled and no anonymous/authenticated
access. Admin scripts intentionally require the service role key locally.

## Commands

```bash
npm run lint
npm run build
npm start
```

`npm start` serves the production application after `npm run build`.

## Structure

- `src/app/page.tsx`: homepage.
- `src/app/layout.tsx`: shared layout and metadata.
- `src/app/globals.css`: global styles and Tailwind setup.
- `src/components/onboarding.tsx`: welcome and language selection flow.
- `src/lib/i18n.ts`: typed interface translations for five languages.
- `src/components/document-dashboard.tsx`: document category selection and bundle preview.
- `src/lib/documents.ts`: typed document categories and dashboard translations.
- `src/lib/access.ts`: server-only Supabase access and token hashing.
- `src/app/api/access/`: invitation redemption and session logout endpoints.
- `supabase/migrations/`: private invitation, session, and attempt-limit tables.
- `scripts/`: local-only invitation creation and revocation commands.
- `public/`: public assets only.

## Implementation status

The welcome experience and five-language interface (German, English, Italian,
Russian, Serbian) are implemented. The invitation gate and its Supabase-backed
one-time code/session lifecycle are implemented, but require the setup above.
The authenticated dashboard includes CV, diploma, transcript, and work reference
cards. No document files or download endpoints have been added yet; individual
PDF and combined PDF/ZIP buttons remain disabled. Add document storage and
authorized download endpoints before uploading any personal files. The
interface language does not imply document translation. Translations are
initial drafts for review before launch.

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
