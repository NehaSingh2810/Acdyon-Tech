# PrepPilot

PrepPilot is a full-stack interview preparation and readiness platform. It supports technical quizzes, behavioral practice, mixed mock interviews, personalized subject scores, recommendations, progress history, authentication, and MongoDB result persistence.

## Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL, usually `http://localhost:5173/`.

## Start the backend

Create `backend/.env` with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
```

Then run:

```powershell
cd backend
npm install
npm start
```

The API exposes `/api/auth`, `/api/questions`, and authenticated `/api/results` endpoints. The frontend continues working with local fallback questions when the backend is unavailable.

## Verify

```powershell
cd frontend
npm run lint
npm run build
```
