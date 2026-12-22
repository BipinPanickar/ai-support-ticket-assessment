# AI Support Ticket Assessment

Author: Bipin Chandra Babu Panickar | M.Sc. Data Science, SPPU

- [Q23: Ticket summarization](Q23-ticket-summarization/)
- [Q24: Next.js + FastAPI classification](Q24-support-classification/)
- [Q25: AI ticket triage and quality checks](Q25-ticket-triage/)

These are small assessment prototypes with offline simulated model adapters, structured prompts and validation. They do not send customer email to any remote service. Replace each demo adapter with an approved model integration before using real customer data. The demo scores are illustrative, not calibrated probabilities.

## Python setup (PowerShell)

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

See each question's README for its architecture, launch commands and limitations. Do not publish secrets, real tickets or databases.
