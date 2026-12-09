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

## Paraphrase Lab generation

The Paraphrase Lab can call an OpenAI-compatible chat-completions endpoint. Set
these server-side environment variables in `frontend/.env.local` for local
development and in the deployment environment for production:

```env
PARAPHRASE_API_URL=https://your-provider.example/v1/chat/completions
PARAPHRASE_MODEL=your-model-name
PARAPHRASE_API_KEY=
```

`PARAPHRASE_API_KEY` is optional for local or self-hosted endpoints that do not
require authentication. Keep provider credentials out of client-side variables
and source control. The detector score still uses the existing `FASTAPI_URL`
service configuration. For public deployments, configure provider spending
limits and deployment-level request rate limiting because generation can incur
costs.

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
