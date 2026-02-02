# AfriRiders

AfriRiders is a full-featured food delivery mobile application built with React Native for both iOS and Android platforms.

## Developer Information

- **Developer**: Tinotenda Happy Biningu
- **Company**: Midleinc Technologies
- **App Name**: AfriRiders

## Features

- Light/Dark mode support
- Onboarding screens
- Register & Sign In
- Location services
- Search functionality
- Filters
- Restaurant Categories
- Shopping Cart - Add to Cart
- Promo Code support
- Payments - Credit Cards Management
- Favorites
- Order Tracking
- Profile Management
- Optimized for both iOS and Android
- Fully customizable codebase
- Highly-modularized code

## Installation

### Prerequisites

- Node.js (>=16)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. Install dependencies:
```bash
npm install
```

2. For iOS:
```bash
cd ios && pod install && cd ..
```

3. Run the app:

For Android:
```bash
npm run android
```

For iOS:
```bash
npm run ios
```

## Project Structure

```
AfriRiders/
├── src/
│   ├── navigation/       # Navigation configuration
│   ├── screens/          # All screen components
│   │   ├── Account/     # Authentication screens
│   │   ├── Home/        # Home screen
│   │   ├── Restaurant/  # Restaurant screens
│   │   ├── Profile/     # Profile management
│   │   └── ...
│   └── theme/           # Theme and styling
├── android/             # Android specific files
├── ios/                 # iOS specific files
└── App.js              # Main app entry point
```

## Theme

The app supports both light and dark modes. The theme can be toggled from the Profile screen. The primary color is `#7AC943` (green).

## Notes

- The app maintains the same design and theme as the original Codename One application
- All screens have been converted to React Native while preserving the original UI/UX
- The app name has been updated to "AfriRiders" throughout
- Developer information has been updated to reflect Tinotenda Happy Biningu from Midleinc Technologies

## License

Apache 2.0

