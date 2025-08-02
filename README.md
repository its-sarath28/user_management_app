# User Management App

A cross-platform (Expo/React Native) user management application with role-based access control, persistent authentication, and a simple admin/user dashboard system.

## Features

- **User Registration & Login**

  - Register new users with unique usernames
  - Login with username and password
  - Persistent login using AsyncStorage

- **Role-Based Access**

  - Admin and regular user roles
  - Admin dashboard for managing users
  - User dashboard for regular users
  - Automatic admin account creation on first launch

- **Navigation & UI**

  - Animated splash screen
  - Auth flow with animated transitions
  - Dashboard navigation with protected routes
  - Custom UI components (inputs, text, headers, etc.)

- **Data Storage**
  - All user data stored locally using AsyncStorage

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
2. **Start the app:**
   ```sh
   npx expo start
   ```
3. **Login as Admin:**
   - Username: `admin`
   - Password: `admin`
