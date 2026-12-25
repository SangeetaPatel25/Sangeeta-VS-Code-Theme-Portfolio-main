/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: false,
  env: {
    EMAILJS_SERVICE_ID: process.env.emailjs_service_id,
    EMAILJS_TEMPLATE_ID: process.env.emailjs_template_id,
    EMAILJS_PUBLIC_KEY: process.env.emailjs_public_key,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  serverRuntimeConfig: {
    PROJECT_ROOT: __dirname,
  },
  images: {
    domains: ["localhost", "vercel.app", "ayedot.com"],
  },
};
