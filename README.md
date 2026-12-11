# Hung Le — Portfolio

A responsive portfolio highlighting frontend engineering experience, selected product work, and ways to get in touch.

## Built with

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Contact form

The contact form uses Web3Forms. Copy the example environment file and add an access key from your Web3Forms account:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local`, then restart the development server. Do not commit `.env.local`.

## Personalize

- Update the introduction, biography, and work history in `components/sections/`.
- Edit project descriptions and technology tags in `components/sections/ProjectSection.tsx`.
- Replace profile and project images in `public/images/`.
- Update social links and contact details in the footer and contact section.

## Validate and build

```bash
pnpm lint
pnpm build
```
