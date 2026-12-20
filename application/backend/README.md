# Backend (FastAPI)

## Run locally

1. Create your local config. `.env` is git-ignored, so your credentials stay on your machine:

       cp .env.example .env

   Then edit `.env` with your MySQL credentials and a long random `JWT_SECRET_KEY`.

2. Install dependencies and start the server:

       python3 -m venv .venv
       source .venv/bin/activate
       pip install -r requirements.txt
       uvicorn app.main:app --reload

## Run tests

    pytest
