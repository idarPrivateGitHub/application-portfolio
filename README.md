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
with an account that has access.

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
- `public/`: public assets only.

## Implementation status

The welcome experience and animated five-language selection (German, English,
Italian, Russian, Serbian) are implemented. Choosing a language translates the
interface and leads to an explicitly labeled preview screen.
Invitation access and protected document downloads are not implemented yet.
An explicitly labeled dashboard preview is accessible from the invitation
placeholder. It includes CV, diploma, transcript, and work reference cards.
Selecting a card displays its unavailable-file state; individual PDF downloads
and combined PDF/ZIP downloads are disabled. No document URLs or sample personal
files are included. The interface language does not imply document translation.
Translations are initial drafts for review before launch.

Animations respect reduced-motion settings. Language choices are keyboard
accessible, and screen transitions move focus to the new heading.

The content panel is centered with left-aligned text. The Christmas-tree button
in the header switches between the default warm palette and a muted wine,
reddish-brown, and cream palette. It is keyboard accessible and its label is
translated in all five languages. The theme stays selected while navigating
the onboarding screens; refreshing resets it to the default palette.

On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is
blocked, for example `npm.cmd ci` and `npm.cmd run dev`.

The complete technology guide and architecture diagram will be prepared after
the website implementation is finished.

Do not put CVs, diplomas, transcripts, references, or credentials in this
repository or in `public/`. A private GitHub repository does not make deployed
website assets private. Documents will require private storage and server-side
authorization before upload.
