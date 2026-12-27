# Paluck Technologies Website

A responsive website for Paluck Technologies, built with a static frontend, custom build tools, and a Node.js backend for contact enquiries and career applications.

## Project Structure

| Folder | Description |
|---|---|
| `build/` | Website generator, content, templates, styles and scripts |
| `media/` | Original photographs, logos, videos and fonts |
| `site/` | Generated website files and assets |
| `server/` | Node.js backend for contact and career application forms |

## Requirements

- Node.js 20 or newer (Node.js 24 LTS recommended)
- npm

## Getting Started

Clone the repository and enter the project directory.

```bash
git clone <repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

## Available Commands

| Command | Purpose |
|---|---|
| `npm run images` | Generates optimized website images and assets from the original media |
| `npm run build` | Generates the website HTML files |
| `npm start` | Starts the local website and backend server |
| `npm run format` | Formats the source code using Prettier |

### Building the Website

After modifying website content or source code:

```bash
npm run build
```

After adding or replacing original images in `media/`:

```bash
npm run images
npm run build
```

The generated files are written to `site/`. Avoid manually editing generated files.

## Running Locally

Start the development server:

```bash
npm start
```

Open:

http://localhost:3000

The local server provides the website and its form endpoints.

## Email Configuration

The website includes two backend forms:

- Contact form for business enquiries.
- Careers form for job applications and CV attachments.

Email delivery is handled through Nodemailer and SMTP.

For local configuration, copy the example environment file:

```bash
cp server/.env.example server/.env
```

Configure the following variables in `server/.env`:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `MAIL_FROM`
- `SALES_EMAIL`
- `INVESTORS_EMAIL`
- `HR_EMAIL`

Without SMTP configuration, the application runs in preview mode. Submitted emails are saved locally in `server/outbox/` instead of being sent.

Never commit the actual `.env` file or SMTP credentials.

## Deployment

The website frontend and backend require appropriate hosting configuration.

The frontend can be served as static website files from `site/`.

The backend requires a Node.js hosting environment capable of running:

```bash
npm start
```

The hosting environment must route the form API requests to the Node.js backend and provide the necessary SMTP environment variables for email delivery.

The final hosting provider, domain configuration, SSL setup and deployment process should be configured according to the client's hosting environment.

## Security and Configuration

- SMTP credentials are supplied through environment variables.
- Email recipients are configurable without modifying the frontend.
- Contact and career forms include input validation and rate limiting.
- Uploaded CV files are restricted to supported document formats and a maximum size of 5 MB.
- Local environment files and generated email previews are excluded from version control.