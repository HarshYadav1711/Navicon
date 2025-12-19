# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- Flutter 3.0+ installed (see [FLUTTER_INSTALLATION.md](FLUTTER_INSTALLATION.md) if not installed)
- Supabase account (free tier works)
- Git (optional)

> **Note**: If Flutter is not installed, see [FLUTTER_INSTALLATION.md](FLUTTER_INSTALLATION.md) for installation instructions.

## Step 1: Set Up Supabase Database

1. **Create a Supabase project**:
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for it to initialize (2-3 minutes)

2. **Run database migrations**:
   - Go to your Supabase project dashboard
   - Navigate to **SQL Editor**
   - Copy and paste the contents of `backend/database/migrations/001_create_tasks_table.sql`
   - Click **Run**
   - Repeat for `backend/database/migrations/002_create_task_history_table.sql`

3. **Get your credentials**:
   - Go to **Settings** → **API**
   - Copy:
     - **Project URL** (you'll need this)
     - **anon public key** (you'll need this)

## Step 2: Set Up Backend

1. **Navigate to backend directory**:
```bash
cd backend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create environment file**:
   - Create a file named `.env` in the `backend` directory
   - Add the following (replace with your actual values):

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-anon-key-here
PORT=3000
NODE_ENV=development
```

4. **Start the backend server**:
```bash
npm start
```

You should see:
```
Server running on port 3000
Environment: development
```

5. **Test the API** (optional):
   - Open browser: `http://localhost:3000/health`
   - Should return: `{"success":true,"message":"Server is healthy",...}`

## Step 3: Set Up Flutter App

> **⚠️ Important**: Make sure Flutter is installed and in your PATH. If you see "flutter is not recognized", see [FLUTTER_INSTALLATION.md](FLUTTER_INSTALLATION.md).

1. **Verify Flutter is installed**:
```bash
flutter --version
```
If this fails, install Flutter first (see FLUTTER_INSTALLATION.md).

2. **Open a new terminal** (keep backend running)

3. **Navigate to Flutter app directory**:
```bash
cd flutter_app
```

4. **Install Flutter dependencies**:
```bash
flutter pub get
```

4. **Update API URL**:
   - Open `flutter_app/lib/providers/task_provider.dart`
   - Find line with `const baseUrl = ...`
   - Change it to:
   ```dart
   const baseUrl = 'http://localhost:3000';
   ```
   - **Note**: For Android emulator, use `http://10.0.2.2:3000` instead
   - **Note**: For iOS simulator, `localhost` works fine
   - **Note**: For physical device, use your computer's IP address (e.g., `http://192.168.1.100:3000`)

5. **Run the Flutter app**:
```bash
flutter run
```

## Step 4: Test the Application

1. **Create a test task**:
   - Click the floating action button (+)
   - Enter:
     - Title: "Schedule safety meeting"
     - Description: "Urgent: Schedule a safety meeting with John Smith at Building A on 12/25/2024"
   - Click Submit
   - Notice the auto-classification (should detect: category=safety, priority=high)

2. **View tasks**:
   - Tasks appear in the list
   - Statistics cards show counts by status

3. **Filter tasks**:
   - Click the filter icon in the app bar
   - Select filters and click "Apply Filters"

## Troubleshooting

### Backend Issues

**"Missing SUPABASE_URL or SUPABASE_KEY"**:
- Make sure `.env` file exists in `backend/` directory
- Check that environment variables are set correctly

**"Database connection test failed"**:
- Verify Supabase URL and key are correct
- Make sure you ran the database migrations
- Check Supabase project is active

**Port already in use**:
- Change `PORT=3000` to another port (e.g., `PORT=3001`) in `.env`
- Update Flutter app's API URL accordingly

### Flutter Issues

**"Connection refused" or "Network error"**:
- Make sure backend is running
- Check API URL in `task_provider.dart`
- For Android emulator, use `http://10.0.2.2:3000`
- For physical device, use your computer's local IP address

**"Package not found"**:
- Run `flutter pub get` again
- Make sure you're in the `flutter_app` directory

**Build errors**:
- Run `flutter clean` then `flutter pub get`
- Make sure Flutter SDK is up to date: `flutter --version`

## Running Tests

**Backend tests**:
```bash
cd backend
npm test
```

## Development Mode

**Backend with auto-reload**:
```bash
cd backend
npm run dev
```

**Flutter with hot reload**:
- Just save files, Flutter will hot reload automatically
- Press `r` in terminal to hot reload manually
- Press `R` to hot restart

## Next Steps

- Read `README.md` for detailed documentation
- Check `backend/SETUP.md` for backend-specific setup
- See `backend/DEPLOYMENT.md` for deployment instructions

