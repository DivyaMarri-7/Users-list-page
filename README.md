# User Directory Application

A high-performance, modern React web application that fetches user information from the JSONPlaceholder API, displays them in responsive glassmorphic cards, and features an integrated real-time search interface. It handles loading and error states with premium UX styling.

## Features

- **Asynchronous Data Fetching**: Retrieves real-time data from the JSONPlaceholder `/users` API on component mount.
- **Glassmorphic Card UI**: Visually stunning, responsive card component layouts for each user containing complete contact information.
- **Micro-Animations**: Clean interactive animations, including card translation lifts and shadow glow transitions on hover.
- **Dynamic Gradient Avatars**: Dynamically assigns a unique linear-gradient avatar based on the user's ID for a personalized look.
- **Integrated Search**: A real-time filter input that filters users by name, username, email, or company.
- **Shimmer Skeleton Screen**: Employs shimmering card outlines during the fetching state to provide a seamless loading experience.
- **Error Boundaries**: Captures failures gracefully with a dedicated recovery card featuring an interactive "Try Again" trigger.
- **Interactive Deep Links**:
  - Email addresses redirect to the default mail client (`mailto:`).
  - Phone numbers redirect to dialers (`tel:`).
  - Websites open in a new tab securely.
  - Locations open in a Google Maps query search automatically.
- **Responsive Layout**: Designed with CSS Grid for compatibility across mobile, tablet, and widescreen viewports.
- **System Theme Support**: Adapts colors, borders, and shadows dynamically to match light and dark modes.

---

## User Interface

### Main Dashboard (Light Mode)
![User Directory Light Mode Dashboard](docs/user_directory_light.png)

### Shimmer Skeleton Loader (During Data Fetch)
![Shimmer Skeleton Loading State](docs/user_directory_skeleton.png)

---

## Technologies Used

- **Framework**: [React 19](https://react.dev/)
- **Bundler**: [Vite 8](https://vite.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, transitions, variables, and dark mode media queries)

---

## Project Structure

```text
├── docs/                      # UI mockup files
│   ├── user_directory_light.png
│   └── user_directory_skeleton.png
├── public/                    # Static public assets
├── src/
│   ├── App.css                # Component specific styles
│   ├── App.jsx                # Core application component
│   ├── index.css              # Main global styles & theme tokens
│   └── main.jsx               # React DOM rendering entrypoint
├── index.html                 # HTML index with SEO meta tags
├── package.json               # Node dependencies and scripts
└── vite.config.js             # Vite configuration
```

---

## Installation & Running

### Prerequisites

Make sure you have Node.js (version 18 or above) installed on your system.

### Steps

1. Clone or download the directory to your local system.
2. Open your terminal in the directory and run the following command to install the project dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the address shown in your terminal (typically `http://localhost:5173/`) in your browser to view the application.

### Building for Production

To compile and bundle the application into static files optimized for production, run:
```bash
npm run build
```
The compiled build output will be saved in the `dist/` directory, ready to be hosted on any web server.
