# PlateWise 🍽️

**A budget-first food ordering agent for college students.**
Type a budget and a craving, and get meals that fit, with delivery already counted.

Built by **Team Code Busters** for Swiggy Food for Thought 2.0: *“What should Swiggy build next for India’s college students?”*

> **Concept prototype.** Not an official Swiggy product. Menus are sample data, all Swiggy MCP calls are simulated, and no real order is ever placed.

📄 [Business case (5 slides)](business-case/Swiggy_Food_For_Thought_Business_Case.pdf)

## The idea

Students on a fixed monthly allowance tend to decide one order at a time, and fees push the total past what they planned. PlateWise starts from the budget instead.

This is a hypothesis: the student survey has not been run yet.

## Features

| Tab | What you can do |
|---|---|
| **Agent** | Ask in plain words (`Rs 150, veg, spicy`) and get up to 3 meals within budget. Toggle pooled delivery and a sample coupon. |
| **Week** | Set a weekly cap and see spend, balance, daily safe spend, pool savings and a day-by-day chart. |
| **Pool** | Share the delivery fee with simulated hostel friends and lock the order. |
| **Business case** | Stress-test the pilot’s value and break-even with sliders. |
| **MCP** | See which Swiggy tools a real version would use, plus a simulated call log. |

The Agent tab also suggests a sample Dineout group outing.

## Quick start

No install or build step.

```bash
git clone https://github.com/mandar-1dev/swiggyP.git
cd swiggyP/web-app
python3 -m http.server 8000
```

Open <http://localhost:8000>, or just open `web-app/index.html` in a browser.

### Try these

| Input | What it shows |
|---|---|
| `Rs 150, veg, spicy` | Vegetarian picks, favouring spicy dishes |
| `Rs 120 non veg` | Non-vegetarian meals |
| `Rs 90 chai snack` | Small snack budget |
| `Rs 40` | The no-match state |

## How the agent works

It is rule-based JavaScript. No LLM or backend is involved.

```mermaid
flowchart LR
    A[Your request] --> B[Read budget and diet]
    B --> C[Build single items and item + side combos]
    C --> D[Add delivery, subtract coupon]
    D --> E[Drop anything over budget]
    E --> F[Rank and show top 3]
```

- **Total:** food + delivery (Rs 48, or Rs 12 when pooled) − coupon (Rs 15 if applied).
- **Ranking:** average item rating, plus a boost for matching keywords and for using more of the budget.
- **Weekly cap:** a meal that would exceed it has its **Order** button disabled.

## Pilot model

These are the default calculator inputs. They are assumptions, not results.

| Measure | Monthly value |
|---|---|
| Active students (2,000 × 20%) | 400 |
| Extra commission | Rs 16,000 |
| Delivery cost saved | Rs 24,600 |
| Total value | Rs 40,600 |
| Pilot cost | Rs 75,000 |
| Break-even | about 740 active students |

At these defaults the pilot **does not cover its cost**. It is designed to test activation and order uplift.

## Project structure

```
swiggyP/
├── web-app/
│   ├── index.html      # Layout and tabs
│   ├── styles.css      # Styling
│   └── app.js          # Agent, budget, pool, calculator
├── business-case/
│   ├── make_pdf.py     # Generates the slide deck
│   └── Swiggy_Food_For_Thought_Business_Case.pdf
├── netlify.toml        # Static deploy config
└── .env.example        # Placeholders for future MCP credentials
```

**Stack:** HTML, CSS, vanilla JavaScript; Python and ReportLab for the PDF.

## Deploy

`netlify.toml` publishes `web-app/` as a static site. Import the repository into Netlify and deploy.

## Rebuild the PDF

```bash
cd business-case
pip install reportlab
python3 make_pdf.py
```

## Current limitations

- Only the budget, veg / non-veg and some keywords are read. Location and time are ignored.
- Totals do not model packaging or tax.
- Locking a pool does not check the weekly cap or apply the coupon.
- Data stays in the browser’s `localStorage`, and the week does not reset automatically.

## Roadmap

- [ ] Run the student survey and add the findings to slide 1
- [ ] Get Swiggy Builders Club access
- [ ] Call the MCP tools from a secure server route (never from browser code)
- [ ] Fix the limitations above
- [ ] Optional: port to Next.js and TypeScript

## Team

- **Mandar Suryavanshi** (Leader): [@mandar-1dev](https://github.com/mandar-1dev)
