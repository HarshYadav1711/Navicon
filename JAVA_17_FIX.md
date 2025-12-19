# Fix: Android Gradle Plugin Requires Java 17

## Error
```
Android Gradle plugin requires Java 17 to run. You are currently using Java 11.
Your current JDK is located in C:\Program Files\Microsoft\jdk-11.0.16.101-hotspot
```

## Solution

### Option 1: Install Java 17 (Recommended)

1. **Download Java 17**:
   - Go to: https://adoptium.net/temurin/releases/
   - Select: **Version 17 (LTS)**
   - Select: **Windows x64**
   - Download: **JDK** (not JRE)

2. **Install Java 17**:
   - Run the installer
   - Install to default location: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`

3. **Set JAVA_HOME Environment Variable**:
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to **Advanced** tab → **Environment Variables**
   - Under **System variables**, find or create `JAVA_HOME`
   - Set value to: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot` (your actual path)
   - Click **OK**

4. **Update PATH**:
   - In **System variables**, find `Path`
   - Edit and add: `%JAVA_HOME%\bin`
   - Move it to the top of the list
   - Click **OK**

5. **Restart Android Studio/IDE**

### Option 2: Use Android Studio's Bundled JDK

Android Studio comes with JDK 17. Configure it:

1. **In Android Studio**:
   - **File** → **Settings** (or **Android Studio** → **Preferences** on Mac)
   - Navigate to: **Build, Execution, Deployment** → **Build Tools** → **Gradle**
   - Under **Gradle JDK**, select: **jbr-17** (JetBrains Runtime 17)
   - Click **Apply** → **OK**

2. **Or set in gradle.properties**:
   - The file has been updated with `org.gradle.java.home=`
   - You can set it to Android Studio's JDK path if needed

### Option 3: Quick Fix - Set JDK in gradle.properties

If you have Java 17 installed elsewhere, update `android/gradle.properties`:

```properties
org.gradle.java.home=C:\\Program Files\\Eclipse Adoptium\\jdk-17.x.x-hotspot
```

Replace with your actual Java 17 path.

## Verify Java Version

After installing/configuring, verify:

```powershell
java -version
# Should show: openjdk version "17.x.x"
```

## After Fixing

1. **Close Android Studio** completely
2. **Reopen** the project
3. **Sync Gradle**: File → Sync Project with Gradle Files
4. **Build**: Build → Rebuild Project

## Quick Commands

```powershell
# Check current Java version
java -version

# Check JAVA_HOME
echo $env:JAVA_HOME

# Set JAVA_HOME temporarily (for testing)
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot"
```

## Recommended: Use Android Studio's JDK

The easiest solution is to use Android Studio's bundled JDK 17:
1. File → Settings → Build Tools → Gradle
2. Set Gradle JDK to: **jbr-17**
3. Apply and sync

This avoids installing Java 17 separately!

