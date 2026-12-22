from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor as H
from reportlab.lib.utils import simpleSplit
W,Hh=960,540
OR=H('#FC8019');DK=H('#1F2933');GR=H('#6B7280');BG=H('#FFF8F1');LT=H('#FFE7D1');WH=H('#FFFFFF')
c=canvas.Canvas('Swiggy_Food_For_Thought_Business_Case.pdf',pagesize=(W,Hh))
c.setTitle('PlateWise - Swiggy Food for Thought 2.0 - Code Busters')
def txt(x,y,s,f='Helvetica',z=11,col=DK,w=None,ld=None):
    c.setFont(f,z);c.setFillColor(col);ld=ld or z*1.3
    for l in (simpleSplit(s,f,z,w) if w else [s]):
        c.drawString(x,y,l);y-=ld
    return y
def page(n,title,sub):
    c.setFillColor(BG);c.rect(0,0,W,Hh,fill=1,stroke=0)
    c.setFillColor(OR);c.rect(0,Hh-8,W,8,fill=1,stroke=0)
    txt(40,Hh-52,title,'Helvetica-Bold',25,DK,W-80)
    txt(40,Hh-74,sub,'Helvetica',12,GR)
    txt(40,18,'PlateWise | Team Code Busters | Mandar Suryavanshi (Leader), Sairaj Rasane | Concept proposal, not an official Swiggy product. Figures are illustrative assumptions unless stated.','Helvetica',7.5,GR)
    txt(W-60,18,f'{n} / 5','Helvetica-Bold',9,OR)
def card(x,y,w,h,t,b,fill=WH):
    c.setFillColor(fill);c.setStrokeColor(LT);c.roundRect(x,y,w,h,8,fill=1,stroke=1)
    txt(x+12,y+h-20,t,'Helvetica-Bold',11.5,OR,w-24)
    txt(x+12,y+h-38,b,'Helvetica',9.5,DK,w-24,12.5)

# 1
page(1,'A real problem hiding in everyday college life.','Campus insight | Segment: hostel and PG students living on a fixed monthly food budget')
card(40,300,280,150,'The problem (hypothesis)','Students on pocket money decide each order one at a time. Fees, add-ons and impulse items surprise them, and no app shows a weekly food budget.')
card(340,300,280,150,'Pain points to validate','H1 Total at checkout is higher than expected. H2 Hard to find a full meal under a set price. H3 Money runs short late in the month. H4 Solo delivery fees feel heavy.')
card(640,300,280,150,'Why it matters to Swiggy','Students who trust a limit may order more often and stay longer. Budget-anxious users are a segment the current app does not serve directly.')
card(40,130,440,150,'Research method (planned, NOT yet run)','Anonymous survey, target 150 students across 2 campuses. 12 short interviews. 3-day order diary with 20 students. Questionnaire is in the project files. All results are pending.',LT)
card(500,130,420,150,'Evidence status','No campus data has been collected yet, so this deck shows no survey numbers. The insight below is a hypothesis; replace it with real results before submission.',WH)
c.setFillColor(DK);c.roundRect(40,50,880,60,8,fill=1,stroke=0)
txt(56,86,'Hypothesis to test: "Students do not lack food apps. They lack a trusted limit that plans meals around their budget."','Helvetica-Bold',11,WH,850)
c.showPage()
# 2
page(2,'Introducing PlateWise.','A budget-first food agent for students, built on Swiggy tools')
c.setFillColor(DK);c.roundRect(40,70,230,380,22,fill=1,stroke=0)
c.setFillColor(WH);c.roundRect(48,80,214,360,16,fill=1,stroke=0)
c.setFillColor(LT);c.roundRect(120,385,132,32,8,fill=1,stroke=0);txt(128,397,'Rs 150, veg, 8:30 PM','Helvetica',8.5)
for i,(a,b) in enumerate([('Veg biryani + raita','Rs 220 - over'),('Paneer roll + chai','Rs 160 - total incl. fee'),('Maggi + fries','Rs 150 - fits')]):
    c.setFillColor(BG);c.roundRect(58,330-i*52,194,44,8,fill=1,stroke=0);txt(66,358-i*52-16,a,'Helvetica-Bold',9);txt(66,358-i*52-30,b,'Helvetica',8,GR)
