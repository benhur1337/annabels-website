This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## January 2027 Fun Run

Registration is at `/fun-run`. Set `DATABASE_URL` and apply the schema with
`npm run db:migrate` before opening registration. The migration script loads
`.env.development.local`. To use a deployment's injected environment directly,
run `node --import tsx scripts/migrate.ts`.

Set `FUN_RUN_DATA_KEY` to a persistent 32-byte hex secret (generate one with
`openssl rand -hex 32`). Back up this key separately from the database. Changing
or losing it makes previously stored runner details and receipts unreadable.
The confirmation email uses `RESEND_API_KEY`, `EMAIL_FROM`, and the school's
`INTERNAL_CONTACT_EMAIL` reply address.

Signed-in staff can open **Fun Run submissions** in the admin header to download
receipts and export one row per runner, including the selected age group when available.

## Publishing school photographs

Keep camera originals outside the deployed site. The ignored local folder
`private-media-source/` holds the source files moved out of `public/`. Only put
approved, metadata-stripped WebP display copies in `media/photos`,
`media/playgroups` and `media/prospectus`. The site serves those copies through
`/media/`. Public pages and the prospectus can still be captured by a visitor.

Before release, the school’s privacy lead should check the public-website basis
for each identifiable child in photos, the prospectus, blog and video. Where
relying on consent, keep the dated permission, its scope and any withdrawal in
the school’s restricted records. For early-years children under ten in Thailand
obtain consent from the holder of parental responsibility. Internal family
sharing permission alone does not cover a public website. Give families the
applicable collection notice when asking for permission. Confirm actual
retention, hosting locations, processor terms and any transfer safeguards.

Enable **Allow Overriding ACL** in the UploadThing app before using private blog
uploads. Test a draft, publication and withdrawal with a non-sensitive image.
Review existing photo objects in that app and set their ACL to private after
switching traffic. The public email logo can stay public. Check old deployment
URLs, caches, repository visibility and previously shared links as well as the current site.

Families can use `/photo-privacy` to contact the school. On withdrawal, locate
every use, unpublish or replace the relevant display copies and redeploy static
changes. Review storage copies against the retention basis, clear any existing
CDN copies and request removal of indexed copies as applicable. Record and
respond to the request through the school’s privacy process.
