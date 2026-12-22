# Q24 — Support classification vertical slice

Browser form → Next.js server proxy → FastAPI authentication and validation → structured prompt/model adapter → Pydantic output check → SQLite → JSON result → UI.

Fail first on missing/incorrect API key (401), invalid request (422), model failure (502), or persistence failure (503). The browser displays loading and error states. The API key stays on the server, and SQLite receives only classification results.

## Run locally
From this question folder, with Python dependencies installed:
```powershell
$env:API_KEY="local-demo-key"
python -m uvicorn backend:app --port 8000
```
In a second terminal, enter the frontend folder:
```powershell
$env:API_KEY="local-demo-key"
npm install
npm run dev
```
Open http://localhost:3000. The proxy uses http://127.0.0.1:8000 by default.

## What we gave up
The offline demo does not call a real LLM. It uses rule-based illustrative confidence.
One backend API key, not individual user login; the proxy is suitable only for local demo, not public deployment.
No rate limiting, OAuth, or distributed database.
Single model call instead of slower multi-pass verification.
Node dependencies must be installed before running; no live frontend build was verified in the restricted environment.
