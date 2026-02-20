from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

TEAM = [
    {
        "id": 1,
        "name": "Joe Bowen",
        "role": "Team Lead",
        "github": "josephb333",
    },
    {
        "id": 2,
        "name": "Kyler Ayala",
        "role": "Integration / Dev Engineer",
        "github": "Kyler2424",
    },
    {
        "id": 3,
        "name": "Bart Beltran",
        "role": "Frontend Lead",
        "github": "BARTBELTRAN",
    },
    {
        "id": 4,
        "name": "Guiran Liu",
        "role": "Backend Lead",
        "github": "GuiG2023",
    },
    {
        "id": 5,
        "name": "Marcelo Delgado",
        "role": "Frontend Engineer",
        "github": "marcelodelgado07",
    },
    {
        "id": 6,
        "name": "Andres Pineda",
        "role": "GitHub Master & Assistant Integration Engineer",
        "github": "GoldenLazer",
    },
    {
        "id": 7,
        "name": "Binrong Zhu",
        "role": "Backend Engineer",
        "github": "Binrongz",
    }
]

@app.get("/")
def root():
    return {"status": "ok", "message": "Team03 Backend Running"}

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/team")
def get_team():
    return TEAM