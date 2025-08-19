# ShilLearnHub Frontend

This is the frontend application for ShilLearnHub, a platform that allows users to earn money by completing missions, referring friends, and upgrading their membership.

## Features

- User authentication (login, registration, password reset)
- Dashboard with statistics and recent activity
- Missions management (view, complete, and track missions)
- Wallet management (view balance and transactions)
- Withdrawal requests (create and track withdrawals)
- Referral system (generate and share referral links)
- Membership plans (view and upgrade membership)
- User profile management
- Support ticket system
- Blog with articles and tips

## Tech Stack

- React.js
- React Router for navigation
- Tailwind CSS for styling
- Axios for API requests
- Context API for state management
- Headless UI for accessible components

## Project Structure

```
src/
├── components/         # UI components
│   ├── auth/           # Authentication components
│   ├── blog/           # Blog components
│   ├── common/         # Shared components
│   ├── dashboard/      # Dashboard components
│   ├── membership/     # Membership components
│   ├── mission/        # Mission components
│   ├── profile/        # Profile components
│   ├── referral/       # Referral components
│   ├── support/        # Support components
│   └── wallet/         # Wallet components
├── contexts/           # React contexts
├── layouts/            # Page layouts
├── App.js              # Main application component
└── index.js            # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

### Development

Start the development server:

```bash
npm start
# or
yarn start
```

The application will be available at http://localhost:3000 and will proxy API requests to http://localhost:5000.

### Building for Production

Create a production build:

```bash
npm run build
# or
yarn build
```

## API Integration

The frontend communicates with the backend API using Axios. API requests are configured to be proxied to the backend server during development.

## Authentication

Authentication is handled using JWT tokens. The AuthContext provides authentication state and methods throughout the application.

## Styling

The application uses Tailwind CSS for styling with a custom color palette defined in the tailwind.config.js file.

## Error Handling

The application includes an ErrorBoundary component to catch and display errors gracefully.