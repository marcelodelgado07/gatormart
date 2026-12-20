# GatorMart – SFSU Campus Marketplace

GatorMart is a buy-and-sell marketplace for San Francisco State University students.
Only verified `@sfsu.edu` accounts can register, and buyers and sellers arrange
hand-offs at on-campus meetup spots.

Built by a 7-person team for CSC 648/848 (Software Engineering) at SFSU, Spring 2026.

## Features
- Registration and login restricted to SFSU email addresses (bcrypt password hashing, JWT sessions)
- Create, edit and manage listings with image uploads
- Search listings by keyword and category
- Buyer–seller messaging
- Meetup requests at SFSU campus locations

## Tech stack
- **Frontend:** React + Vite
- **Backend:** Python, FastAPI
- **Database:** MySQL
- **Deployment (during the course):** AWS EC2, NGINX reverse proxy

## Running locally
Backend (see [application/backend/README.md](application/backend/README.md)):
```bash
cd application/backend
cp .env.example .env      # then fill in your DB credentials and a JWT secret
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:
```bash
cd application/frontend
npm install
npm run dev
```

## Team
| Name | Role |
| --- | --- |
| Joseph Bowen | Team Lead |
| Guiran Liu | Backend Lead |
| Bart Beltran | Frontend Lead |
| Andres Pineda | GitHub Master & Integration |
| Kyler Simmons Ayala | Integration & Deployment Engineer |
| Binrong Zhu | Backend Engineer |
| Marcelo Delgado | Frontend Engineer |

## My Contributions
I was a Frontend Engineer on the 7-person team. My main work includes the following:
- **Messaging UI:** Built the buyer–seller messaging interface in React, including Buying/Selling conversation views, message threads with in-chat meetup requests, and unread-message alerts in the navbar.
- **API integration:** Replaced the home page's mock listings with live data from the FastAPI backend.
- **Project setup:** Created the base React template and About page components the team built on.
- **After the course:** Moved credentials and the JWT secret out of the code into environment variables before publishing.
