const STORAGE_KEYS = {
  MENU: 'hallbite_menu_v1',
  POLLS: 'hallbite_polls_v1',
  FEEDBACK: 'hallbite_feedback_v1',
  FAVOURITES: 'hallbite_favourites_v1',
  THEME: 'hallbite_theme_v1',
  SESSION: 'hallbite_session_v1',
  NOTICES: 'hallbite_notices_v1'
};

const MESS_TIMINGS = {
  Breakfast: '7:00 AM – 9:00 AM',
  Lunch: '12:00 PM – 2:00 PM',
  Snacks: '4:00 PM – 6:00 PM',
  Dinner: '7:00 PM – 9:00 PM'
};

const SEED_NOTICES = [
  '10:00–10:30 AM: Only bread and butter provided; no breakfast after 10:30 AM.',
  'RS / PhD: Fruits and milk provided from 7:00 AM – 11:00 AM.',
  'Common extras: Tea/Bread/Butter/Jam (Breakfast), Rice/Dal/Sambhar/Roti/Salad/Onion/Green Chilli/Pickle (Lunch), Tea Mon–Fri & Coffee Sat–Sun (Snacks), Rice/Dal/Sambhar/Roti/Onion/Green Chilli/Pickle (Dinner).'
];

const IMG = {
  dosa: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
  pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  gulab: 'https://images.unsplash.com/photo-1666190092159-e8c14665fc9d?auto=format&fit=crop&w=800&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  curry: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  snacks: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  paratha: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'
};