txt(60,150,'This week: Rs 740 of Rs 1,200 left','Helvetica-Bold',8.5,OR)
c.setFillColor(LT);c.rect(60,135,180,7,fill=1,stroke=0);c.setFillColor(OR);c.rect(60,135,111,7,fill=1,stroke=0)
c.setFillColor(OR);c.roundRect(60,95,190,28,8,fill=1,stroke=0);txt(100,105,'Pool with friends','Helvetica-Bold',10,WH)
card(300,330,300,120,'Core features','Ask in plain words. Agent finds meals under your cap including fees. Weekly budget tracker. Pool with hostel friends to share delivery. Dineout outing idea for group celebrations.')
card(620,330,300,120,'Differentiators','Budget first, fees included in the price shown. Plans the week, not one order. Works across Food and Dineout. Honest about what it cannot do.')
card(300,70,620,240,'Why Swiggy can build it','Swiggy already has restaurant search, menus, carts, coupons and delivery. Swiggy Food MCP exposes tools such as search_restaurants, get_restaurant_menu, get_food_cart, apply_food_coupon and place_food_order, and Dineout has its own MCP server. PlateWise adds a budget-aware planning layer on top, using tools that exist. Prototype status: MCP calls are simulated and labelled as such.',LT)
c.showPage()
# 3
page(3,'From student problem to effortless experience.','Seven steps, with the people behind each one')
steps=[('1 Discover','Campus ambassador or friend shares PlateWise'),('2 Set up','Sign in, set weekly budget and diet'),('3 Ask','Type budget, craving and time in plain words'),('4 Choose','Agent shows options with fees included'),('5 Pool','Optionally invite hostel friends to share delivery'),('6 Receive','Order via Swiggy, tracked live to the gate'),('7 Learn','Weekly summary, saved money, next-week plan')]
for i,(a,b) in enumerate(steps):
    x=40+i*127
    c.setFillColor(OR);c.circle(x+50,400,18,fill=1,stroke=0);txt(x+44,395,str(i+1),'Helvetica-Bold',13,WH)
    card(x,250,118,120,a[2:],b)
card(40,80,280,150,'Restaurants','Appear in budget-filtered results. New off-peak demand from price-aware students.')
card(340,80,280,150,'Delivery partners','Pooled orders mean fewer trips to one gate.')
card(640,80,280,150,'Swiggy teams','Ambassadors seed the campus. Product team tunes price bands from pilot data.')
c.showPage()
# 4
page(4,'A better student experience. A stronger Swiggy ecosystem.','Illustrative monthly pilot model | assumptions labelled, not real results')
card(40,330,210,120,'Students','Know the total before ordering, stay inside the week, split delivery.')
card(265,330,210,120,'Restaurants','Budget-friendly items get found. Off-peak orders.')
card(490,330,210,120,'Delivery partners','Fewer trips per order when pooled.')
card(715,330,205,120,'Swiggy','More orders per student, lower cost per pooled order.')
c.setFillColor(WH);c.roundRect(40,70,430,240,8,fill=1,stroke=0)
txt(55,292,'Orders per active student per month (assumed)','Helvetica-Bold',10.5,DK)
c.setFillColor(GR);c.rect(120,130,70,104,fill=1,stroke=0);c.setFillColor(OR);c.rect(260,130,70,130,fill=1,stroke=0)
txt(120,115,'Today: 4','Helvetica',9);txt(255,115,'Hypothesis: 5','Helvetica',9)
txt(55,90,'Baseline and uplift are assumptions to be measured in the pilot.','Helvetica',8,GR)
card(490,70,430,240,'Pilot maths (all assumptions)','2,000 students x 20% activation = 400 active. +1 order each x Rs 200 basket x 20% commission = Rs 16,000 per month. 400 x 5 orders = 2,000 orders; 30% pooled = 600 x Rs 41 delivery cost saved = about Rs 24,600. Total value about Rs 40,600 per month, about Rs 101 per active student. Pilot cost about Rs 75,000 per month, so break-even needs roughly 740 active students. The pilot is a learning investment, not a profit claim.',LT)
c.showPage()
# 5
page(5,'From campus pilot to national opportunity.','Eight-week pilot at one campus before any scale-up')
ph=[('Weeks 1-2','Run survey and interviews, choose campus, shortlist 10 to 12 restaurants'),('Weeks 3-6','Launch for 400 students, ambassadors onboard hostels, test price bands'),('Weeks 7-8','Measure against KPIs, go or no-go for 5 more campuses')]
for i,(a,b) in enumerate(ph):card(40+i*300,360,280,90,a,b)
card(40,200,280,140,'Tech and dependencies','Next.js web app, Node API, Swiggy Food and Dineout MCP via approved Builders Club access, UPI for splits, rider routing support from Swiggy.')
card(340,200,280,140,'Estimated cost (illustrative)','About Rs 1.5 lakh for 8 weeks: promo budget Rs 72,000, ground ops Rs 50,000, engineering and tools Rs 28,000.')
card(640,200,280,140,'Risks and mitigation','Low activation: ambassadors and hostel rooms. Price gaps: refresh menus weekly. Margin squeeze: cap discounts. MCP limits today: COD and a Rs 1,000 cart cap.')
card(40,70,440,110,'Success KPIs','Active share of invited students 20%+. Orders per active student +1 per month. Pooled share 30%+. 4-week repeat rate 50%+. Targets, not results.',LT)
c.setFillColor(OR);c.roundRect(500,70,420,110,8,fill=1,stroke=0)
txt(515,150,'Why invest','Helvetica-Bold',12,WH);txt(515,132,'PlateWise gives budget-limited students a reason to trust and reuse Swiggy, tested cheaply on one campus using tools Swiggy already exposes.','Helvetica',10,WH,390,13)
c.showPage();c.save()
