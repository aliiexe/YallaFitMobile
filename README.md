# YallaFit Mobile App 🏋️

React Native mobile application for YallaFit fitness platform using Expo Go.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- Expo Go app on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- YallaFit backend running on `http://localhost:5025`

### Installation

```bash
cd YallaFitMobile
npm install
```

### Running the App

```bash
npm start
```

Then scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 📱 Features Implemented (Sprint 1 & 2)

### ✅ Core Infrastructure
- [x] Expo Router navigation
- [x] TypeScript configuration
- [x] API client with Axios
- [x] Secure storage (JWT tokens)
- [x] Authentication context
- [x] Design system (colors, spacing, typography)

### ✅ Authentication Flow
- [x] Welcome/Landing screen
- [x] Login screen with validation
- [x] Registration screen with role selection (Coach/Sportif)
- [x] Role-based navigation (Admin, Coach, Sportif dashboards)
- [x] Protected routes
- [x] Logout functionality

###UI Components
- [x] Button component gradient styles, loading states)
- [x] Input component (with password toggle, validation)
- [x] Card components
- [x] Stat cards

## 🏗️ Project Structure

```
YallaFitMobile/
├── app/                          # Expo Router screens
│   ├── (auth)/                  # Auth flow screens
│   │   ├── welcome.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (admin)/                 # Admin screens
│   │   └── dashboard.tsx
│   ├── (coach)/                 # Coach screens
│   │   └── dashboard.tsx
│   ├── (sportif)/               # Sportif screens
│   │   └── dashboard.tsx
│   ├── _layout.tsx              # Root layout
│   └── index.tsx                # Entry point
├── components/                   # Reusable components
│   ├── common/
│   │   ├── Button.tsx
│   │   └── Input.tsx
│   ├── auth/
│   ├── training/
│   ├── nutrition/
│   └── charts/
├── services/                     # API services
│   ├── api.ts                   # Axios client
│   ├── auth.service.ts          # Auth API
│   └── storage.ts               # Secure storage
├── contexts/                     # React contexts
│   └── AuthContext.tsx          # Auth state management
├── types/                        # TypeScript types
│   └── index.ts
├── constants/                    # App constants
│   ├── colors.ts                # Design system
│   └── config.ts                # API config
└── utils/                        # Helper functions
```

## 🎨 Design System

### Colors
- **Primary**: `#FF6B35` (Orange gradient)
- **Background**: `#0A0A0A` (Dark)
- **Surface**: `#1A1A1A`
- **Text**: `#FFFFFF`

### Key Features
- Dark mode by default
- Gradient buttons
- Glassmorphic effects
- Smooth animations
- Consistent spacing

## 🔗 API Integration

Backend URL: `http://localhost:5025`

### Implemented Services
- **Auth Service**: Login, register, logout
- **Storage Service**: Secure token and user data storage

### API Endpoints Used
- `POST /api/Auth/login`
- `POST /api/Auth/register`

## 📋 Next Steps (Upcoming Sprints)

### Sprint 3: Admin Features
- [ ] User management (CRUD)
- [ ] Program management for admins
- [ ] Exercise library management
- [ ] Statistics and analytics

### Sprint 4: Coach Features
- [ ] Coach dashboard with stats
- [ ] Athlete management
- [ ] Program creation and editing
- [ ] Session management

### Sprint 5-10: Sportif Features
- [ ] Training session UI
- [ ] Program enrollment
- [ ] Nutrition plan generator
- [ ] Photo analysis
- [ ] Progress tracking
- [ ] Biometric data management

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 54)
- **Language**: TypeScript
- **Navigation**: Expo Router v6
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Storage**: Expo SecureStore + AsyncStorage
- **UI**: Custom components with LinearGradient

## 📱 Testing

### Test Credentials
You can register new users directly in the app or use existing credentials from your backend.

### Test Flow
1. Start the backend: `cd YallaFitBackend/YallaFit && dotnet run`
2. Start the mobile app: `cd YallaFitMobile && npm start`
3. Scan QR code with Expo Go
4. Register as Sportif or Coach
5. Login and explore the dashboard

## 🐛 Known Issues

- Package version warnings (non-blocking, app works fine)
- Onboarding screens not yet implemented
- Most features are placeholders (coming in next sprints)

## 📄 License

Part of the YallaFit platform.

---

**Version**: 1.0.0  
**Last Updated**: December 22, 2025  
**Status**: Sprint 1 & 2 Complete ✅
