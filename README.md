# antifpl

Fantasy Premier League, flipped: the **lowest score wins**. Live tables, gameweek stats and the 2nd Chance competition for the antifpl league.

- `site/`: the website (static HTML/JS, no build step), served by Cloudflare. Pages read the database directly in the browser.
- `Backend/`: Python scoring engine and scheduled tasks. Data comes only from the public FPL API.
- `.github/workflows/`: the jobs that run the backend.

Full documentation: `docs/PROJECT.md` (coming soon).

## Running the backend locally

```
pip install -r requirements-dev.txt
cd Backend
python run_task.py <task>        # needs SUPABASE_URL and SUPABASE_KEY in a .env file
python -m pytest tests -q
```

antifpl is an independent, unofficial fan site. It is not affiliated with, endorsed by or sponsored by the Premier League, Fantasy Premier League or any football club.
