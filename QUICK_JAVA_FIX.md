# Quick Fix: Java 17 Required

## The Problem
Android Gradle plugin requires Java 17, but you're using Java 11.

## Easiest Solution (2 Minutes)

### Use Android Studio's Built-in Java 17

1. **Open Android Studio**
2. **File** → **Settings** (or press `Ctrl+Alt+S`)
3. Navigate to: **Build, Execution, Deployment** → **Build Tools** → **Gradle**
4. Under **"Gradle JDK"**, click the dropdown
5. Select: **jbr-17** (JetBrains Runtime 17)
6. Click **Apply** → **OK**
7. **File** → **Sync Project with Gradle Files**
8. Wait for sync to complete

**That's it!** Android Studio has Java 17 built-in, you just need to tell it to use it.

## Alternative: Install Java 17 System-Wide

If you prefer to install Java 17 on your system:

1. **Download**: https://adoptium.net/temurin/releases/
   - Version: **17 (LTS)**
   - OS: **Windows x64**
   - Package: **JDK**

2. **Install** to default location

3. **Set Environment Variable**:
   - `Win + R` → `sysdm.cpl` → **Advanced** → **Environment Variables**
   - Create/Edit `JAVA_HOME` = `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`
   - Edit `Path`, add: `%JAVA_HOME%\bin`

4. **Restart Android Studio**

## Verify

After fixing, run:
```powershell
java -version
```

Should show: `openjdk version "17.x.x"`

## Status

✅ **gradle.properties** updated with Java configuration
✅ Ready to configure in Android Studio

**Recommended**: Use Android Studio's built-in JDK 17 (Option 1) - it's the fastest!

