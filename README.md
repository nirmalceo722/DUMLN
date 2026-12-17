# DUMLN website

A futuristic-dark, responsive Next.js website starter for DUMLN.

## Included
- Responsive corporate homepage with mobile navigation
- Services, capabilities, approach, illustrative work concepts, about, insights, FAQ and contact sections
- Scroll reveal and subtle CSS motion (respects reduced-motion preferences)
- SEO metadata and Open Graph defaults
- Contact API route with validation and honeypot field
- Optional email delivery through Resend

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Connect the contact form

1. Create a Resend account and verify a sending domain.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY` and `CONTACT_TO`.
4. Update the `from` address in `app/api/contact/route.ts` to an address on your verified domain.
5. Restart the development server and test the form.

Until email delivery is configured, the form deliberately returns a clear setup message rather than pretending an enquiry was delivered.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Add `RESEND_API_KEY` and `CONTACT_TO` under Project Settings → Environment Variables.
4. Deploy.
5. In Vercel → Settings → Domains, add `dumln.com` and `www.dumln.com`.
6. In GoDaddy DNS, add the exact records Vercel displays. DNS values can vary; copy them from your Vercel dashboard rather than guessing.
7. Set your preferred primary domain and enable HTTPS.

## Before going public

- Confirm DUMLN's registered/legal business name, address and contact details.
- Replace illustrative project concepts with real, approved case studies. They are explicitly labelled as illustrative in this starter.
- Confirm service claims, leadership information and any client logos before publishing.
- Configure a real mailbox such as `hello@dumln.com`; the displayed address is a suggested address, not proof that a mailbox exists.
- Add privacy policy, cookie notice (if needed), terms, analytics consent and any jurisdiction-specific legal disclosures.
- Add rate limiting / spam protection to the contact endpoint before production traffic.
- Add real careers and insights content or remove those sections until ready.

## Architecture

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4 (available for extension; the current visual system is custom CSS)
- Resend API integration for contact enquiries

This is a production-oriented front-end foundation, not a claim that a CRM, customer portal, CMS or admin dashboard is already connected.