const SEED_MENU = [
  { id: 'mon-bf', name: 'Idli (2) + Vada (2) + Sambar & White Chutney / Cornflakes & Hot Milk', day: 'Monday', meal: 'Breakfast', category: 'Vegetarian', tags: ['South Indian', 'Common: Banana/Egg'], image: IMG.dosa, desc: 'Common: Banana (1) + Boiled Egg (1) or Banana (2). RS/PhD: Milk or fruits.', isSpecial: false, ratings: [4, 5, 4, 4] },
  { id: 'mon-ln', name: 'Egg Curry / Soyabin Curry or Mix Veg + Dahi', day: 'Monday', meal: 'Lunch', category: 'Special', tags: ['Veg & Non-Veg Options', 'Dahi'], image: IMG.curry, desc: 'Non-Veg: Egg Curry. Veg: Soyabin Curry or Mix Veg. Served with Dahi.', isSpecial: false, ratings: [4, 4, 5, 4] },
  { id: 'mon-sn', name: 'Sweetcorn Chaat or Bread + Peanut / Plain Butter', day: 'Monday', meal: 'Snacks', category: 'Vegetarian', tags: ['Quick Bite', 'Tea'], image: IMG.snacks, desc: 'Evening snack served with tea.', isSpecial: false, ratings: [4, 3, 4] },
  { id: 'mon-dn', name: 'Chole Bhature / Puri Aloo Dum + Rosgulla', day: 'Monday', meal: 'Dinner', category: 'Special', tags: ['No Roti', 'Dessert Included'], image: IMG.paneer, desc: 'No roti served. Includes Rosgulla.', isSpecial: true, ratings: [5, 5, 4, 5] },

  { id: 'tue-bf', name: 'Moong Chilla + Dhania-Pudina Chutney / Pasta + Ketchup', day: 'Tuesday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Sprouts', 'Common: Banana/Egg'], image: IMG.pasta, desc: 'Common: Sprouts, Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: false, ratings: [4, 5, 4] },
  { id: 'tue-ln', name: 'Fish Mustard / Paneer + Beans-Cauliflower-Peas Bhurji', day: 'Tuesday', meal: 'Lunch', category: 'Special', tags: ['Seasonal Fruits', 'Veg & Non-Veg'], image: IMG.curry, desc: 'Non-Veg: Fish Mustard. Veg: Paneer & mixed veggie bhurji.', isSpecial: false, ratings: [4, 4, 4, 5] },
  { id: 'tue-sn', name: 'Momos + Red Chutney or Bread + Peanut / Plain Butter', day: 'Tuesday', meal: 'Snacks', category: 'Vegetarian', tags: ['Fan Favourite', 'Tea'], image: IMG.snacks, desc: 'Steamed momos with spicy red chutney or buttered bread.', isSpecial: true, ratings: [5, 5, 4, 5] },
  { id: 'tue-dn', name: 'Lobia Masala / Veg Manchurian + Fruit Custard', day: 'Tuesday', meal: 'Dinner', category: 'Dessert', tags: ['Fruit Custard', 'Veg Options'], image: IMG.gulab, desc: 'Served with chilled fruit custard.', isSpecial: false, ratings: [4, 4, 3, 4] },

  { id: 'wed-bf', name: 'Dal Puri + Ghugni', day: 'Wednesday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Eastern Special', 'Common: Banana/Egg'], image: IMG.paratha, desc: 'Common: Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: false, ratings: [4, 5, 4, 4] },
  { id: 'wed-ln', name: 'Fish Curry / Rajma + Aloo Chokha & Dalma', day: 'Wednesday', meal: 'Lunch', category: 'Special', tags: ['Dalma', 'Veg & Non-Veg'], image: IMG.curry, desc: 'Non-Veg: Fish Curry. Veg: Rajma. Common: Aloo Chokha + Dalma.', isSpecial: false, ratings: [4, 4, 5] },
  { id: 'wed-sn', name: 'Punugulu or Bread + Peanut / Plain Butter', day: 'Wednesday', meal: 'Snacks', category: 'Vegetarian', tags: ['Crispy', 'Tea'], image: IMG.snacks, desc: 'Evening snacks served with tea.', isSpecial: false, ratings: [4, 4, 3] },
  { id: 'wed-dn', name: 'Chicken Kosha / Chilli Paneer or Kadhai Paneer + Veg Pulao & Chikki', day: 'Wednesday', meal: 'Dinner', category: 'Non-Vegetarian', tags: ['Veg Pulao', 'Chikki'], image: IMG.paneer, desc: 'Non-Veg: Chicken Kosha. Veg: Chilli or Kadhai Paneer. Common: Veg Pulao + Chikki.', isSpecial: true, ratings: [5, 4, 5, 5] },

  { id: 'thu-bf', name: 'Masala Dosa (2) + Coconut Chutney', day: 'Thursday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Crispy', 'Common: Banana/Egg'], image: IMG.dosa, desc: 'Common: Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: true, ratings: [5, 5, 4, 5] },
  { id: 'thu-ln', name: 'Basmati Jeera Rice + Dal Fry + Karela Aloo Fry + Dahi', day: 'Thursday', meal: 'Lunch', category: 'Vegetarian', tags: ['Dahi', 'Comfort Meal'], image: IMG.curry, desc: 'Fragrant jeera rice with dal fry, karela aloo fry, and dahi.', isSpecial: false, ratings: [3, 4, 4] },
  { id: 'thu-sn', name: 'Veg Patties or Bread + Peanut / Plain Butter', day: 'Thursday', meal: 'Snacks', category: 'Vegetarian', tags: ['Bakery', 'Tea'], image: IMG.snacks, desc: 'Served with tea.', isSpecial: false, ratings: [4, 4, 4] },
  { id: 'thu-dn', name: 'Egg Curry / Chilli Soyabin + Dahi Vada', day: 'Thursday', meal: 'Dinner', category: 'Special', tags: ['Dahi Vada', 'Veg & Non-Veg'], image: IMG.curry, desc: 'Non-Veg: Egg Curry. Veg: Chilli Soyabin. Common: Dahi Vada.', isSpecial: false, ratings: [4, 4, 5] },

  { id: 'fri-bf', name: 'Uttapam (2) + White Chutney / Chewda Poha + Peanut Chutney', day: 'Friday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Sprouts', 'Common: Banana/Egg'], image: IMG.dosa, desc: 'Common: Sprouts, Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: false, ratings: [4, 4, 4] },
  { id: 'fri-ln', name: 'Fish Mustard Curry / Mushroom Matar Masala + Lauki Chana Dal', day: 'Friday', meal: 'Lunch', category: 'Special', tags: ['Seasonal Fruits/Dates', 'Veg & Non-Veg'], image: IMG.curry, desc: 'Non-Veg: Fish Mustard Curry. Veg: Mushroom Matar Masala.', isSpecial: false, ratings: [4, 5, 4] },
  { id: 'fri-sn', name: 'Paruppu Varai + Imli Chutney or Bread + Peanut / Plain Butter', day: 'Friday', meal: 'Snacks', category: 'Vegetarian', tags: ['Tangy Chutney', 'Tea'], image: IMG.snacks, desc: 'Served with tea.', isSpecial: false, ratings: [4, 3, 4] },
  { id: 'fri-dn', name: 'Butter Chicken / Paneer Butter Masala + Plain Basmati Rice & Ice-Cream', day: 'Friday', meal: 'Dinner', category: 'Special', tags: ['Ice-Cream', 'Friday Highlight'], image: IMG.paneer, desc: 'Non-Veg: Butter Chicken. Veg: Paneer Butter Masala. Common: Rice + Ice-Cream.', isSpecial: true, ratings: [5, 5, 5, 4] },

  { id: 'sat-bf', name: 'Aloo Paratha (2) + Beetroot Raita', day: 'Saturday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Stuffed Paratha', 'Common: Banana/Egg'], image: IMG.paratha, desc: 'Common: Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: true, ratings: [5, 5, 4, 5] },
  { id: 'sat-ln', name: 'Sukto + Thick Moong Dal + Kabuli Chana + Tender Coconut (1)', day: 'Saturday', meal: 'Lunch', category: 'Vegetarian', tags: ['Tender Coconut', 'Traditional'], image: IMG.curry, desc: 'Served with tender coconut.', isSpecial: false, ratings: [4, 4, 4] },
  { id: 'sat-sn', name: 'Pav Bhaji or Bread + Peanut / Plain Butter', day: 'Saturday', meal: 'Snacks', category: 'Vegetarian', tags: ['Coffee Day', 'Crowd Pleaser'], image: IMG.snacks, desc: 'Served with coffee on Saturday–Sunday.', isSpecial: true, ratings: [5, 4, 5, 5] },
  { id: 'sat-dn', name: 'Khichdi + Beguni + Cabbage Aloo Sabji', day: 'Saturday', meal: 'Dinner', category: 'Vegetarian', tags: ['Comfort Bowl', 'Beguni'], image: IMG.curry, desc: 'Warm khichdi paired with beguni and cabbage aloo sabji.', isSpecial: false, ratings: [4, 4, 4] },

  { id: 'sun-bf', name: 'Veg Sandwich (2) / Chowmein + Ketchup', day: 'Sunday', meal: 'Breakfast', category: 'Vegetarian', tags: ['Sprouts', 'Common: Banana/Egg'], image: IMG.pasta, desc: 'Common: Sprouts, Banana (1) + Boiled Egg (1) or Banana (2).', isSpecial: false, ratings: [4, 5, 4] },
  { id: 'sun-ln', name: 'Chicken Biryani + 1/2 Boiled Egg / Paneer Pasanda or Kaju Paneer + Raita & Ice-Cream', day: 'Sunday', meal: 'Lunch', category: 'Special', tags: ['Sunday Feast', 'Ice-Cream'], image: IMG.biryani, desc: 'Non-Veg: Chicken Biryani + 1/2 egg. Veg: Paneer Pasanda / Kaju Paneer.', isSpecial: true, ratings: [5, 5, 5, 5] },
  { id: 'sun-sn', name: 'Mini Dahi Pakodi or Bread + Peanut / Plain Butter', day: 'Sunday', meal: 'Snacks', category: 'Vegetarian', tags: ['Coffee Day', 'Light Bite'], image: IMG.snacks, desc: 'Served with coffee.', isSpecial: false, ratings: [4, 4, 4] },
  { id: 'sun-dn', name: 'Dal Tadka / Palwal-Aloo Sabji + Jalebi (2)', day: 'Sunday', meal: 'Dinner', category: 'Dessert', tags: ['Jalebi', 'Weekend Wrap'], image: IMG.gulab, desc: 'Includes 2 warm jalebis.', isSpecial: false, ratings: [4, 5, 4, 4] }
];

