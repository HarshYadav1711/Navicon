# Network Error Fix

## Issue
The Flutter app shows "Network error. Please try again." when trying to connect to the backend.

## Root Cause
Android 9+ blocks cleartext HTTP traffic by default for security. Since the backend uses HTTP (not HTTPS), we need to explicitly allow it.

## Solution Applied

1. ✅ Created network security configuration file
2. ✅ Updated AndroidManifest.xml to allow cleartext traffic
3. ✅ Added specific domains (localhost, 10.0.2.2, your IP)

## Next Steps

### 1. Rebuild the App

Since we changed Android configuration files, you need to rebuild:

```bash
cd flutter_app
flutter clean
flutter pub get
flutter run -d 10BF5T1LU90043G
```

### 2. Make Sure Backend is Running

In a **separate terminal**:
```bash
cd backend
npm start
```

Verify it's running:
- Open browser: `http://localhost:3000/health`
- Should return: `{"success":true,...}`

### 3. Verify API URL

Check `flutter_app/lib/providers/task_provider.dart`:
- For physical Android device: `http://192.168.29.42:3000` ✅ (already set)
- For Android emulator: `http://10.0.2.2:3000`
- For Windows/Web: `http://localhost:3000`

### 4. Test Connection

After rebuilding, the app should connect successfully!

## If Still Not Working

1. **Check firewall**: Windows Firewall might be blocking port 3000
   - Allow Node.js through firewall
   - Or temporarily disable firewall for testing

2. **Verify IP address**: Make sure `192.168.29.42` is still your computer's IP
   ```powershell
   ipconfig
   ```
   Look for IPv4 Address under your active network adapter

3. **Test from device browser**: On your Android device, open Chrome and go to:
   `http://192.168.29.42:3000/health`
   - If this works, the network is fine
   - If this fails, it's a network/firewall issue

4. **Check backend logs**: Look at the backend terminal for incoming requests

## Quick Test

1. Backend running ✅
2. Rebuild app: `flutter clean && flutter pub get && flutter run -d 10BF5T1LU90043G`
3. App should now connect! 🎉

