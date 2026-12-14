/* =====================================================
   DATA FILE - shop names, types, passwords, offers, items.
   Edit shops/items here. Each item: id, name, price, kw (a one-word photo
   search keyword) and local (path of the saved photo in /images).
   Pictures load in this order: your own uploaded photo -> local file ->
   photo from the internet (by kw). Run download_photos.py once to save
   the internet photos into /images so the site also works offline.
   NOTE: seller passwords here are DEMO ONLY - move to a database later.
   ===================================================== */
const DEFAULT_STORES = /*STORES_JSON*/[
 {
  "id": "cafe",
  "name": "Crispino Cafe",
  "type": "Café",
  "pass": "cafe123",
  "offer": {
   "title": "Student Special",
   "pct": 10,
   "on": true
  },
  "kw": "coffeeshop",
  "local": "images/shops/crispino.jpg",
  "items": [
   {
    "id": 1,
    "name": "Chicken Burger",
    "price": 350,
    "kw": "burger",
    "local": "images/items/cafe-1.jpg"
   },
   {
    "id": 2,
    "name": "Club Sandwich",
    "price": 300,
    "kw": "sandwich",
    "local": "images/items/cafe-2.jpg"
   },
   {
    "id": 3,
    "name": "Chicken Wrap",
    "price": 320,
    "kw": "shawarma",
    "local": "images/items/cafe-3.jpg"
   },
   {
    "id": 4,
    "name": "Chai",
    "price": 80,
    "kw": "chai",
    "local": "images/items/cafe-4.jpg"
   },
   {
    "id": 5,
    "name": "Cold Coffee",
    "price": 350,
    "kw": "icedcoffee",
    "local": "images/items/cafe-5.jpg"
   },
   {
    "id": 6,
    "name": "Hot Coffee",
    "price": 180,
    "kw": "coffee",
    "local": "images/items/cafe-6.jpg"
   },
   {
    "id": 7,
    "name": "Chicken Biryani",
    "price": 380,
    "kw": "biryani",
    "local": "images/items/cafe-7.jpg"
   },
   {
    "id": 8,
    "name": "Creamy Pasta",
    "price": 400,
    "kw": "pasta",
    "local": "images/items/cafe-8.jpg"
   },
   {
    "id": 9,
    "name": "Chicken Nuggets",
    "price": 200,
    "kw": "nuggets",
    "local": "images/items/cafe-9.jpg"
   },
   {
    "id": 10,
    "name": "Chocolate Brownie",
    "price": 200,
    "kw": "brownie",
    "local": "images/items/cafe-10.jpg"
   },
   {
    "id": 11,
    "name": "Cheesecake Slice",
    "price": 320,
    "kw": "cheesecake",
    "local": "images/items/cafe-11.jpg"
   },
   {
    "id": 12,
    "name": "Mineral Water",
    "price": 60,
    "kw": "waterbottle",
    "local": "images/items/cafe-12.jpg"
   }
  ]
 },
 {
  "id": "bites",
  "name": "BU Main Cafe",
  "type": "Fast Food",
  "pass": "bites123",
  "offer": {
   "title": "",
   "pct": 0,
   "on": false
  },
  "kw": "fastfood",
  "local": "images/shops/bu main cafe.jpg",
  "items": [
   {
    "id": 1,
    "name": "Pizza Slice",
    "price": 300,
    "kw": "pizza",
    "local": "images/items/bites-1.jpg"
   },
   {
    "id": 2,
    "name": "French Fries",
    "price": 150,
    "kw": "fries",
    "local": "images/items/bites-2.jpg"
   },
   {
    "id": 3,
    "name": "Samosa Plate",
    "price": 100,
    "kw": "samosa",
    "local": "images/items/bites-3.jpg"
   },
   {
    "id": 4,
    "name": "Zinger Burger",
    "price": 450,
    "kw": "friedchicken",
    "local": "images/items/bites-4.jpg"
   },
   {
    "id": 5,
    "name": "Shawarma",
    "price": 250,
    "kw": "shawarma",
    "local": "images/items/bites-5.jpg"
   },
   {
    "id": 6,
    "name": "Macaroni",
    "price": 300,
    "kw": "macaroni",
    "local": "images/items/bites-6.jpg"
   },
   {
    "id": 7,
    "name": "Paratha Roll",
    "price": 200,
    "kw": "paratha",
    "local": "images/items/bites-7.jpg"
   },
   {
    "id": 8,
    "name": "Loaded Fries",
    "price": 320,
    "kw": "fries",
    "local": "images/items/bites-8.jpg"
   },
   {
    "id": 9,
    "name": "Fresh Juice",
    "price": 180,
    "kw": "juice",
    "local": "images/items/bites-9.jpg"
   },
   {
    "id": 10,
    "name": "Milkshake",
    "price": 260,
    "kw": "milkshake",
    "local": "images/items/bites-10.jpg"
   },
   {
    "id": 11,
    "name": "Ice Cream Cup",
    "price": 150,
    "kw": "icecream",
    "local": "images/items/bites-11.jpg"
   },
   {
    "id": 12,
    "name": "Soft Drink",
    "price": 100,
    "kw": "cola",
    "local": "images/items/bites-12.jpg"
   },
   {
    "id": 13,
    "name": "Donut",
    "price": 120,
    "kw": "donut",
    "local": "images/items/bites-13.jpg"
   }
  ]
 },
 {
  "id": "student",
  "name": "Bites and Beans",
  "type": "Café",
  "pass": "student123",
  "offer": {
   "title": "Exam Week Deal",
   "pct": 15,
   "on": true
  },
  "kw": "cafe",
  "local": "images/shops/download (2).jpg",
  "items": [
   {
    "id": 1,
    "name": "Egg Sandwich",
    "price": 200,
    "kw": "sandwich",
    "local": "images/items/student-1.jpg"
   },
   {
    "id": 2,
    "name": "Masala Omelette",
    "price": 150,
    "kw": "omelette",
    "local": "images/items/student-2.jpg"
   },
   {
    "id": 3,
    "name": "Halwa Puri",
    "price": 280,
    "kw": "puri",
    "local": "images/items/student-3.jpg"
   },
   {
    "id": 4,
    "name": "Chicken Karahi Plate",
    "price": 450,
    "kw": "karahi",
    "local": "images/items/student-4.jpg"
   },
   {
    "id": 5,
    "name": "Chicken Soup",
    "price": 250,
    "kw": "soup",
    "local": "images/items/student-5.jpg"
   },
   {
    "id": 6,
    "name": "Fresh Lemonade",
    "price": 150,
    "kw": "lemonade",
    "local": "images/items/student-6.jpg"
   },
   {
    "id": 7,
    "name": "Mint Margarita",
    "price": 200,
    "kw": "mocktail",
    "local": "images/items/student-7.jpg"
   },
   {
    "id": 8,
    "name": "Karak Chai",
    "price": 120,
    "kw": "tea",
    "local": "images/items/student-8.jpg"
   },
   {
    "id": 9,
    "name": "Iced Latte",
    "price": 280,
    "kw": "latte",
    "local": "images/items/student-9.jpg"
   },
   {
    "id": 10,
    "name": "Pulao",
    "price": 350,
    "kw": "pulao",
    "local": "images/items/student-10.jpg"
   },
   {
    "id": 11,
    "name": "Chicken Rolls",
    "price": 150,
    "kw": "chicken rolls",
    "local": "images/items/student-11.jpg"
   },
   {
    "id": 12,
    "name": "Cookies",
    "price": 120,
    "kw": "cookies",
    "local": "images/items/student-12.jpg"
   },
   {
    "id": 13,
    "name": "Fruit Chaat",
    "price": 250,
    "kw": "fruitsalad",
    "local": "images/items/student-13.jpg"
   }
  ]
 },
 {
  "id": "stat",
  "name": "Stationery Hub",
  "type": "Stationery & Print",
  "pass": "stat123",
  "offer": {
   "title": "",
   "pct": 0,
   "on": false
  },
  "kw": "stationery",
  "local": "images/shops/stationary 2.jpg",
  "items": [
   {
    "id": 1,
    "name": "Pen Set",
    "price": 300,
    "kw": "pen",
    "local": "images/items/pen pack.jpg"
   },
   {
    "id": 2,
    "name": "Calculator",
    "price": 700,
    "kw": "calculator",
    "local": "images/items/calculator.jpg"
   },
   {
    "id": 3,
    "name": "Register",
    "price": 250,
    "kw": "register notebook",
    "local": "images/items/register.jpg"
   },
   {
    "id": 4,
    "name": "Marker Pack",
    "price": 300,
    "kw": "markers",
    "local": "images/items/stat-4.jpg"
   },
   {
    "id": 5,
    "name": "Printing (per page)",
    "price": 15,
    "kw": "printer",
    "local": "images/items/stat-5.jpg"
   },
   {
    "id": 6,
    "name": "Photocopy (per page)",
    "price": 10,
    "kw": "photocopier",
    "local": "images/items/stat-6.jpg"
   },
   {
    "id": 7,
    "name": "USB Drive 32GB",
    "price": 1100,
    "kw": "usbdrive",
    "local": "images/items/stat-7.jpg"
   },
   {
    "id": 8,
    "name": "Stapler",
    "price": 600,
    "kw": "stapler",
    "local": "images/items/stat-8.jpg"
   },
   {
    "id": 9,
    "name": "A4 Paper Rim",
    "price": 1600,
    "kw": "paper",
    "local": "images/items/stat-9.jpg"
   },
   {
    "id": 10,
    "name": "File Folder",
    "price": 150,
    "kw": "folder",
    "local": "images/items/stat-10.jpg"
   },
   {
    "id": 11,
    "name": "Geometry Box",
    "price": 280,
    "kw": "geometry",
    "local": "images/items/stat-11.jpg"
   },
   {
    "id": 12,
    "name": "Backpack",
    "price": 2500,
    "kw": "backpack",
    "local": "images/items/stat-12.jpg"
   },
   {
    "id": 13,
    "name": "Water Bottle",
    "price": 600,
    "kw": "waterbottle",
    "local": "images/items/stat-13.jpg"
   },
   {
    "id": 14,
    "name": "ID Card Holder",
    "price": 150,
    "kw": "lanyard",
    "local": "images/items/stat-14.jpg"
   }
  ]
 }
]/*END_STORES_JSON*/;