const SEED_POLLS = [
  {
    id: 'p-1',
    question: 'Which special should replace a repeat dinner next month in SNVH?',
    closesAt: 'Sunday, 6:00 PM',
    active: true,
    votedBy: [],
    options: [
      { id: 'o-1', text: 'Paneer Lababdar + Butter Naan', votes: 44 },
      { id: 'o-2', text: 'Egg Curry + Jeera Rice', votes: 29 },
      { id: 'o-3', text: 'Chole Bhature + Lassi', votes: 58 }
    ]
  }
];

const SEED_FEEDBACK = [
  {
    id: 'f-1',
    category: 'Hygiene',
    text: 'Tray drying rack near the wash basin needs more frequent wiping during lunch rush.',
    isAnonymous: true,
    authorId: 'ANON',
    status: 'Pending',
    reply: '',
    upvotes: 19,
    upvotedBy: [],
    createdAt: '2026-12-17'
  }
];

function initHallBiteStore(forceReset = false) {
  const existingMenu = JSON.parse(localStorage.getItem(STORAGE_KEYS.MENU) || 'null');
  if (forceReset || !Array.isArray(existingMenu) || existingMenu.length < 20) {
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(SEED_MENU));
  }
  if (forceReset || !localStorage.getItem(STORAGE_KEYS.POLLS)) {
    localStorage.setItem(STORAGE_KEYS.POLLS, JSON.stringify(SEED_POLLS));
  }
  if (forceReset || !localStorage.getItem(STORAGE_KEYS.FEEDBACK)) {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(SEED_FEEDBACK));
  }
  if (forceReset || !localStorage.getItem(STORAGE_KEYS.FAVOURITES)) {
    localStorage.setItem(STORAGE_KEYS.FAVOURITES, JSON.stringify({}));
  }
  if (forceReset || !localStorage.getItem(STORAGE_KEYS.NOTICES)) {
    localStorage.setItem(STORAGE_KEYS.NOTICES, JSON.stringify(SEED_NOTICES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.THEME)) {
    localStorage.setItem(STORAGE_KEYS.THEME, 'light');
  }
}

