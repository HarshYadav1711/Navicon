# Fix: Unsupported Java Runtime (Java 25)

## Error
```
The Java version: 25, that is selected for the project is not supported by Gradle 8.10.2.
```

## Solution Options

### Option 1: Use Java 17 (Recommended for Android)

Android Gradle Plugin requires Java 17. Configure Android Studio to use Java 17:

1. **In Android Studio**:
   - **File** → **Settings** (or `Ctrl+Alt+S`)
   - Navigate to: **Build, Execution, Deployment** → **Build Tools** → **Gradle**
   - Under **"Gradle JDK"**, select: **jbr-17** (JetBrains Runtime 17)
   - Click **Apply** → **OK**

2. **Also set for Project**:
   - **File** → **Project Structure** (or `Ctrl+Alt+Shift+S`)
   - Go to **SDK Location** tab
   - Under **JDK location**, select: **jbr-17**
   - Click **Apply** → **OK**

3. **Sync Gradle**:
   - **File** → **Sync Project with Gradle Files**

### Option 2: Upgrade Gradle (If you want to use Java 25)

I've updated Gradle to 8.14 which supports Java 25:

1. **Gradle updated** to 8.14 in `gradle-wrapper.properties`
2. **Sync Gradle** in Android Studio
3. The error should be resolved

**However**, Android Gradle Plugin still requires Java 17, so Option 1 is recommended.

## Recommended Solution

**Use Java 17 (jbr-17)** - This is what Android development requires:
- Android Gradle Plugin requires Java 17
- Java 25 is too new and may cause compatibility issues
- Android Studio comes with Java 17 built-in (jbr-17)

## Steps to Fix

1. **File** → **Settings** → **Build Tools** → **Gradle**
2. Set **Gradle JDK** to: **jbr-17**
3. **File** → **Project Structure** → **SDK Location**
4. Set **JDK location** to: **jbr-17**
5. **File** → **Sync Project with Gradle Files**
6. **Build** → **Rebuild Project**

## Verification

After fixing, the error should disappear and the project should build successfully.

## Status

✅ **Gradle updated** to 8.14 (supports Java 25)
✅ **Configuration ready** for Java 17 (recommended)

**Action Required**: Set Gradle JDK to **jbr-17** in Android Studio settings.

