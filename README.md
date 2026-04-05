# Projex Landing Page

A modern, production-ready landing page for the Projex CLI.

## Deployment on Vercel

The easiest way to deploy this project is via Vercel.

### Prerequisites

- A Vercel account.
- The project pushed to a GitHub repository.

### Steps to Deploy

1. **Connect GitHub**: Log in to Vercel and click "Add New" > "Project".
2. **Import Repo**: Select your `projex-landing` repository.
3. **Configure Build Settings**:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Environment Variables**: Add any necessary environment variables in the "Environment Variables" section.
5. **Deploy**: Click "Deploy".

### Security Headers

This project is configured with a `vercel.json` file that implements:
- **CSP (Content Security Policy)**: Restricts where resources can be loaded from.
- **X-Frame-Options**: Prevents clickjacking attacks.
- **X-Content-Type-Options**: Prevents MIME type sniffing.
- **HTTPS Redirects**: Automatically enforced by Vercel.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## CI/CD with GitHub Actions

A GitHub Action is configured in `.github/workflows/main.yml` to:
- Run on every push to `main`.
- Install dependencies.
- Build the project to ensure no build-time errors.

## Troubleshooting

- **Black Screen**: Ensure all React hooks (like `useRef`, `useState`) are properly imported.
- **Hydration Errors**: Check for mismatched HTML between server and client rendering if using SSR (not applicable here as it's a SPA).
- **Asset Loading**: Ensure `public` folder assets are referenced correctly with absolute paths (e.g., `/Logo.png`).
