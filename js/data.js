/* ============================================================
   YabaSpace - Sample Data Layer
   In a real deployment this would come from a backend API.
   For this ND project prototype, data lives here and is
   persisted to localStorage so listings/favourites/accounts
   survive page reloads and navigation.
   ============================================================ */

const SEED_APARTMENTS = [
  {
    id: "APT-1001",
    title: "Self-Contain Studio, Off Herbert Macaulay",
    type: "Self-Contain",
    community: "Sabo",
    address: "12 Bode Thomas Close, Sabo, Yaba",
    lat: 6.5083, lng: 3.3789,
    distanceKm: 0.6, walkMin: 8, driveMin: 3,
    rent: 350000, caution: 50000, agency: 35000, agreement: 35000,
    rooms: 1, bathrooms: 1,
    amenities: ["Water", "Electricity (Prepaid)", "Security", "Parking"],
    internet: true, water: "Borehole, 24hrs", security: "Gated compound, night guard",
    status: "available",
    verified: true,
    rating: 4.6,
    reviews: 18,
    posted: "2026-06-02",
    landlord: "Mr. Adewale Ogunleye",
    landlordPhone: "0803 555 0142",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"
    ],
    description: "Compact, well-ventilated self-contain a short walk from the YABATECH main gate. Tiled floors, POP ceiling, fitted kitchen cabinet and 24hr borehole water. Popular with 100/200 level students because of how close it is to campus."
  },
  {
    id: "APT-1002",
    title: "Mini Flat, Onike Waterside Estate",
    type: "Mini Flat",
    community: "Onike",
    address: "5 Alhaji Bashorun Street, Onike",
    lat: 6.5142, lng: 3.3812,
    distanceKm: 1.4, walkMin: 18, driveMin: 6,
    rent: 480000, caution: 80000, agency: 48000, agreement: 48000,
    rooms: 2, bathrooms: 1,
    amenities: ["Water", "Electricity (Prepaid)", "Security", "Internet-ready"],
    internet: true, water: "Borehole + Lagos Water Corp", security: "Fenced, CCTV at gate",
    status: "available",
    verified: true,
    rating: 4.3,
    reviews: 11,
    posted: "2026-05-20",
    landlord: "Mrs. Funmilayo Coker",
    landlordPhone: "0806 213 9087",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ],
    description: "Bedroom and parlour self-contained unit in a quiet estate close to the waterside. Good for two students sharing. Landlady lives on the property and is strict about noise after 10pm."
  },
  {
    id: "APT-1003",
    title: "Shared Room, Akoka Student Lodge",
    type: "Shared Room",
    community: "Akoka",
    address: "21 Alhaji Masha Road, Akoka",
    lat: 6.5169, lng: 3.3863,
    distanceKm: 1.9, walkMin: 24, driveMin: 8,
    rent: 180000, caution: 20000, agency: 18000, agreement: 18000,
    rooms: 1, bathrooms: 1,
    amenities: ["Water", "Electricity (Shared meter)", "Security"],
    internet: false, water: "Borehole, mornings & evenings", security: "Gate closes 11pm",
    status: "available",
    verified: false,
    rating: 3.9,
    reviews: 27,
    posted: "2026-06-15",
    landlord: "Mr. Chidi Okonkwo",
    landlordPhone: "0701 442 7765",
    landlordVerified: false,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
    ],
    description: "Budget-friendly shared room near UNILAG/Akoka axis, popular with first-year students. Two students per room, shared kitchen and bathroom facilities. Not yet verified by our team — inspect physically before paying."
  },
  {
    id: "APT-1004",
    title: "2-Bedroom Flat, Fadeyi Close",
    type: "2 Bedroom Flat",
    community: "Fadeyi",
    address: "8 Ilaje Street, Fadeyi",
    lat: 6.5271, lng: 3.3699,
    distanceKm: 3.2, walkMin: 40, driveMin: 12,
    rent: 750000, caution: 100000, agency: 75000, agreement: 75000,
    rooms: 2, bathrooms: 2,
    amenities: ["Water", "Electricity (Prepaid)", "Security", "Parking", "Internet-ready"],
    internet: true, water: "Borehole, 24hrs", security: "Estate security, access card",
    status: "available",
    verified: true,
    rating: 4.8,
    reviews: 9,
    posted: "2026-06-25",
    landlord: "Chief Emeka Nwachukwu",
    landlordPhone: "0813 900 2214",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ],
    description: "Spacious two-bedroom flat ideal for 3-4 students sharing cost. Located in a residential estate with steady power supply. Slightly further from campus but excellent value per room."
  },
  {
    id: "APT-1005",
    title: "Self-Contain, Ebute-Metta Close",
    type: "Self-Contain",
    community: "Ebute-Metta",
    address: "17 Murtala Muhammed Way, Ebute-Metta",
    lat: 6.4903, lng: 3.3752,
    distanceKm: 2.4, walkMin: 30, driveMin: 10,
    rent: 300000, caution: 40000, agency: 30000, agreement: 30000,
    rooms: 1, bathrooms: 1,
    amenities: ["Water", "Electricity (Prepaid)", "Parking"],
    internet: false, water: "Borehole, mornings only", security: "No dedicated guard",
    status: "occupied",
    verified: true,
    rating: 4.0,
    reviews: 6,
    posted: "2026-04-11",
    landlord: "Mr. Tunde Bakare",
    landlordPhone: "0705 118 3390",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
    ],
    description: "Currently occupied — check back after the next session, or contact the landlord to be notified when it's vacant. Close to Ebute-Metta train station, convenient for students commuting from the mainland."
  },
  {
    id: "APT-1006",
    title: "Mini Flat, Herbert Macaulay Close",
    type: "Mini Flat",
    community: "Yaba",
    address: "34 Herbert Macaulay Way, Yaba",
    lat: 6.5095, lng: 3.3781,
    distanceKm: 0.9, walkMin: 11, driveMin: 4,
    rent: 520000, caution: 70000, agency: 52000, agreement: 52000,
    rooms: 2, bathrooms: 1,
    amenities: ["Water", "Electricity (Prepaid)", "Security", "Internet-ready", "Parking"],
    internet: true, water: "Lagos Water Corp + borehole backup", security: "24hr guard, CCTV",
    status: "available",
    verified: true,
    rating: 4.9,
    reviews: 32,
    posted: "2026-06-28",
    landlord: "Mrs. Adaeze Igwe",
    landlordPhone: "0902 447 6631",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80"
    ],
    description: "One of the closest well-maintained mini flats to the main campus gate. Highly rated by past tenants for reliability of water and power. Tends to get booked quickly at the start of each session."
  },
  {
    id: "APT-1007",
    title: "Shared Room, Sabo Junction",
    type: "Shared Room",
    community: "Sabo",
    address: "3 Commercial Avenue, Sabo",
    lat: 6.5071, lng: 3.3805,
    distanceKm: 0.8, walkMin: 10, driveMin: 4,
    rent: 160000, caution: 15000, agency: 16000, agreement: 16000,
    rooms: 1, bathrooms: 1,
    amenities: ["Water", "Electricity (Shared meter)"],
    internet: false, water: "Borehole, evenings", security: "Shared with neighbours",
    status: "available",
    verified: false,
    rating: 3.5,
    reviews: 14,
    posted: "2026-06-30",
    landlord: "Mr. Ibrahim Suleiman",
    landlordPhone: "0812 665 4420",
    landlordVerified: false,
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"
    ],
    description: "Cheapest listing walking distance from campus. Basic finishing, shared facilities. A few students have flagged inconsistent water supply in reviews — read them before deciding."
  },
  {
    id: "APT-1008",
    title: "2-Bedroom Flat, Akoka Estate",
    type: "2 Bedroom Flat",
    community: "Akoka",
    address: "9 University Road, Akoka",
    lat: 6.5188, lng: 3.3841,
    distanceKm: 2.1, walkMin: 26, driveMin: 9,
    rent: 680000, caution: 90000, agency: 68000, agreement: 68000,
    rooms: 2, bathrooms: 2,
    amenities: ["Water", "Electricity (Prepaid)", "Security", "Parking", "Internet-ready"],
    internet: true, water: "Borehole, 24hrs", security: "Estate gate, resident association",
    status: "available",
    verified: true,
    rating: 4.4,
    reviews: 7,
    posted: "2026-06-08",
    landlord: "Dr. (Mrs.) Bola Fashola",
    landlordPhone: "0817 224 5590",
    landlordVerified: true,
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80"
    ],
    description: "Quiet estate near the UNILAG/YABATECH axis, good for final-year students who want a calmer study environment. Reliable estate management and steady power supply."
  }
];

