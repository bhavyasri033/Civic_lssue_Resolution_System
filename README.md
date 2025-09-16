# Civic Issue Resolution System - Mobile Apps

This project contains two separate React Native mobile applications built with Expo and NativeWind (Tailwind CSS):

## 📱 Citizen App
A mobile application for citizens to report and track civic issues.

### Features:
- **Authentication**: Sign up and login functionality
- **Dashboard**: Welcome screen with action buttons
- **Modern UI**: Clean, mobile-friendly design with Tailwind CSS
- **Navigation**: React Navigation for smooth screen transitions

### Screens:
- Signup Screen: Email + password registration
- Login Screen: Email + password authentication  
- Dashboard: Welcome message + "Submit Report" and "Track My Reports" buttons

## 🏛️ Administrator App
A mobile application for city administrators to manage civic issue reports.

### Features:
- **Secure Login**: Hardcoded admin credentials (admin@city.gov / admin123)
- **Dashboard**: Professional interface with mock reports table
- **Report Management**: View, update, and assign civic issues
- **Distinct Theme**: Professional slate color scheme

### Screens:
- Login Screen: Admin authentication with demo credentials
- Dashboard: Mock reports list with status tracking and action buttons

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device (for testing)

### Running the Citizen App

```bash
cd citizen-app
npm install
npm start
```

### Running the Administrator App

```bash
cd admin-app
npm install
npm start
```

### Testing on Device
1. Install Expo Go app on your mobile device
2. Scan the QR code displayed in the terminal
3. The app will load on your device

## 🎨 Design Features

### Citizen App
- **Color Scheme**: Blue theme (#2563eb)
- **UI Elements**: Rounded buttons, shadows, responsive design
- **Typography**: Clean, modern fonts with proper hierarchy

### Administrator App  
- **Color Scheme**: Professional slate theme (#475569)
- **UI Elements**: Professional cards, status badges, action buttons
- **Layout**: Organized dashboard with statistics and report management

## 📁 Project Structure

```
Civic_Issue_Resolution_System/
├── citizen-app/
│   ├── screens/
│   │   ├── SignupScreen.js
│   │   ├── LoginScreen.js
│   │   └── DashboardScreen.js
│   ├── App.js
│   ├── package.json
│   └── tailwind.config.js
├── admin-app/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   └── DashboardScreen.js
│   ├── App.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🔧 Technical Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **NativeWind**: Tailwind CSS for React Native
- **React Navigation**: Screen navigation
- **React Native Safe Area Context**: Safe area handling

## 📝 Notes

- Both apps are completely independent (separate folders/projects)
- Mock authentication logic (no backend integration)
- All apps are mobile-friendly and polished
- Professional UI design with distinct themes for each app

## 🎯 Demo Credentials

### Administrator App
- **Email**: admin@city.gov
- **Password**: admin123

### Citizen App
- Any email/password combination works for demo purposes
