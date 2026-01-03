# User Authentication App

## What the Project Does

The **User Authentication App** is a React Native application designed to provide a seamless user authentication experience. It includes features such as user sign-up, sign-in, and session management, leveraging Supabase as the backend service.

## Features
- **User Authentication**: Sign-up, sign-in, and sign-out functionality.
- **Navigation**: Intuitive navigation using **React Navigation**.
- **Form Validation**: Built-in validation for user inputs.
- **UI/UX Components**: Customizable and reusable components.
- **Persistent Session Management**: User authentication state is stored in **AsyncStorage** to simulate persistent login across app restarts.

## Tech Stack
- **Frontend**: React Native, TypeScript
- **Backend**: Supabase
- **Navigation**: React Navigation
- **State Management**: React Context API

## Setup / Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/frozenchewingum/user-authentication-demo-app.git
   cd user-authentication-demo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory.
   - Add your Supabase credentials:
     ```env
     SUPABASE_URL=your-supabase-url
     SUPABASE_ANON_KEY=your-anon-key
     ```

4. Start the development server:
   ```bash
   npm run start
   ```

5. Run the app on an emulator or physical device:
   ```bash
   npm run android # For Android
   npm run ios     # For iOS
   ```

## How It Works

1. **Authentication Flow**:
   - Users can sign up or log in using their credentials.
   - Authentication state is managed using React Context API.

2. **Navigation**:
   - Upon successful login, users are redirected to the Home screen.
   - Unauthenticated users are redirected to the Sign-In screen.

3. **Logout**:
   - Users can log out, which clears their session and redirects them to the Sign-In screen.

## Usage / Demo

### Screenshots

#### Sign-In
<img src="assets/screenshots/signin.jpg" width="360">

#### Sign-Up
<img src="assets/screenshots/signup.jpg" width="360">

#### Home
<img src="assets/screenshots/home.jpg" width="360">

### Demo
<img src="assets/gif/demo.gif" width="360">

### Try out the app !
[Download APK](https://drive.google.com/file/d/1DmW0ppqV6MHbcfspVaMlHVP5HFXdNlmX/view?usp=sharing)
---

### License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