/* ---------- Local storage keys ---------- */
const LS_KEYS = {
  APARTMENTS: "ysf_apartments",
  USERS: "ysf_users",
  SESSION: "ysf_session",
  FAVOURITES: "ysf_favourites",
  REPORTS: "ysf_reports",
  REVIEWS: "ysf_reviews"
};

/* ---------- Bootstrap storage on first load ---------- */
function initData() {
  if (!localStorage.getItem(LS_KEYS.APARTMENTS)) {
    localStorage.setItem(LS_KEYS.APARTMENTS, JSON.stringify(SEED_APARTMENTS));
  }
  if (!localStorage.getItem(LS_KEYS.USERS)) {
    const demoUsers = [
      { id: "U-1", role: "student", name: "Chiamaka Eze", email: "student@demo.com", password: "demo123", matric: "ND/CS/24/0091" },
      { id: "U-2", role: "landlord", name: "Adewale Ogunleye", email: "landlord@demo.com", password: "demo123", phone: "0803 555 0142" },
      { id: "U-3", role: "admin", name: "System Admin", email: "admin@demo.com", password: "demo123" }
    ];
    localStorage.setItem(LS_KEYS.USERS, JSON.stringify(demoUsers));
  }
  if (!localStorage.getItem(LS_KEYS.FAVOURITES)) {
    localStorage.setItem(LS_KEYS.FAVOURITES, JSON.stringify([]));
  }
  if (!localStorage.getItem(LS_KEYS.REPORTS)) {
    localStorage.setItem(LS_KEYS.REPORTS, JSON.stringify([]));
  }
  if (!localStorage.getItem(LS_KEYS.REVIEWS)) {
    localStorage.setItem(LS_KEYS.REVIEWS, JSON.stringify([]));
  }
}

