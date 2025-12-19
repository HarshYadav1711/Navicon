# Fix: CMake C++ Compiler Error

## Error
```
CMake Error: The CMAKE_CXX_COMPILER: C:/msys64/mingw64/bin/g++.exe is not a full path to an existing compiler tool.
```

## Problem
CMake is trying to use MinGW (msys64) which isn't installed or configured. Flutter Windows desktop builds require Visual Studio with C++ workload.

## Solution

### Option 1: Install Visual Studio with C++ Workload (Recommended)

1. **Download Visual Studio**:
   - Go to: https://visualstudio.microsoft.com/downloads/
   - Download **Visual Studio Community** (free)

2. **Install with C++ Workload**:
   - Run the installer
   - Select **"Desktop development with C++"** workload
   - This includes:
     - MSVC compiler
     - Windows SDK
     - CMake tools
   - Click **Install**

3. **Restart Android Studio/IDE**

4. **Verify Installation**:
   ```powershell
   where.exe cl.exe
   ```
   Should show Visual Studio compiler path

### Option 2: Configure CMake to Use Visual Studio

I've updated `CMakeLists.txt` to automatically find Visual Studio compiler. If you have Visual Studio installed:

1. **Restart Android Studio**
2. **Clean and rebuild**:
   ```bash
   cd flutter_app
   flutter clean
   flutter pub get
   ```

### Option 3: Skip Windows Desktop Builds (If Not Needed)

If you only need Android builds, you can ignore Windows desktop errors. They won't affect Android builds.

## Quick Check

Run this to see if Visual Studio compiler is available:
```powershell
where.exe cl.exe
```

If it shows a path, Visual Studio is installed. If not, install it (Option 1).

## After Installing Visual Studio

1. **Restart Android Studio**
2. **File** → **Sync Project with Gradle Files**
3. **Build** → **Clean Project**
4. **Build** → **Rebuild Project**

The CMake error should be resolved.

## Status

✅ **CMakeLists.txt updated** to auto-detect Visual Studio compiler
✅ **Configuration ready** for Visual Studio

**Action Required**: Install Visual Studio with C++ workload if not already installed.

