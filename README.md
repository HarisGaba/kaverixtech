# KaverixTech website

Next.js 15 website for kaverixtech.com.

## Run on your PC
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit content
All text, services, projects and client work live in **`data/site.js`**:
- `site.phone` / `site.whatsapp`: add your number to show it in the contact section (plus a WhatsApp button)
- `site.social`: add your LinkedIn, Instagram and Facebook links
- `clients[].image`: put a screenshot in `public/clients/` and set e.g. `image: '/clients/hilton.jpg'`

## Contact form
By default the form opens the visitor's email app with the message filled in.
To receive messages straight in your inbox, get a free access key from https://web3forms.com
and add it in Vercel → Project → Settings → Environment Variables:
`NEXT_PUBLIC_WEB3FORMS_KEY = your-key` then redeploy.

## Deploy on Vercel
1. Push this folder to a new GitHub repo (e.g. HarisGaba/kaverixtech).
2. On vercel.com → Add New → Project → import the repo → Deploy (no settings needed).
3. Vercel → Project → Settings → Domains → add `kaverixtech.com` and `www.kaverixtech.com`,
   then set the DNS records Vercel shows at your domain registrar.

## Logo files
`public/logo/` has the full logo (light and dark backgrounds), the mark, a white mark and a pink round avatar, all as SVG.
The browser tab icon is `app/icon.svg`.