function getStore(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function setStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
```[cite: 6]

### 2. `student.html`

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Student Portal — HallBite</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
  <style>
    :root {
      --bg: #FFF9F0; --surface: #FFFFFF; --surface-2: #F6ECE0;
      --text: #1F1614; --muted: #6B5752; --accent: #B91C2C;
      --accent-soft: rgba(185, 28, 44, 0.1); --border: rgba(31, 22, 20, 0.12);
      --ok: #15803D; --warn: #B45309; --info: #1D4ED8;
    }
    [data-theme="dark"] {
      --bg: #141112; --surface: #1E191B; --surface-2: #292225;
      --text: #F7EFEA; --muted: #B6A49E; --accent: #F0646E;
      --accent-soft: rgba(240, 100, 110, 0.16); --border: rgba(247, 239, 234, 0.14);
      --ok: #4ADE80; --warn: #FBBF24; --info: #60A5FA;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--bg); color: var(--text); }
    header {
      position: sticky; top: 0; z-index: 20; backdrop-filter: blur(12px);
      background: color-mix(in srgb, var(--bg) 88%, transparent); border-bottom: 1px solid var(--border);
    }
    .topbar {
      width: min(1220px, 94vw); margin: 0 auto; min-height: 66px;
      display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap;
    }
    .brand { font-family: 'Fraunces', serif; font-weight: 700; font-size: 1.35rem; color: var(--text); text-decoration: none; }
    .pill { background: var(--accent-soft); color: var(--accent); padding: .32rem .75rem; border-radius: 999px; font-size: .82rem; font-weight: 700; }
    .btn {
      padding: .55rem .95rem; border-radius: 999px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-weight: 600; font-size: .86rem; cursor: pointer;
    }
    .btn-accent { background: var(--accent); color: #fff; border-color: transparent; }
    .tabs-bar {
      width: min(1220px, 94vw); margin: .6rem auto 0;
      display: flex; gap: .45rem; overflow-x: auto; padding-bottom: .65rem;
    }
    .tab-btn {
      border: 1px solid var(--border); background: var(--surface); color: var(--muted);
      padding: .6rem 1rem; border-radius: 999px; font-weight: 700; font-size: .88rem; cursor: pointer; white-space: nowrap;
    }
    .tab-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    main { width: min(1220px, 94vw); margin: 1.4rem auto 3.5rem; }
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 1.15rem; }
    .muted { color: var(--muted); font-size: .88rem; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: .5rem; flex-wrap: wrap; }
    .day-pills { display: flex; gap: .4rem; flex-wrap: wrap; margin: .8rem 0 1rem; }
    .day-pill { padding: .45rem .85rem; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; font-weight: 600; font-size: .85rem; }
    .day-pill.active { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
    .controls { display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: .6rem; margin-bottom: 1rem; }
    input, select, textarea {
      width: 100%; padding: .65rem .8rem; border-radius: 11px; border: 1px solid var(--border);
      background: var(--bg); color: var(--text); font-family: inherit;
    }
    .stars button { background: none; border: none; font-size: 1.25rem; cursor: pointer; color: #F59E0B; }
    .progress { height: 10px; border-radius: 999px; background: var(--surface-2); overflow: hidden; margin: .4rem 0; }
    .progress > div { height: 100%; background: var(--accent); }
    .badge { display: inline-block; padding: .2rem .55rem; border-radius: 999px; font-size: .75rem; font-weight: 700; }
    .Pending { background: rgba(180,83,9,.15); color: var(--warn); }
    .Reviewed { background: rgba(29,78,216,.15); color: var(--info); }
    .Resolved { background: rgba(21,128,61,.15); color: var(--ok); }
    .wrapped-hero {
      background: linear-gradient(135deg, var(--accent), #4A0E17); color: #FFF9F0;
      border-radius: 22px; padding: 1.8rem; margin-bottom: 1.2rem;
    }
    .notices { margin-top: 1.4rem; background: var(--surface-2); border-radius: 16px; padding: 1rem 1.2rem; font-size: .88rem; }
    .notices li { margin-left: 1.1rem; margin-bottom: .35rem; }
    @media (max-width: 900px) { .grid-2, .grid-3, .grid-4, .controls { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <header>
    <div class="topbar">
      <div class="row">
        <a class="brand" href="index.html">HallBite</a>
        <span class="pill" id="studentBadge">Student</span>
      </div>
      <div class="row">
        <button class="btn" id="resetMenuBtn" type="button">Reset Menu</button>
        <button class="btn" id="themeToggle" type="button">🌙 Dark</button>
        <button class="btn" id="logoutBtn" type="button">Logout</button>
      </div>
    </div>
    <nav class="tabs-bar" aria-label="Student portal tabs">
      <button class="tab-btn active" data-tab="home">1. Home</button>
      <button class="tab-btn" data-tab="menu">2. Mess Menu</button>
      <button class="tab-btn" data-tab="meter">3. Food-O-Meter</button>
      <button class="tab-btn" data-tab="community">4. Polls &amp; Feedback</button>
      <button class="tab-btn" data-tab="favourites">5. Favourites</button>
      <button class="tab-btn" data-tab="wrapped">6. Mess Wrapped</button>
    </nav>
  </header>

  <main>
    <section class="tab-panel active" id="tab-home">
      <div class="grid-3" style="margin-bottom:1rem">
        <div class="card">
          <div class="muted">Upcoming Meal Reminder</div>
          <h2 id="countdownText" style="margin:.35rem 0">--:--</h2>
          <div class="muted" id="countdownSlot">SNVH Timetable</div>
        </div>
        <div class="card">
          <div class="muted">Highest-Rated Dish</div>
          <h3 id="homeTopDish" style="margin:.35rem 0">—</h3>
          <div class="muted" id="homeTopRating"></div>
        </div>
        <div class="card">
          <div class="muted">Active Mess Poll</div>
          <h3 id="homePollQ" style="margin:.35rem 0">—</h3>
          <button class="btn btn-accent" type="button" id="homePollBtn">Vote Now →</button>
        </div>
      </div>
      <div class="card">
        <div class="row" style="margin-bottom:.8rem">
          <h3>Today's Highlights &amp; Specials</h3>
          <button class="btn" type="button" id="homeMenuBtn">Full Weekly Menu →</button>
        </div>
        <div class="grid-3" id="specialsGrid"></div>
      </div>
    </section>

    <section class="tab-panel" id="tab-menu">
      <div class="controls">
        <input id="menuSearch" type="search" placeholder="Search dishes across the week (e.g., Pasta, Biryani, Dosa)..." />
        <select id="mealFilter">
          <option value="ALL">All Meals</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Snacks">Snacks</option>
          <option value="Dinner">Dinner</option>
        </select>
        <select id="catFilter">
          <option value="ALL">All Categories</option>
          <option value="Vegetarian">Vegetarian</option>
          <option value="Non-Vegetarian">Non-Vegetarian</option>
          <option value="Special">Special</option>
          <option value="Dessert">Dessert</option>
        </select>
        <button class="btn btn-accent" id="downloadPdfBtn" type="button">⬇ Download PDF</button>
      </div>
      <div class="day-pills" id="dayPills"></div>
      <div id="printableMenu">
        <div class="row" style="margin-bottom:.8rem">
          <h2 id="menuHeading">Monday — SNVH September 2026 Menu</h2>
          <span class="muted">7:00–9:00 • 12:00–2:00 • 4:00–6:00 • 7:00–9:00</span>
        </div>
        <div class="grid-2" id="menuGrid"></div>
        <div class="notices">
          <strong>SNVH Mess Timings &amp; RS/PhD Rules</strong>
          <ul id="noticesList"></ul>
        </div>
      </div>
    </section>

    <section class="tab-panel" id="tab-meter">
      <div class="grid-2" style="margin-bottom:1rem">
        <div class="card"><h3>🏆 Hall of Fame</h3><ol id="topDishesList" style="margin:.7rem 0 0 1.2rem"></ol></div>
        <div class="card"><h3>📉 Needs Attention</h3><ol id="lowDishesList" style="margin:.7rem 0 0 1.2rem"></ol></div>
      </div>
      <div class="grid-3" id="meterGrid"></div>
    </section>

    <section class="tab-panel" id="tab-community">
      <div class="grid-2">
        <div class="card"><h3>🗳️ The Great Mess Poll</h3><div id="pollsBox" style="margin-top:.8rem"></div></div>
        <div class="card">
          <h3>💬 Anonymous Feedback Corner</h3>
          <form id="feedbackForm" style="margin-top:.7rem;display:grid;gap:.65rem">
            <select id="fbCategory">
              <option>Food Quality</option><option>Variety</option><option>Hygiene</option><option>Timings</option>
            </select>
            <textarea id="fbText" rows="3" placeholder="Share a suggestion or issue..." required></textarea>
            <label style="font-size:.86rem"><input type="checkbox" id="fbAnon" checked /> Submit anonymously</label>
            <button class="btn btn-accent" type="submit">Submit Feedback</button>
          </form>
        </div>
      </div>
      <div class="card" style="margin-top:1rem"><h3>Live Feedback Board</h3><div id="feedbackBoard" style="margin-top:.8rem;display:grid;gap:.75rem"></div></div>
    </section>

    <section class="tab-panel" id="tab-favourites">
      <h2 style="margin-bottom:.9rem">Saved Favourite Dishes</h2>
      <div class="grid-3" id="favGrid"></div>
    </section>

    <section class="tab-panel" id="tab-wrapped">
      <div class="wrapped-hero row">
        <div>
          <div class="muted" style="color:#FFE4E6">SNVH Weekly Recap</div>
          <h2>Mess Wrapped</h2>
          <p id="wrappedPersona" style="margin-top:.3rem">Loading...</p>
        </div>
        <button class="btn" id="copyWrapBtn" type="button" style="color:#1F1614;background:#FFF9F0">Copy Recap</button>
      </div>
      <div class="grid-4" id="wrappedStats" style="margin-bottom:1rem"></div>
      <div class="grid-2">
        <div class="card"><canvas id="mealChart"></canvas></div>
        <div class="card"><canvas id="catChart"></canvas></div>
      </div>
    </section>
  </main>

  <script src="assets/js/data.js"></script>
  <script>
    const KEYS = {
      MENU: 'hallbite_menu_v1', POLLS: 'hallbite_polls_v1', FEEDBACK: 'hallbite_feedback_v1',
      FAVOURITES: 'hallbite_favourites_v1', THEME: 'hallbite_theme_v1', SESSION: 'hallbite_session_v1',
      NOTICES: 'hallbite_notices_v1'
    };
    const TIMINGS = {
      Breakfast: '7:00 AM – 9:00 AM', Lunch: '12:00 PM – 2:00 PM',
      Snacks: '4:00 PM – 6:00 PM', Dinner: '7:00 PM – 9:00 PM'
    };
    const FALLBACK_MENU = [
      { id: 'mon-bf', name: 'Idli (2) + Vada (2) + Sambar', day: 'Monday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Banana/Egg.', isSpecial: false, ratings: [4, 5, 4] },
      { id: 'mon-ln', name: 'Egg Curry / Soyabin Curry + Dahi', day: 'Monday', meal: 'Lunch', category: 'Special', desc: 'Lunch main.', isSpecial: false, ratings: [4, 4, 5] },
      { id: 'mon-sn', name: 'Sweetcorn Chaat or Bread + Butter', day: 'Monday', meal: 'Snacks', category: 'Vegetarian', desc: 'Evening snack.', isSpecial: false, ratings: [4, 3, 4] },
      { id: 'mon-dn', name: 'Chole Bhature / Puri Aloo Dum + Rosgulla', day: 'Monday', meal: 'Dinner', category: 'Special', desc: 'No roti.', isSpecial: true, ratings: [5, 5, 4] },
      { id: 'tue-bf', name: 'Moong Chilla / Pasta + Ketchup', day: 'Tuesday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Sprouts, Banana/Egg.', isSpecial: false, ratings: [4, 5, 4] },
      { id: 'tue-ln', name: 'Fish Mustard / Paneer Bhurji', day: 'Tuesday', meal: 'Lunch', category: 'Special', desc: 'Seasonal fruits.', isSpecial: false, ratings: [4, 4, 5] },
      { id: 'tue-sn', name: 'Momos + Red Chutney or Bread + Butter', day: 'Tuesday', meal: 'Snacks', category: 'Vegetarian', desc: 'Snacks.', isSpecial: true, ratings: [5, 5, 4] },
      { id: 'tue-dn', name: 'Lobia Masala / Veg Manchurian + Fruit Custard', day: 'Tuesday', meal: 'Dinner', category: 'Dessert', desc: 'Dinner.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'wed-bf', name: 'Dal Puri + Ghugni', day: 'Wednesday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Banana/Egg.', isSpecial: false, ratings: [4, 5, 4] },
      { id: 'wed-ln', name: 'Fish Curry / Rajma + Aloo Chokha & Dalma', day: 'Wednesday', meal: 'Lunch', category: 'Special', desc: 'Lunch.', isSpecial: false, ratings: [4, 4, 5] },
      { id: 'wed-sn', name: 'Punugulu or Bread + Butter', day: 'Wednesday', meal: 'Snacks', category: 'Vegetarian', desc: 'Snacks.', isSpecial: false, ratings: [4, 4, 3] },
      { id: 'wed-dn', name: 'Chicken Kosha / Chilli or Kadhai Paneer + Veg Pulao', day: 'Wednesday', meal: 'Dinner', category: 'Non-Vegetarian', desc: 'Includes chikki.', isSpecial: true, ratings: [5, 4, 5] },
      { id: 'thu-bf', name: 'Masala Dosa (2) + Coconut Chutney', day: 'Thursday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Banana/Egg.', isSpecial: true, ratings: [5, 5, 4] },
      { id: 'thu-ln', name: 'Jeera Rice + Dal Fry + Karela Aloo Fry + Dahi', day: 'Thursday', meal: 'Lunch', category: 'Vegetarian', desc: 'Lunch.', isSpecial: false, ratings: [3, 4, 4] },
      { id: 'thu-sn', name: 'Veg Patties or Bread + Butter', day: 'Thursday', meal: 'Snacks', category: 'Vegetarian', desc: 'Snacks.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'thu-dn', name: 'Egg Curry / Chilli Soyabin + Dahi Vada', day: 'Thursday', meal: 'Dinner', category: 'Special', desc: 'Dinner.', isSpecial: false, ratings: [4, 4, 5] },
      { id: 'fri-bf', name: 'Uttapam (2) / Chewda Poha', day: 'Friday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Sprouts, Banana/Egg.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'fri-ln', name: 'Fish Mustard Curry / Mushroom Matar Masala', day: 'Friday', meal: 'Lunch', category: 'Special', desc: 'Lauki chana dal.', isSpecial: false, ratings: [4, 5, 4] },
      { id: 'fri-sn', name: 'Paruppu Varai + Imli Chutney', day: 'Friday', meal: 'Snacks', category: 'Vegetarian', desc: 'Snacks.', isSpecial: false, ratings: [4, 3, 4] },
      { id: 'fri-dn', name: 'Butter Chicken / Paneer Butter Masala + Ice-Cream', day: 'Friday', meal: 'Dinner', category: 'Special', desc: 'Basmati rice.', isSpecial: true, ratings: [5, 5, 5] },
      { id: 'sat-bf', name: 'Aloo Paratha (2) + Beetroot Raita', day: 'Saturday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Banana/Egg.', isSpecial: true, ratings: [5, 5, 4] },
      { id: 'sat-ln', name: 'Sukto + Thick Moong Dal + Tender Coconut', day: 'Saturday', meal: 'Lunch', category: 'Vegetarian', desc: 'Lunch.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'sat-sn', name: 'Pav Bhaji or Bread + Butter', day: 'Saturday', meal: 'Snacks', category: 'Vegetarian', desc: 'Coffee day.', isSpecial: true, ratings: [5, 4, 5] },
      { id: 'sat-dn', name: 'Khichdi + Beguni + Cabbage Aloo Sabji', day: 'Saturday', meal: 'Dinner', category: 'Vegetarian', desc: 'Dinner.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'sun-bf', name: 'Veg Sandwich (2) / Chowmein', day: 'Sunday', meal: 'Breakfast', category: 'Vegetarian', desc: 'Common: Sprouts, Banana/Egg.', isSpecial: false, ratings: [4, 5, 4] },
      { id: 'sun-ln', name: 'Chicken Biryani / Paneer Pasanda + Ice-Cream', day: 'Sunday', meal: 'Lunch', category: 'Special', desc: 'Raita included.', isSpecial: true, ratings: [5, 5, 5] },
      { id: 'sun-sn', name: 'Mini Dahi Pakodi or Bread + Butter', day: 'Sunday', meal: 'Snacks', category: 'Vegetarian', desc: 'Coffee day.', isSpecial: false, ratings: [4, 4, 4] },
      { id: 'sun-dn', name: 'Dal Tadka / Palwal-Aloo + Jalebi (2)', day: 'Sunday', meal: 'Dinner', category: 'Dessert', desc: 'Dinner.', isSpecial: false, ratings: [4, 5, 4] }
    ];
    const FALLBACK_POLLS = [{
      id: 'p-1', question: 'Next Friday special dinner?', closesAt: 'Sunday, 6:00 PM', votedBy: [],
      options: [{ id: 'o-1', text: 'Paneer Lababdar', votes: 42 }, { id: 'o-2', text: 'Chole Bhature', votes: 55 }]
    }];
    const FALLBACK_NOTICES = [
      '10:00–10:30 AM: Only bread and butter provided.',
      'RS / PhD: Fruits and milk from 7:00 AM – 11:00 AM.'
    ];

    const readJson = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch { return fb; } };
    const writeJson = (k, v) => localStorage.setItem(k, JSON.stringify(v));

    if (typeof initHallBiteStore === 'function') { try { initHallBiteStore(); } catch {} }
    const seedSource = (typeof SEED_MENU !== 'undefined' && SEED_MENU.length >= 20) ? SEED_MENU : FALLBACK_MENU;
    if (!Array.isArray(readJson(KEYS.MENU, null)) || readJson(KEYS.MENU, []).length < 20) writeJson(KEYS.MENU, seedSource);
    if (!Array.isArray(readJson(KEYS.POLLS, null))) writeJson(KEYS.POLLS, (typeof SEED_POLLS !== 'undefined') ? SEED_POLLS : FALLBACK_POLLS);
    if (!Array.isArray(readJson(KEYS.FEEDBACK, null))) writeJson(KEYS.FEEDBACK, (typeof SEED_FEEDBACK !== 'undefined') ? SEED_FEEDBACK : []);
    if (!Array.isArray(readJson(KEYS.NOTICES, null))) writeJson(KEYS.NOTICES, (typeof SEED_NOTICES !== 'undefined') ? SEED_NOTICES : FALLBACK_NOTICES);

    let session = readJson(KEYS.SESSION, null);
    if (!session || session.role !== 'student') {
      session = { role: 'student', id: '26CH10001', hall: 'SNVH' };
      writeJson(KEYS.SESSION, session);
    }
    document.getElementById('studentBadge').textContent = `${session.id} • ${session.hall || 'SNVH'}`;

    const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    let selectedDay = DAYS[(new Date().getDay() + 6) % 7];
    let charts = [];
    const avg = d => (d.ratings && d.ratings.length) ? d.ratings.reduce((a, b) => a + b, 0) / d.ratings.length : 0;

    function openTab(tab) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + tab));
      if (tab === 'wrapped') renderWrapped();
    }
    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => openTab(b.dataset.tab)));
    document.getElementById('homePollBtn').addEventListener('click', () => openTab('community'));
    document.getElementById('homeMenuBtn').addEventListener('click', () => openTab('menu'));

    function renderAll() {
      const menu = readJson(KEYS.MENU, []);
      const polls = readJson(KEYS.POLLS, []);
      const feedback = readJson(KEYS.FEEDBACK, []);
      const favMap = readJson(KEYS.FAVOURITES, {});
      const favIds = new Set(favMap[session.id] || []);

      const sorted = [...menu].sort((a, b) => avg(b) - avg(a));
      document.getElementById('homeTopDish').textContent = sorted[0]?.name || '—';
      document.getElementById('homeTopRating').textContent = sorted[0] ? `${avg(sorted[0]).toFixed(2)} ★` : '';
      document.getElementById('homePollQ').textContent = polls[0]?.question || 'No active poll';

      document.getElementById('specialsGrid').innerHTML = menu.filter(m => m.isSpecial).slice(0, 6).map(d =>
        `<div class="card"><div class="pill" style="margin-bottom:.4rem">${d.day} • ${d.meal}</div><h4>${d.name}</h4><p class="muted" style="margin-top:.3rem">${d.desc || ''}</p></div>`
      ).join('') || '<div class="card">No specials marked yet.</div>';

      document.getElementById('dayPills').innerHTML = DAYS.map(day =>
        `<button class="day-pill ${day === selectedDay ? 'active' : ''}" type="button" data-day="${day}">${day}</button>`
      ).join('');
      document.querySelectorAll('.day-pill').forEach(btn =>
        btn.addEventListener('click', () => { selectedDay = btn.dataset.day; renderAll(); })
      );

      const q = document.getElementById('menuSearch').value.trim().toLowerCase();
      const meal = document.getElementById('mealFilter').value;
      const cat = document.getElementById('catFilter').value;
      const filtered = menu.filter(item =>
        (!q || item.name.toLowerCase().includes(q) || (item.desc || '').toLowerCase().includes(q) || item.day.toLowerCase().includes(q)) &&
        (q ? true : item.day === selectedDay) &&
        (meal === 'ALL' || item.meal === meal) &&
        (cat === 'ALL' || item.category === cat)
      );

      document.getElementById('menuHeading').textContent = q ? `Search results for "${q}" (${filtered.length})` : `${selectedDay} — SNVH Menu`;
      document.getElementById('menuGrid').innerHTML = filtered.length ? filtered.map(item => `
        <div class="card">
          <div class="row" style="margin-bottom:.45rem">
            <span class="pill">${item.day} • ${item.meal} (${TIMINGS[item.meal] || ''})</span>
            <button class="btn fav-btn" type="button" data-id="${item.id}">${favIds.has(item.id) ? '♥ Saved' : '♡ Save'}</button>
          </div>
          <h4>${item.name}</h4>
          <p class="muted" style="margin:.35rem 0">${item.desc || ''}</p>
          <span class="muted">${item.category} • ${avg(item).toFixed(1)} ★</span>
        </div>
      `).join('') : '<div class="card">No matching dishes found. Try "All Meals" / "All Categories" or click Reset Menu.</div>';

      document.querySelectorAll('.fav-btn').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const m = readJson(KEYS.FAVOURITES, {});
        const s = new Set(m[session.id] || []);
        s.has(id) ? s.delete(id) : s.add(id);
        m[session.id] = [...s];
        writeJson(KEYS.FAVOURITES, m);
        renderAll();
      }));

      document.getElementById('noticesList').innerHTML = readJson(KEYS.NOTICES, FALLBACK_NOTICES).map(n => `<li>${n}</li>`).join('');

      document.getElementById('topDishesList').innerHTML = sorted.slice(0, 3).map(d => `<li>${d.name} — <strong>${avg(d).toFixed(2)} ★</strong></li>`).join('');
      document.getElementById('lowDishesList').innerHTML = [...sorted].reverse().slice(0, 3).map(d => `<li>${d.name} — <strong>${avg(d).toFixed(2)} ★</strong></li>`).join('');
      document.getElementById('meterGrid').innerHTML = menu.slice(0, 12).map(d => `
        <div class="card">
          <h4>${d.name}</h4>
          <div class="muted">${d.day} • ${d.meal} • Avg ${avg(d).toFixed(2)} ★</div>
          <div class="stars" style="margin-top:.5rem">
            ${[1,2,3,4,5].map(n => `<button type="button" class="rate-btn" data-id="${d.id}" data-score="${n}">★</button>`).join('')}
          </div>
        </div>
      `).join('');
      document.querySelectorAll('.rate-btn').forEach(btn => btn.addEventListener('click', () => {
        const list = readJson(KEYS.MENU, []);
        const dish = list.find(x => x.id === btn.dataset.id);
        if (!dish) return;
        dish.ratings = [...(dish.ratings || []), Number(btn.dataset.score)];
        writeJson(KEYS.MENU, list);
        renderAll();
      }));

      document.getElementById('pollsBox').innerHTML = polls.map(p => {
        const total = p.options.reduce((s, o) => s + o.votes, 0) || 1;
        const voted = (p.votedBy || []).includes(session.id);
        return `<div><strong>${p.question}</strong>${p.options.map(o => {
          const pct = Math.round((o.votes / total) * 100);
          return `<div style="margin:.45rem 0"><div class="row"><span>${o.text}</span><button class="btn vote-btn" type="button" data-pid="${p.id}" data-oid="${o.id}" ${voted ? 'disabled' : ''}>Vote (${pct}%)</button></div><div class="progress"><div style="width:${pct}%"></div></div></div>`;
        }).join('')}</div>`;
      }).join('');
      document.querySelectorAll('.vote-btn').forEach(btn => btn.addEventListener('click', () => {
        const list = readJson(KEYS.POLLS, []);
        const poll = list.find(p => p.id === btn.dataset.pid);
        if (!poll || (poll.votedBy || []).includes(session.id)) return;
        const opt = poll.options.find(o => o.id === btn.dataset.oid);
        if (opt) opt.votes += 1;
        poll.votedBy = [...(poll.votedBy || []), session.id];
        writeJson(KEYS.POLLS, list);
        renderAll();
      }));

      document.getElementById('feedbackBoard').innerHTML = feedback.map(f => `
        <div class="card" style="padding:.9rem">
          <div class="row"><strong>${f.category}</strong><span class="badge ${f.status}">${f.status}</span></div>
          <p style="margin:.4rem 0">${f.text}</p>
          <div class="row"><span class="muted">${f.isAnonymous ? 'Anonymous' : f.authorId}</span><button class="btn up-btn" type="button" data-id="${f.id}">▲ ${f.upvotes}</button></div>
        </div>
      `).join('');
      document.querySelectorAll('.up-btn').forEach(btn => btn.addEventListener('click', () => {
        const list = readJson(KEYS.FEEDBACK, []);
        const item = list.find(x => x.id === btn.dataset.id);
        if (!item) return;
        item.upvotedBy = item.upvotedBy || [];
        if (!item.upvotedBy.includes(session.id)) {
          item.upvotes += 1; item.upvotedBy.push(session.id);
          writeJson(KEYS.FEEDBACK, list); renderAll();
        }
      }));

      const favItems = menu.filter(m => favIds.has(m.id));
      document.getElementById('favGrid').innerHTML = favItems.length
        ? favItems.map(d => `<div class="card"><span class="pill">${d.day} • ${d.meal}</span><h4 style="margin-top:.5rem">${d.name}</h4><button class="btn fav-btn" type="button" style="margin-top:.6rem" data-id="${d.id}">Remove</button></div>`).join('')
        : '<div class="card">No favourites saved yet. Click "♡ Save" on any dish in Mess Menu.</div>';
      document.querySelectorAll('#favGrid .fav-btn').forEach(btn => btn.addEventListener('click', () => {
        const m = readJson(KEYS.FAVOURITES, {});
        m[session.id] = (m[session.id] || []).filter(id => id !== btn.dataset.id);
        writeJson(KEYS.FAVOURITES, m);
        renderAll();
      }));
    }

    function renderWrapped() {
      if (typeof Chart === 'undefined') return;
      const menu = readJson(KEYS.MENU, []);
      const totalRatings = menu.reduce((s, d) => s + (d.ratings?.length || 0), 0);
      const best = [...menu].sort((a, b) => avg(b) - avg(a))[0];
      const meals = ['Breakfast','Lunch','Snacks','Dinner'];
      const mealAvgs = meals.map(slot => {
        const list = menu.filter(m => m.meal === slot);
        return list.length ? +(list.reduce((s, d) => s + avg(d), 0) / list.length).toFixed(2) : 0;
      });
      const cats = ['Vegetarian','Non-Vegetarian','Special','Dessert'];
      const catCounts = cats.map(c => menu.filter(m => m.category === c).length);
      document.getElementById('wrappedPersona').textContent = totalRatings > 50 ? 'Campus Food Critic' : 'SNVH Regular Explorer';
      document.getElementById('wrappedStats').innerHTML = `
        <div class="card"><div class="muted">Total Ratings</div><h2>${totalRatings}</h2></div>
        <div class="card"><div class="muted">Top Dish</div><h4>${best?.name || '—'}</h4></div>
        <div class="card"><div class="muted">Best Meal Slot</div><h2>${meals[mealAvgs.indexOf(Math.max(...mealAvgs))]}</h2></div>
        <div class="card"><div class="muted">Menu Items</div><h2>${menu.length}</h2></div>
      `;
      charts.forEach(c => c.destroy());
      charts = [
        new Chart(document.getElementById('mealChart'), { type: 'bar', data: { labels: meals, datasets: [{ label: 'Avg Rating', data: mealAvgs }] } }),
        new Chart(document.getElementById('catChart'), { type: 'doughnut', data: { labels: cats, datasets: [{ label: 'Dishes', data: catCounts }] } })
      ];
    }

    document.getElementById('resetMenuBtn').addEventListener('click', () => {
      localStorage.removeItem(KEYS.MENU);
      localStorage.removeItem(KEYS.NOTICES);
      location.reload();
    });

    document.getElementById('feedbackForm').addEventListener('submit', e => {
      e.preventDefault();
      const list = readJson(KEYS.FEEDBACK, []);
      list.unshift({
        id: 'f-' + Date.now(), category: document.getElementById('fbCategory').value,
        text: document.getElementById('fbText').value.trim(), isAnonymous: document.getElementById('fbAnon').checked,
        authorId: session.id, status: 'Pending', reply: '', upvotes: 1, upvotedBy: [session.id]
      });
      writeJson(KEYS.FEEDBACK, list);
      e.target.reset();
      renderAll();
    });

    document.getElementById('themeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(KEYS.THEME, next);
      document.getElementById('themeToggle').textContent = next === 'dark' ? '☀️ Light' : '🌙 Dark';
    });
    const savedTheme = localStorage.getItem(KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeToggle').textContent = savedTheme === 'dark' ? '☀️ Light' : '🌙 Dark';

    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem(KEYS.SESSION);
      location.href = 'login.html';
    });

    document.getElementById('downloadPdfBtn').addEventListener('click', () => {
      const menu = readJson(KEYS.MENU, []);
      const notices = readJson(KEYS.NOTICES, FALLBACK_NOTICES);
      const exportNode = document.createElement('div');
      exportNode.style.cssText = 'background:#FFF9F0;color:#1F1614;padding:20px;font-family:sans-serif;';
      exportNode.innerHTML = `
        <h2 style="margin:0 0 4px;color:#B91C2C;">SNVH Hall — Weekly Mess Menu (HallBite)</h2>
        <p style="margin:0 0 14px;font-size:12px;color:#555;">Breakfast 7–9 AM • Lunch 12–2 PM • Snacks 4–6 PM • Dinner 7–9 PM</p>
        ${DAYS.map(day => {
          const items = menu.filter(m => m.day === day);
          return `
            <div style="margin-bottom:10px;border:1px solid #ddd;border-radius:8px;padding:10px;background:#fff;page-break-inside:avoid;">
              <strong style="color:#B91C2C;">${day}</strong>
              ${items.length ? items.map(i => `<div style="font-size:12px;margin-top:4px;"><b>${i.meal}:</b> ${i.name}</div>`).join('') : '<div style="font-size:12px;color:#777;">No items listed</div>'}
            </div>
          `;
        }).join('')}
        <div style="font-size:11px;color:#444;margin-top:10px;">${notices.join(' | ')}</div>
      `;
      document.body.appendChild(exportNode);
      const opt = {
        margin: 8,
        filename: 'SNVH_Weekly_Menu.pdf',
        html2canvas: { scale: 2, backgroundColor: '#FFF9F0' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      if (typeof html2pdf === 'function') {
        html2pdf().set(opt).from(exportNode).save().finally(() => exportNode.remove());
      } else {
        exportNode.remove();
        window.print();
      }
    });

    ['menuSearch','mealFilter','catFilter'].forEach(id => document.getElementById(id).addEventListener('input', renderAll));

    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const slots = [['Breakfast', 7*60], ['Lunch', 12*60], ['Snacks', 16*60], ['Dinner', 19*60]];
    const next = slots.find(([, t]) => t > mins) || ['Breakfast', 7*60 + 1440];
    const diff = next[1] - mins;
    document.getElementById('countdownText').textContent = `${Math.floor(diff/60)}h ${diff%60}m`;
    document.getElementById('countdownSlot').textContent = `Until ${next[0]} starts`;

    renderAll();
  </script>
</body>
</html>
```[cite: 4, 6, 7]