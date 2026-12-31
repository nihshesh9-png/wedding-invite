// ============================================================
//  EDIT THIS FILE ONLY — everything on the invitation comes from here.
// ============================================================
window.WEDDING = {
  partner1: "Nihshesh",
  partner2: "Khyati",
  monogram: "N & K",
  tagline: "are getting married",

  // Shown on the cover and above the names. Set to "" to hide.
  coverLine: "शुभ विवाह",
  blessing: "॥ श्री गणेशाय नमः ॥",
  // Personal greeting: add #name to the link you send, e.g. ...#sharma-family shows "Dear Sharma Family"
  introHint: "Pull the pearls",

  // Main day (venue local time, with India's offset)
  date: "2027-01-26T17:00:00+05:30",
  dateText: "Tuesday, 26 January 2027",
  city: "Baghpat",

  // Background music (file in assets/); starts softly after the guest taps to open, loops
  music: "assets/background-music.mp3",
  tune: true, // original tune, used only when music is ""
  song: null,

  heroPhoto: "assets/img/hero.jpg",

  // ---- Invitation letter -----------------------------------
  letterGreeting: "Dear family and friends,",
  letter: "With the blessings of our families, we would love for you to be with us as we tie the knot and begin our forever, together.",
  families: [
    { partner: "Nihshesh", label: "Groom's family", names: ["Awadhesh & Gaytri Dixit", "Naresh & Saroj Dixit", "Rishi Dixit"] },
    { partner: "Khyati", label: "Bride's family", names: ["Ravikant & Anju Sharma", "Ujjwal Vats", "Sonia Sharma", "Siddhi"] }
  ],

  // ---- Little moments ----------------------------------------
  gallery: [
    { src: "assets/img/e1.jpg" },
    { src: "assets/img/e2.jpg" },
    { src: "assets/img/e3.jpg" },
    { src: "assets/img/e4.jpg" },
    { src: "assets/img/g1.jpg", caption: "January 2026" },
    { src: "assets/img/g2.jpg", caption: "July 2026" },
    { src: "assets/img/g3.jpg", caption: "December 2026" },
    { src: "assets/img/g4.jpg", caption: "September 2026" }
  ],

  // ---- Events ----------------------------------------------
  // place: "" or placeholder:true shows "Venue to be confirmed"
  events: [
    { name: "Mehendi", start: "2027-01-24T16:00:00+05:30", hours: 3, when: "Sunday, 24 January · 4:00 PM",
      place: "Venue to be confirmed", placeholder: true, mapsLink: "",
      blurb: "Henna, songs and an afternoon full of colour", color: "#3e8e6e", icon: "assets/img/medallion-0.webp", dress: "" },
    { name: "Shubh Vivah", start: "2027-01-26T17:00:00+05:30", hours: 3, when: "Tuesday, 26 January · 5:00 PM",
      place: "Dreamland Banquet, Baghpat", venue: true,
      blurb: "The pheras, the vows and the blessings of everyone we love", color: "#a0257a", icon: "assets/img/medallion-1.webp", dress: "" },
    { name: "Reception", start: "2027-01-26T20:00:00+05:30", hours: 3, when: "Tuesday, 26 January · 8:00 PM",
      place: "Dreamland Banquet, Baghpat", venue: true,
      blurb: "Dinner, music and dancing into the night", color: "#b8841f", icon: "assets/img/medallion-2.webp", dress: "" }
    // dress: optional colour theme, e.g. "Shades of green"
  ],

  venue: {
    name: "Dreamland Banquet",
    address: "Delhi–Baghpat Road, beside NBCC Town, opposite Pillar No. 169, Khekra, Baghpat, Uttar Pradesh 250101",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Dreamland+Banquet+Khekra+Baghpat&query_place_id=ChIJuyoNDmJVDDkRFb5th_iGTmE",
    qr: "assets/venue-qr.svg" // scans to the same map link
  },

  // ---- RSVP ------------------------------------------------
  rsvp: {
    whatsapp: "917355278231",
    deadlineText: "Kindly reply by 10 January 2027"
  },
  contacts: [
    { name: "RSVP", phone: "+91 73552 78231" },
    { name: "RSVP", phone: "+91 84294 57587" }
  ],

  footerNote: "We can't wait to celebrate with you."
};
