# Q23 — POST /summarize-ticket

Input: ticket_id and text. FastAPI validates the Pydantic request first, then builds a structured system/user prompt and validates the returned JSON. Invalid JSON or a timeout produces a deterministic response with unknown values and used_fallback=true. A strict response schema prevents extra fields.

Run from this folder with an activated environment: `python -m uvicorn main:app --port 8000`. Open http://localhost:8000/docs.

| Test | Expected |
|---|---|
| Empty text | HTTP 422 |
| Missing ticket_id | HTTP 422 |
| Malformed model JSON | HTTP 200, used_fallback=true |

The offline adapter truncates source text; it is not a real LLM or a production-grade privacy filter. The structured prompt and provider interface are included for an approved future integration.
