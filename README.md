# PlateWise - Team Code Busters
Swiggy Food for Thought 2.0 concept prototype. Not an official Swiggy product.

## Run the web app
No install needed. Open `web-app/index.html` in a browser, or run:
    cd web-app && python3 -m http.server 8000
then visit http://localhost:8000

Files: `index.html` (structure), `styles.css` (design), `app.js` (agent, budget, pool, business calculator).

## Rebuild the PDF
    pip install reportlab
    python3 business-case/make_pdf.py

## Honest status
- All menus are sample data. Every Swiggy MCP call is SIMULATED. No real order is ever placed.
- Swiggy tool names used in the MCP tab (search_restaurants, get_restaurant_menu, get_food_cart, apply_food_coupon, place_food_order) come from Swiggy's published docs.
- All business figures are assumptions, not results. Slide 1 has no campus data until the survey is run.

## Next steps
1. Run the student survey and update slide 1.
2. Get Swiggy Builders Club access, then add a server-side route that calls the MCP tools using the values in `.env.example`.
3. Optional: port to Next.js and TypeScript.
