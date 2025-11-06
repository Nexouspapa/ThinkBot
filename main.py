# server/main.py
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi.responses import JSONResponse
import requests
import json
import re


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # or "*" for all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/app/quiz")
def get_quiz():
    # ✅ STEP 1: Query your local LM model
    prompt = "Give 5 fun general knowledge multiple choice questions in JSON format only. Format each as: question, options (list), answer (index of correct option)."
    
    response = requests.post(
        "http://localhost:1234/v1/completions",  # LM Studio API
        headers={"Content-Type": "application/json"},
        json={
            "model": "mistral",  # or your current LM Studio model
            "prompt": prompt,
            "max_tokens": 800,
            "stop": None,
            "temperature": 0.7,
        }
    )

    lm_output = response.json()["choices"][0]["text"]
    
    # ✅ STEP 2: Extract JSON array using regex
    match = re.search(r"\[\s*{.*}\s*]", lm_output, re.DOTALL)
    if not match:
        return JSONResponse(status_code=500, content={"error": "❌ Failed to extract quiz from model output"})

    try:
        quiz_data = json.loads(match.group(0))
        return JSONResponse(content=quiz_data)
    except json.JSONDecodeError:
        return JSONResponse(status_code=500, content={"error": "❌ Extracted text is not valid JSON"})








