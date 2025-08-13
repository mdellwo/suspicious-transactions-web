from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import IsolationForest

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")
async def upload_transactions(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)
    df['date'] = pd.to_datetime(df['date'])
    df['hour'] = df['date'].dt.hour
    df['day_of_week'] = df['date'].dt.dayofweek

    for col in ['merchant', 'location', 'transaction_type']:
        if col in df.columns:
            df[col] = LabelEncoder().fit_transform(df[col])
        else:
            df[col] = 0

    features = ['amount', 'hour', 'day_of_week', 'merchant', 'location', 'transaction_type']
    X = StandardScaler().fit_transform(df[features])

    model = IsolationForest(contamination=0.01, random_state=42)
    df['anomaly_score'] = model.fit_predict(X)
    df['suspicious'] = df['anomaly_score'] == -1

    return df.to_dict(orient='records')
