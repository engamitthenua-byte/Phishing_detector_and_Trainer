@echo off
echo ===================================================
echo Starting Advanced Phishing Detection System
echo ===================================================

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && echo Installing Backend Dependencies... && npm install && echo Starting Backend... && npm start"

echo Starting ML Service...
start "ML Service" cmd /k "cd ml_service && echo Installing ML Dependencies... && pip install -r requirements.txt && echo Starting Python ML Microservice... && python app.py"

echo Starting Frontend Development Server...
start "Frontend" cmd /k "cd frontend && echo Installing Frontend Dependencies... && npm install && echo Starting React Vite Server... && npm run dev"

echo Waiting 10 seconds for all services to initialize...
timeout /t 10

echo Opening Application in Browser...
start http://localhost:5173

echo ===================================================
echo All services have been launched!
echo If you recently updated the code and do not see changes, 
echo please close the 3 command windows and double-click start.bat again to restart.
echo ===================================================
pause
