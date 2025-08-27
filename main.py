from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timedelta
app = FastAPI(title="MedAlert ML (mock)")

class In(BaseModel):
    name: str = None
    sku: str = None

@app.get('/health')
def health(): return {'ok':True}

@app.post('/analyze')
def analyze(payload: In):
    expiry = (datetime.utcnow().date() + timedelta(days=365)).isoformat()
    return {'medicine_name': payload.name or 'Unknown', 'expiry_date': expiry, 'confidence': 0.8}
