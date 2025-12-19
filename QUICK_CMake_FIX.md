# Quick Fix: CMake C++ Compiler Error

## The Problem
CMake can't find the C++ compiler. Flutter Windows desktop needs Visual Studio.

## Easiest Solution

### Install Visual Studio Community (Free)

1. **Download**: https://visualstudio.microsoft.com/downloads/
   - Click **"Community"** (free version)

2. **Install**:
   - Run the installer
   - **IMPORTANT**: Check **"Desktop development with C++"** workload
   - Click **Install** (takes 10-15 minutes)

3. **Restart Android Studio**

4. **That's it!** CMake will automatically find Visual Studio's compiler.

## Alternative: If You Only Build for Android

If you **only need Android builds** and don't care about Windows desktop:
- **Ignore the CMake error** - it won't affect Android builds
- Android builds work independently of Windows desktop

## Verify

After installing Visual Studio, run:
```powershell
where.exe cl.exe
```

Should show: `C:\Program Files\Microsoft Visual Studio\...\cl.exe`

## Status

✅ **CMakeLists.txt** updated to auto-detect Visual Studio
✅ Ready to install Visual Studio

**Note**: The CMake error only affects Windows desktop builds. Android builds work fine without it!

