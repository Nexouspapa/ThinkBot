# ThinkBot
🎮 AI Powered ThinkBot — A futuristic quiz game built with React + FastAPI + LM Studio (Mistral) that generates new general knowledge questions using local AI. Fully offline, fun, and interactive!

🧩 Step 1: Start LM Studio
 *Open LM Studio → Load your model (e.g., Mistral 7B).
 *Start the API Server at http://localhost:1234.
 *Confirm with browser: http://localhost:1234/v1/models

💻 Step 2: Run Backend (FastAPI)
Commands (Windows PowerShell):cd smart-quiz-app\server
                              python -m venv venv
                              .\venv\Scripts\activate
                              pip install fastapi uvicorn requests python-dotenv
                              uvicorn main:app --reload --port 8000

Backend runs at:
👉 http://localhost:8000/app/quiz

🖥️ Step 3: Run Frontend (React)
Commands:cd smart-quiz-app/client
         npm install
         npm start
Frontend runs at:
👉 http://localhost:3000
