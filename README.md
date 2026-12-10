# Fort Henry Visitor Counter

A small web app that lets staff count visitors per activity on a phone and see the daily totals instantly.

**The challenge:** at a heritage site like Fort Henry, the person running an activity counts visitors by hand, then passes the numbers to someone else who types them into Excel. This is slow and error-prone.

**What it does:**
- Records a group of visitors for an activity with one tap
- Shows the totals per activity for any day, refreshed automatically
- Stores every entry in MongoDB with its date and time

**How to run it:**
1. `npm install`
2. Copy `.env.example` to `.env` and put your MongoDB connection string in it
3. (Optional) `npm run seed` to load the sample data
4. `npm start`, then open http://localhost:3000

## Tech stack
Node.js, Express, MongoDB with Mongoose, plain HTML/CSS/JavaScript.

## API
| Method | Route | Description |
|---|---|---|
| POST | `/api/visits` | Add visitors: `{ "activity": "...", "count": 3 }` |
| GET | `/api/visits/totals?date=YYYY-MM-DD` | Totals per activity for a day (today by default) |
| GET | `/api/visits` | Last 50 entries |

## Project structure
```
models/Visit.js        Mongoose model
routes/visits.js       API routes
public/                Counter page and totals page
data/sample-visits.json  Fictional sample data
seed.js                Loads the sample data
```

## Not included yet
Staff scheduling, user accounts, Excel/CSV export.

*The sample data is fictional and does not reflect real attendance.*