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
- `public/`: public assets only.

## Implementation status

This is the initial application scaffold, not a finished portfolio.
The welcome experience, five-language selection (German, English, Italian,
Russian, Serbian), invitation access, and protected document downloads are
planned but not implemented.

Do not put CVs, diplomas, transcripts, references, or credentials in this
repository or in `public/`. A private GitHub repository does not make deployed
website assets private. Documents will require private storage and server-side
authorization before upload.
