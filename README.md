# Visual Studio Code Themed Developer Portfolio

An Visual Studio Themed Developer Portfolio built using TypeScript, Next.js and Tailwind.

Live Link: <a href="https://www.sangeetapatel.com/" >sangeetapatel.com</a>

> *Warning*
> ### As was getting many requests for open sourcing the repository, i have open sourced it, but please note that code of this project is pure mess, since i created this as a practice while learning Next.js. Use at your own risk, if anyone wants to contribute, It will help people a lot. Thanks.

## Snapshot

![screenshot-2](/public/project_banner.jpg)

## Features

- Visual Studio Code Theme Portfolio,
- Projects List and Details Page
- Skills and experience section
- Contact page to help visitors reach out to you via email
- Misc Sections like Anime, Gaming etc..
- Styled using **Tailwind CSS**
- Written in **TypeScript**

## Known Issues

1. ~Code needs a rewrite
2. ~Rewrite Mobile View responsiveness code

## Running Locally

1. Install dependencies using npm:

```sh
npm install
```

2. Start the development server:

```sh
npm run dev
```

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com/) with GitHub.
2. Select **Add New → Project** and import `SangeetaPatel25/Sangeeta-VS-Code-Theme-Portfolio-main`.
3. Keep the detected Next.js framework and default build settings, then select **Deploy**.
4. Vercel builds the `main` branch and provides a live URL. Future pushes to `main` trigger new deployments automatically.

The portfolio can be deployed without email configuration. To enable the contact form, open the Vercel project's **Settings → Environment Variables** and add the variables below for the environments you use. Use values from your AWS SES setup; do not commit real credentials to GitHub.

```sh
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
SES_FROM_EMAIL=verified-sender@example.com
CONTACT_TO_EMAIL=your-receiving-email@example.com
```

`SES_FROM_EMAIL` must be verified in AWS SES. If your SES account is in the sandbox, `CONTACT_TO_EMAIL` must also be verified. Redeploy the project after changing environment variables.

## Contact Form Setup (AWS SES)

Create `.env.local` with:

```sh
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
SES_FROM_EMAIL=verified-sender@example.com
CONTACT_TO_EMAIL=your-receiving-email@example.com
```

Notes:
- `SES_FROM_EMAIL` must be verified in AWS SES.
- If your SES account is in sandbox, `CONTACT_TO_EMAIL` must also be verified.

## License

Licensed under the [MIT license](https://github.com/shadcn/taxonomy/blob/main/LICENSE.md).
"# VS-Code-Theme-Portfolio" 
