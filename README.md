# Khalisonga Financials

Welcome to Khalisonga Financials, a modern financial management application built with Next.js, Firebase, and Genkit. This application provides tools for both personal and enterprise users to manage their finances, from tracking transactions to generating AI-powered financial reports.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Authentication**: [Firebase](https://firebase.google.com/) (Firestore, Firebase Auth)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Features

### 1. Authentication
Secure user authentication is powered by Firebase Authentication, supporting multiple sign-in methods:
- **Email & Password**: Traditional email and password registration and login.
- **Social Sign-In**:
  - Sign in with Google
  - Sign in with Microsoft
- **User Profiles**: Upon registration, a user profile is automatically created in Firestore to store user-specific data like name, account type, and preferences.

### 2. Dual User Plans: Personal & Enterprise
The application offers two distinct plans, each with different feature sets. This is managed via a `VersionProvider` for demonstration purposes.
- **Personal Plan**: Provides basic access for personal financial tracking.
- **Enterprise Plan**: Unlocks advanced features, including AI-powered analytics and the chatbot.
- **Simulated Upgrade**: A payment page simulates upgrading from a Personal to an Enterprise plan, updating the user's account type in the database.

### 3. AI-Powered Features (Enterprise Only)
Leveraging Genkit and Google AI, the application offers powerful features for Enterprise users.
- **AI Financial Assistant**: A dedicated page where users can generate detailed financial reports, such as:
  - Profit & Loss Statements
  - Cash Flow Analysis
  - Balance Sheets
- **Guiding Chatbot**: A friendly, AI-powered chatbot is available on all pages to help users navigate the app and understand its features.

### 4. Core Application Pages
- **Dashboard**: The central hub showing a summary of the user's financial health. It displays stats cards and charts that populate once the user enters their data. All currency is displayed in Rands (R).
- **Transactions**: A page to list, add, and manage all income, expenses, and transfers.
- **Invoicing**: Allows users to create and manage invoices for clients.
- **Settings**: Users can manage their profile, business information, and subscription plan.
- **Admin Page**: A placeholder page for future customer support and user management functionalities.

### 5. UI & User Experience
- **Light & Dark Mode**: The application supports both light and dark themes, which can be toggled easily from a button in the header.
- **Responsive Design**: The UI is fully responsive and adapts to different screen sizes, from mobile to desktop.
- **Modern Component Library**: Built with ShadCN UI for a consistent and professional look and feel.

## Getting Started

To run this application locally:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Up Firebase**:
   - Make sure you have a Firebase project created.
   - Ensure the Firebase configuration in `src/firebase/config.ts` matches your project's configuration.
   - In the Firebase Console, enable the following authentication providers under **Authentication > Sign-in method**:
     - Email/Password
     - Google
     - Microsoft

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:9002`.
