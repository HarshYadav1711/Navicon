# Quick Fix: Network Error

## Problem
The app shows "Network error. Please try again."

## Root Cause
Your computer's IP address changed from `192.168.29.42` to `192.168.29.136`.

## Solution Applied ✅

1. ✅ Updated API URL in `lib/providers/task_provider.dart` to `http://192.168.29.136:3000`
2. ✅ Added new IP to network security config
3. ✅ Backend is running and accessible

## Next Steps

### 1. Rebuild the App (REQUIRED)

The app needs to be rebuilt with the new IP address:

```bash
cd flutter_app
flutter clean
flutter pub get
flutter run -d 10BF5T1LU90043G
```

### 2. Verify Backend is Running

Make sure backend is running in a separate terminal:
```bash
cd backend
npm start
```

You should see: `Server running on port 3000`

### 3. Test Connection

After rebuilding, the app should connect!

## If IP Changes Again

If your IP address changes (common with DHCP), update it in:
- `flutter_app/lib/providers/task_provider.dart` (line 12)
- `flutter_app/android/app/src/main/res/xml/network_security_config.xml`

To find your current IP:
```powershell
ipconfig | Select-String -Pattern "IPv4"
```

Look for the IP in the `192.168.29.x` range (or your network range).

## Alternative: Use Static IP or Hostname

To avoid IP changes:
1. Set a static IP on your computer, OR
2. Use your computer's hostname (if on same network)

