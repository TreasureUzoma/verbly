# Verbly: One Word A Day, Infinite Vocabulary

![Verbly App Interface](https://verbly.idolo.dev/assets/screenshots/home.png)

Verbly is a modern web application designed to help users expand their vocabulary one word at a time. It provides a daily curated word with detailed explanations, pronunciation, and examples, along with an interactive AI language coach for personalized learning and practice. Track your progress, save words for later, and receive daily reminders to build a consistent learning habit.

## Features

*   **Daily Word Learning**: Discover a new, carefully selected word every day, complete with its definition, pronunciation, and example sentences to understand usage in context. Maintain your learning streak and watch your vocabulary grow.
*   **AI Language Coach**: Engage in natural conversations with a personal AI tutor to clarify grammar, practice pronunciation, and receive instant feedback on your language skills.
*   **Personalized Learning Progress**: Visualize your learning journey with detailed statistics, including current and longest streaks, total words completed, saved, and learned.
*   **Saved Vocabulary Management**: Effortlessly save new words you encounter from the daily word feature for later review and reinforcement.
*   **Push Notifications**: Stay on track with your learning goals through optional push notifications for daily word reminders and other important updates.
*   **Progressive Web App (PWA) Support**: Install Verbly directly to your device's home screen for quick, app-like access and an enhanced offline experience.
*   **Secure Authentication**: Log in seamlessly and securely using Google OAuth to personalize your learning experience.

## Stacks / Technologies

| Category            | Technology                  | Link                                                                                       |
| :------------------ | :-------------------------- | :----------------------------------------------------------------------------------------- |
| **Monorepo**        | Turborepo                   | [turbo.build](https://turbo.build/)                                                        |
| **Package Manager** | PNPM                        | [pnpm.io](https://pnpm.io/)                                                                |
| **Frontend**        | Next.js (React)             | [nextjs.org](https://nextjs.org/)                                                          |
| **Styling**         | Tailwind CSS                | [tailwindcss.com](https://tailwindcss.com/)                                                |
| **UI Library**      | shadcn/ui                   | [ui.shadcn.com](https://ui.shadcn.com/)                                                    |
| **AI (Frontend)**   | Vercel AI SDK (React)       | [sdk.vercel.ai](https://sdk.vercel.ai/)                                                    |
| **State Mgt.**      | Tanstack Query              | [tanstack.com/query](https://tanstack.com/query)                                           |
| **Icons**           | Phosphor Icons, Hugeicons   | [phosphoricons.com](https://phosphoricons.com/), [hugeicons.com](https://hugeicons.com/)  |
| **Toast Notif.**    | Sonner                      | [sonner.emilkowalski.com](https://sonner.emilkowalski.com/)                                |
| **Push Notifications** | Web Push API               | [developer.mozilla.org/Web/API/Push_API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) |
| **Backend**         | Hono.js                     | [hono.dev](https://hono.dev/)                                                              |
| **Database**        | Neon Database (PostgreSQL)  | [neon.tech](https://neon.tech/)                                                            |
| **ORM**             | Drizzle ORM                 | [orm.drizzle.team](https://orm.drizzle.team/)                                              |
| **AI (Backend)**    | Groq AI SDK, Vercel AI SDK  | [groq.com](https://groq.com/), [sdk.vercel.ai](https://sdk.vercel.ai/)                     |
| **Validation**      | Zod                         | [zod.dev](https://zod.dev/)                                                                |
| **Authentication**  | JWT, Google OAuth (APIs)    | [jwt.io](https://jwt.io/), [developers.google.com](https://developers.google.com/)        |
| **Deployment**      | Vercel                      | [vercel.com](https://vercel.com/)                                                          |

## Installation

To get Verbly up and running locally, follow these steps:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/treasureuzoma/verbly.git
    cd verbly
    ```

2.  **Install Dependencies**:
    Verbly uses PNPM as its package manager and Turborepo for monorepo management.
    ```bash
    pnpm install
    ```

3.  **Environment Variables**:
    Create `.env` files in both the `apps/api` and `apps/web` directories based on their respective `.env.example` files.

    **`apps/api/.env`**:
    ```
    JWT_REFRESH_SECRET=your_refresh_secret
    JWT_ACCESS_SECRET=your_access_secret

    APP_URL=http://localhost:5000 # or your deployed API URL
    WEB_URL=http://localhost:3000 # or your deployed Web URL

    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret

    DB_URL=your_neon_database_connection_string

    GROQ_API_KEY=your_groq_api_key

    VAPID_PUBLIC_KEY=
    VAPID_PRIVATE_KEY=
    VAPID_SUBJECT=mailto:your-email@example.com

    CRON_SECRET=your_cron_secret # for cron job authentication
    ```
    To generate `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`, run:
    ```bash
    node apps/api/generate-vapid-keys.js
    ```
    Copy the output into your `apps/api/.env` file.

    **`apps/web/.env`**:
    ```
    NEXT_PUBLIC_API_BASE=http://localhost:5000/api/v1 # or your deployed API URL
    API_BASE=http://localhost:5000/api/v1 # or your deployed API URL
    ```

4.  **Database Setup**:
    Ensure your PostgreSQL database (e.g., Neon) is accessible via the `DB_URL` provided. Then, run Drizzle ORM migrations to set up the schema:
    ```bash
    pnpm --filter api drizzle-kit push:pg
    ```

5.  **Start Development Servers**:
    From the root directory, start both the API and web application:
    ```bash
    pnpm dev
    ```
    The API will run on `http://localhost:5000` and the web app on `http://localhost:3000`.

## Usage

Once the development servers are running:

1.  **Access the Web Application**: Open your browser and navigate to `http://localhost:3000`.
2.  **Sign In**: Use the "Sign in with Google" option to create an account and log in.
3.  **Explore**:
    *   **Home**: Discover your daily word, track your streak, and see learning stats.
    *   **Coach**: Interact with the AI Language Coach for personalized practice.
    *   **Saved**: Review words you've saved for later.
    *   **Profile**: View your overall learning progress, streak activity, and manage notification settings.
4.  **Notifications**: Enable push notifications from your profile settings to receive daily word reminders.

## Contributing

Contributions are welcome! If you'd like to contribute, please follow these general steps:

1.  **Fork** the repository.
2.  **Create a new branch**: `git checkout -b feature/your-feature-name`.
3.  **Make your changes**.
4.  **Commit your changes**: `git commit -m "feat: Add new feature"`.
5.  **Push to your branch**: `git push origin feature/your-feature-name`.
6.  **Open a Pull Request**.

Please ensure your code adheres to the project's coding standards. Use `pnpm lint` and `pnpm format` to check and format your code.

[![Readme was generated by Readmit](https://img.shields.io/badge/Readme%20was%20generated%20by-Readmit-brightred)](https://readmit.vercel.app)
