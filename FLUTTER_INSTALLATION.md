# Flutter Installation Guide for Windows

## Option 1: Quick Install (Recommended)

### Step 1: Download Flutter SDK

1. Go to [flutter.dev/docs/get-started/install/windows](https://flutter.dev/docs/get-started/install/windows)
2. Download the latest Flutter SDK zip file
3. Extract it to a location like `C:\src\flutter` (avoid spaces in path)

### Step 2: Add Flutter to PATH

1. **Open System Environment Variables**:
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to **Advanced** tab → **Environment Variables**

2. **Edit PATH**:
   - Under **User variables**, find `Path` and click **Edit**
   - Click **New** and add: `C:\src\flutter\bin` (or your Flutter installation path)
   - Click **OK** on all dialogs

3. **Restart your terminal/IDE** (important!)

### Step 3: Verify Installation

Open a **new** terminal/PowerShell and run:
```bash
flutter --version
```

You should see Flutter version information.

### Step 4: Run Flutter Doctor

```bash
flutter doctor
```

This will check for required dependencies and guide you through any missing components.

## Option 2: Using Chocolatey (If you have it)

```bash
choco install flutter
```

## Option 3: Using Git (For developers)

```bash
git clone https://github.com/flutter/flutter.git -b stable
# Then add to PATH as in Step 2 above
```

## Common Issues & Solutions

### Issue: "Flutter is not recognized"
**Solution**: 
- Make sure you added Flutter to PATH correctly
- **Restart your terminal/IDE** (this is crucial!)
- Verify with: `echo $env:PATH` (should show your Flutter path)

### Issue: "Android toolchain not found"
**Solution**: 
- Install Android Studio
- Or use Flutter for web/desktop only (no Android Studio needed)

### Issue: "Visual Studio not found" (for Windows desktop)
**Solution**: 
- Install Visual Studio with "Desktop development with C++" workload
- Or skip desktop development if you only need mobile/web

## Quick Test After Installation

1. **Restart your terminal/IDE**
2. Run:
```bash
flutter --version
flutter doctor
```
3. Navigate to Flutter app:
```bash
cd flutter_app
flutter pub get
```

## Alternative: Run Backend Only (Skip Flutter for Now)

If you want to test the backend API first without installing Flutter:

1. Start the backend server (see QUICK_START.md)
2. Test API endpoints using:
   - Postman
   - Browser (for GET requests)
   - curl commands
   - Or any REST client

The backend is fully functional without Flutter!

