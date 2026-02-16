@echo off
echo ===================================================
echo Starting Phishing Detection System
echo ===================================================

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm install && npm start"

echo Starting ML Service...
start "ML Service" cmd /k "cd ml_service && pip install -r requirements.txt && python app.py"

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo Waiting for services to initialize...
timeout /t 10

echo Opening Application in Browser...
start http://localhost:5173

echo ===================================================
echo All services started!
echo Close the command windows to stop the services.
echo ===================================================
pause
