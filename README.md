# Maths Practice

Offline maths drills built with Expo SDK 58 (React Native 0.88). No login, no backend.

## Run
    npm install
    npx expo start
Then press `a` for Android, or scan the QR code with Expo Go (it must support SDK 58).

## Build for Google Play
    npm install -g eas-cli
    eas build -p android --profile production

Change `android.package` in app.json before your first upload; it cannot be changed afterwards.

## Features
Addition, subtraction, multiplication, division and mixed practice; three levels;
10-question sets or 60-second sprints; corrections review; best scores saved on the device.
