from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from pathlib import Path

# Create app
app = FastAPI()

# Enable CORS (allows your React frontend to connect)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------- Data model --------
class Contact(BaseModel):
    name: str
    phone: str
    message: str

# -------- File storage --------
DATA_FILE = Path("leads.json")

def load_leads():
    if DATA_FILE.exists():
        try:
            return json.loads(DATA_FILE.read_text())
        except:
            return []
    return []

def save_leads(data):
    DATA_FILE.write_text(json.dumps(data, indent=2))

leads = load_leads()

# -------- Routes --------
@app.get("/")
def root():
    return {"status": "ok"}

@app.post("/api/contact")
def contact(data: Contact):
    item = data.dict()
    leads.append(item)
    save_leads(leads)
    return {"ok": True}

@app.get("/api/leads")
def get_leads():
    return leads
import os

port = int(os.environ.get("PORT", 10000))