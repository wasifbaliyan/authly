# Authly - User Authentication App

A React Native app with Login and Signup functionality using React Context API to manage authentication state.

## Features

- **Authentication Context**: Global auth state management using React Context API with `login`, `signup`, `logout` functions and `user` state
- **Login Screen**: Email and password inputs with validation (required fields, email format) and error messages for invalid credentials
- **Signup Screen**: Name, email, and password inputs with validation (required fields, email format, password minimum 6 characters) and error messages
- **Home Screen**: Displays the logged-in user's name and email with a logout button
- **Persistent Authentication**: Uses AsyncStorage to persist the auth session across app restarts
- **Password Visibility Toggle**: Show/Hide toggle on password fields
- **Form Validation**: Zod-based schema validation with per-field error messages
- **Navigation**: React Navigation with separate Auth and App stack navigators

## Tech Stack

- React Native (Expo SDK 54)
- TypeScript (strict mode)
- React Navigation v7 (Native Stack)
- AsyncStorage for persistence
- React Context API for state management
- Zod for form validation

## Project Structure

```
authly/
├── App.tsx                          # Root component with AuthProvider and NavigationContainer
├── context/
│   └── AuthContext.tsx               # AuthContext, AuthProvider, types
├── hooks/
│   └── useAuth.ts                   # useAuth hook
├── components/
│   ├── Button.tsx                   # Reusable button (primary and outline variants)
│   └── PasswordInput.tsx            # Password input with visibility toggle
├── navigation/
│   ├── types.ts                     # Navigation param list types
│   ├── RootStackNavigator.tsx       # Switches between Auth/App stacks based on auth state
│   ├── AuthStackNavigator.tsx       # Login and Signup screens
│   └── AppStackNavigator.tsx        # Home screen
├── screens/
│   ├── LoginScreen.tsx              # Login form with validation
│   ├── SignupScreen.tsx             # Signup form with validation
│   └── HomeScreen.tsx               # User profile and logout
└── utils/
    └── validation.ts                # Zod validation schemas and error helpers
```

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd authly
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run on a device or simulator:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan the QR code with Expo Go on a physical device

## Screenshots

### Android

| Login | Signup | Home |
|:---:|:---:|:---:|
| <img src="assets/android-login.png" width="250" /> | <img src="assets/android-signup.png" width="250" /> | <img src="assets/android-home.png" width="250" /> |

### iOS

| Login | Signup | Home |
|:---:|:---:|:---:|
| <img src="assets/ios-login.png" width="250" /> | <img src="assets/ios-signup.png" width="250" /> | <img src="assets/ios-home.png" width="250" /> |

## Demo

[Watch the demo video](https://drive.google.com/file/d/1WbeqzO2jZZtvZoqRS5VWoYuinUHsurcl/view?usp=drive_link)

## Usage

1. Open the app to see the **Login** screen
2. Tap **Sign Up** to create a new account with name, email, and password
3. After signing up, you are automatically logged in and taken to the **Home** screen
4. The Home screen displays your name and email
5. Tap **Log Out** to return to the Login screen
6. Log back in with the email and password you registered with
7. Close and reopen the app — your session is persisted
