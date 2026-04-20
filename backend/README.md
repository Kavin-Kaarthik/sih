# TravelAI Backend (Django + DRF + SQLite)

## Setup

```bash
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell
pip install -r backend/requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver 0.0.0.0:8000
```

API base: `http://localhost:8000/api/`

## Apps
- users (custom user with role)
- vendors (vendors + offerings)
- poi (points of interest + photo recognition mock)
- tours (virtual tours)
- quizzes (quizzes + submit + leaderboard)
- community (profiles, posts, comments)
- payments (mock transactions)
- recommendations (preferences, recommendations, itinerary planner)
- sustainability (activity logging + carbon calculator)

## Notable endpoints
- POST `/api/poi/recognize/` (image multipart) → `{ landmark, facts[] }`
- GET `/api/poi/hidden-gems/`
- GET `/api/recommendations/personalized/?user_id=1`
- POST `/api/recommendations/plan-itinerary/` `{ days }` → `{ itinerary[] }`
- CRUD quizzes: `/api/quizzes/quizzes/`, submit: `/api/quizzes/quizzes/{id}/submit/`
- GET `/api/quizzes/submissions/leaderboard/`
- GET `/api/tours/`
- GET `/api/vendors/vendors/`, `/api/vendors/offerings/`
- POST `/api/sustainability/log/` → `{ activity, carbon_kg, suggestions[] }`
- POST `/api/payments/` → create mock transaction, GET `/api/payments/{id}/status/`

This backend is intentionally simple and uses mock logic for AI endpoints.

