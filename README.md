# TestTask - Mobile Application

A React Native mobile application with IP detection, image gallery, and real-time cryptocurrency market data.

## Features

### 📱 Three Main Screens

1. **IP Detection Screen**
   - Automatic detection of user's IP address and ISP provider
   - Manual IP lookup with form input
   - Displays comprehensive IP information (location, ISP, timezone, etc.)
   - Horizontal scrolling image gallery
   - Click on images to view details

2. **Details Screen**
   - Displays selected image from the gallery
   - Shows current IP information
   - Clean, organized view of all data

3. **Market Screen**
   - Real-time cryptocurrency market data (BTC/USDT)
   - WebSocket connection to Binance API
   - Live price updates
   - Trade information (buy/sell, quantity, total value)

## Technical Stack

- **React Native**: 0.82.1
- **React Navigation**: 6.x (Bottom Tabs)
- **Redux Toolkit**: State management
- **TypeScript**: Full type safety
- **Axios**: HTTP client for API requests
- **WebSocket**: Real-time data streaming

## APIs Used

- **IP Geolocation**: [ipwho.is](https://ipwho.is/)
- **Market Data**: [Binance WebSocket API](wss://stream.binance.com:443/ws/btcusdt)

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── IPInput.tsx
│   ├── IPInfoCard.tsx
│   ├── ImageSlider.tsx
│   ├── MarketDataCard.tsx
│   └── index.ts
├── screens/           # Application screens
│   ├── IPDetectionScreen.tsx
│   ├── DetailsScreen.tsx
│   ├── MarketScreen.tsx
│   └── index.ts
├── navigation/        # Navigation configuration
│   ├── BottomTabNavigator.tsx
│   └── index.ts
├── redux/             # Redux state management
│   ├── slices/
│   │   ├── ipDataSlice.ts
│   │   └── imageSlice.ts
│   ├── store.ts
│   ├── hooks.ts
│   └── index.ts
├── services/          # API and WebSocket services
│   ├── ipService.ts
│   └── websocketService.ts
├── types/             # TypeScript type definitions
│   └── index.ts
└── utils/             # Utility functions and constants
    └── constants.ts
```

## Installation & Setup

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: v20 or higher
- **npm**: Latest version
- **Android Studio**: For Android development
- **Xcode**: For iOS development (macOS only)
- **React Native CLI**: `npm install -g react-native-cli`

### Step-by-Step Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd TestTask
```

#### 2. Install Dependencies
```bash
npm install
```

This will install all required npm packages including:
- React Native
- React Navigation
- Redux Toolkit
- Axios and other dependencies

#### 3. Platform-Specific Setup

##### For iOS (macOS only)
```bash
cd ios
pod install
cd ..
```

##### For Android

**⚠️ Important: NDK Requirements**

This project uses **React Native 0.82.1** which requires specific Android build tools. If you encounter NDK-related errors, follow these steps:

1. Open **Android Studio**
2. Go to **Settings/Preferences** → **Languages & Frameworks** → **Android SDK**
3. Navigate to the **SDK Tools** tab
4. Check **Show Package Details**
5. Under **NDK (Side by side)**, install **NDK version 26.x** or the version compatible with **Build Tools 36**
6. Under **CMake**, ensure the latest version is installed
7. Click **Apply** and wait for the download to complete

**Build Tools 36 Setup:**
- Ensure you have **Build Tools 36** installed from Android Studio SDK Manager
- The project uses `buildToolsVersion = "36.0.0"` in `android/build.gradle`

#### 4. Run the Application

##### Run on Android
```bash
npm run android
```

Or alternatively:
```bash
npx react-native run-android
```

**Make sure:**
- An Android emulator is running, OR
- A physical Android device is connected via USB with USB debugging enabled

##### Run on iOS (macOS only)
```bash
npm run ios
```

Or alternatively:
```bash
npx react-native run-ios
```

### Troubleshooting

#### Android Issues

**NDK/Build Tools Error:**
```
Error: NDK is not installed or configured properly
```
**Solution:** Follow the NDK installation steps mentioned above in the Android setup section.

**Gradle Build Failure:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

**Metro Bundler Issues:**
```bash
npm start -- --reset-cache
```

#### iOS Issues

**Pod Installation Failure:**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

**Build Errors:**
- Clean build folder in Xcode: `Product → Clean Build Folder`
- Or use: `xcodebuild clean`

### Development Commands

**Start Metro Bundler:**
```bash
npm start
```

**Clear Cache and Restart:**
```bash
npm start -- --reset-cache
```

**Run on Specific Device:**
```bash
# Android
npx react-native run-android --deviceId=<device-id>

# iOS
npx react-native run-ios --device="<device-name>"
```

## Running Tests

The application includes Jest tests for all components:

```bash
npm test
```

Test coverage includes:
- IPInput component
- IPInfoCard component
- ImageSlider component
- MarketDataCard component

## Configuration

### Screen Orientation

The application is locked to **portrait mode only** on both iOS and Android:

- **Android**: `android/app/src/main/AndroidManifest.xml`
- **iOS**: `ios/TestTask/Info.plist`

## Key Features Implementation

### IP Detection

- Uses `ipwho.is` API for geolocation
- Automatic detection on app launch
- Manual IP lookup with validation
- Displays comprehensive information:
  - IP address
  - ISP provider and organization
  - Country, city, and region
  - GPS coordinates
  - Timezone information

### Image Gallery

- Horizontal scrolling slider
- Remote images from Picsum
- Smooth navigation between images
- Touch interaction to navigate to details

### Real-time Market Data

- WebSocket connection to Binance
- Live BTC/USDT price updates
- Trade information:
  - Current price
  - Trade quantity
  - Total value
  - Buy/Sell indicator
  - Timestamp

### State Management

- Redux Toolkit for centralized state management
- Two slices: IP data and selected image
- Typed Redux hooks (useAppDispatch, useAppSelector)
- Local state management with useState and useEffect
- Clean separation of concerns

See [REDUX_DOCUMENTATION.md](REDUX_DOCUMENTATION.md) for detailed Redux implementation.

## Dependencies

Main dependencies:
```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/bottom-tabs": "^6.x",
  "@reduxjs/toolkit": "^2.x",
  "react-redux": "^9.x",
  "react-native-screens": "^3.x",
  "react-native-gesture-handler": "^2.x",
  "axios": "^1.x",
  "@react-native-community/netinfo": "^11.x"
}
```

Dev dependencies:
```json
{
  "@testing-library/react-native": "^12.x",
  "@types/jest": "^29.x",
  "typescript": "^5.x"
}
```

## Architecture Decisions

1. **Component-Based Architecture**: All UI elements are broken down into reusable components
2. **Type Safety**: Full TypeScript implementation for better code quality
3. **Service Layer**: Separate services for API calls and WebSocket connections
4. **Redux Toolkit**: Centralized state management with typed hooks
5. **Modern Navigation**: React Navigation 6 with bottom tabs

## Screen Orientation Lock

The application is configured to work in portrait mode only:

### Android Configuration
In `android/app/src/main/AndroidManifest.xml`:
```xml
<activity
  android:screenOrientation="portrait"
  ...
/>
```

### iOS Configuration
In `ios/TestTask/Info.plist`:
```xml
<key>UISupportedInterfaceOrientations</key>
<array>
  <string>UIInterfaceOrientationPortrait</string>
</array>
```

## Future Enhancements

- [ ] Add more cryptocurrency pairs
- [ ] Implement price alerts
- [ ] Add historical price charts
- [ ] Offline mode support
- [ ] User preferences storage
- [ ] Dark mode support

## License

This project is created for demonstration purposes.

## Author

Created as a test task for mobile development position.
