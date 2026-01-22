# Campus Navigation System - Complete Guide

## ✅ SYSTEM STATUS: FULLY OPERATIONAL

Both backend and frontend servers are currently running!

---

## 🚀 Quick Start (Servers Already Running)

### Access Your Application:

1. **Main Frontend**: http://localhost:8888/index.html
2. **Test Backend**: http://localhost:8888/test_backend.html
3. **Simple Test**: http://localhost:8888/simple_test.html
4. **Backend API**: http://localhost:5000

---

## 📊 View Database Data

Run this command in a new terminal:

```powershell
cd C:\Users\keert\OneDrive\Desktop\Campus_Navigation\backend
python view_data.py
```

---

## 🔄 If You Need to Restart Servers

### Stop Current Servers:
- Press `Ctrl + C` in the terminal windows

### Start Backend:
```powershell
cd C:\Users\keert\OneDrive\Desktop\Campus_Navigation\backend
python app.py
```

### Start Frontend Server:
```powershell
cd C:\Users\keert\OneDrive\Desktop\Campus_Navigation
python -m http.server 8888
```

---

## 🧪 Testing Guide

### 1. Test Backend Connection
Visit: http://localhost:5000
Expected: `{"message": "Backend running successfully ✅"}`

### 2. Test Frontend
Visit: http://localhost:8888/simple_test.html
Should show: "✓ SUCCESS! Backend is connected!"

### 3. Test API Endpoints

**Get all locations:**
```
http://localhost:5000/locations
```

**Add a location (using PowerShell):**
```powershell
Invoke-RestMethod -Uri http://localhost:5000/add_location -Method POST -ContentType "application/json" -Body '{"name":"Library","latitude":11.0168,"longitude":76.9558,"info":"Main Library"}'
```

**Log user activity:**
```powershell
Invoke-RestMethod -Uri http://localhost:5000/log_activity -Method POST -ContentType "application/json" -Body '{"username":"student123","activity":"Searched for library"}'
```

---

## 📁 Project Structure

```
Campus_Navigation/
├── backend/
│   ├── app.py                 # Flask server (PORT 5000)
│   ├── models.py              # Database models
│   ├── requirements.txt       # Python dependencies
│   ├── view_data.py          # Database viewer script
│   └── instance/
│       └── database.db       # SQLite database
├── frontend/
│   ├── index.html            # Main application
│   ├── test_backend.html     # Backend testing page
│   ├── simple_test.html      # Simple connection test
│   ├── diagnose.html         # Diagnostic tool
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── main.js           # API_BASE = http://localhost:5000
│       ├── auth.js
│       ├── map.js
│       ├── navigation.js
│       ├── admin.js
│       └── voice.js
└── HOW_TO_RUN.md            # This file
```

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/locations` | Get all locations |
| POST | `/add_location` | Add new location |
| POST | `/log_activity` | Log user activity |
| POST | `/log_navigation` | Log real-time coordinates |
| GET | `/get_navigation/<username>` | Get navigation logs |
| POST | `/log_history` | Store navigation history |
| GET | `/get_history/<username>` | Get user history |

---

## 🗄️ Database Tables

1. **locations** - Campus locations with coordinates
2. **user_activities** - User activity logs
3. **navigation_logs** - Real-time navigation tracking
4. **user_history** - Completed navigation records

---

## ⚠️ Important Notes

### Browser Access:
- ✅ **CORRECT**: http://localhost:8888/index.html
- ❌ **WRONG**: file:///C:/Users/.../index.html

### Clear Cache:
If you see "Failed to Fetch" errors:
1. Press `Ctrl + Shift + Delete`
2. Clear cached files
3. Hard refresh with `Ctrl + Shift + R`

### Port Usage:
- Backend: 5000
- Frontend: 8888

---

## 🎯 Current Status

✅ Backend running on http://localhost:5000
✅ Frontend server running on http://localhost:8888
✅ Database created with 4 tables
✅ CORS enabled
✅ API endpoints working
✅ Test location added successfully

---

## 📝 Example Usage

### Add Location via Frontend:
1. Open http://localhost:8888/test_backend.html
2. Fill in location details
3. Click "Add Location"
4. Run `python view_data.py` to see stored data

### View All Data:
```powershell
cd backend
python view_data.py
```

---

## 🐛 Troubleshooting

### "Failed to Fetch" Error:
- Make sure backend is running: `python app.py`
- Access via http:// not file://
- Clear browser cache

### Database Not Found:
- Database is in `backend/instance/database.db`
- Run `python app.py` to create it

### Port Already in Use:
- Change port in app.py: `app.run(port=5001)`
- Update API_BASE in js/main.js

---

## ✨ Everything is Working!

Your Campus Navigation System is fully operational with:
- ✅ Flask backend with SQLite database
- ✅ Real-time navigation logging
- ✅ User activity tracking
- ✅ Complete REST API
- ✅ Frontend integration

**Ready to use!** 🎉