function getApartments() {
  return JSON.parse(localStorage.getItem(LS_KEYS.APARTMENTS) || "[]");
}
function saveApartments(list) {
  localStorage.setItem(LS_KEYS.APARTMENTS, JSON.stringify(list));
}
function getApartmentById(id) {
  return getApartments().find(a => a.id === id);
}
function getUsers() {
  return JSON.parse(localStorage.getItem(LS_KEYS.USERS) || "[]");
}
function saveUsers(list) {
  localStorage.setItem(LS_KEYS.USERS, JSON.stringify(list));
}
function getSession() {
  const s = localStorage.getItem(LS_KEYS.SESSION);
  return s ? JSON.parse(s) : null;
}
function setSession(user) {
  localStorage.setItem(LS_KEYS.SESSION, JSON.stringify(user));
}
function clearSession() {
  localStorage.removeItem(LS_KEYS.SESSION);
}
function getFavourites() {
  return JSON.parse(localStorage.getItem(LS_KEYS.FAVOURITES) || "[]");
}
function saveFavourites(list) {
  localStorage.setItem(LS_KEYS.FAVOURITES, JSON.stringify(list));
}
function getReports() {
  return JSON.parse(localStorage.getItem(LS_KEYS.REPORTS) || "[]");
}
function saveReports(list) {
  localStorage.setItem(LS_KEYS.REPORTS, JSON.stringify(list));
}
function getReviews() {
  return JSON.parse(localStorage.getItem(LS_KEYS.REVIEWS) || "[]");
}
function saveReviews(list) {
  localStorage.setItem(LS_KEYS.REVIEWS, JSON.stringify(list));
}

initData();
