export const ENQUIRE_URL = "https://tally.so/r/dWXBgK";
export const WHATSAPP_URL = "https://wa.me/6282340891852";
export const INSTAGRAM_URL = "https://www.instagram.com/theshaba_shala";
export const EMAIL = "events@byaiesha.com";
export const PHONE = "+62 361 701695";
export const PHONE_TEL = "tel:+62361701695";
export const WHATSAPP_LABEL = "+62 823-4089-1852";

export const NAV = [
  { id: "experience", label: "Experience" },
  { id: "practitioners", label: "Practitioners" },
  { id: "location", label: "Location" },
  { id: "journey", label: "Journey" },
  { id: "packages", label: "Packages" },
  { id: "moments", label: "Moments" },
  { id: "dates", label: "Dates" },
] as const;

export const HERO_SLIDES = [
  { img: "hero-exterior", alt: "The Shaba Shala wooden pavilion among tropical trees", pos: "50% 60%" },
  { img: "hero-studio", alt: "Open-air wooden yoga studio with louvred shutters", pos: "50% 50%" },
  { img: "hero-pool", alt: "Pool and sun loungers at Balquisse Heritage Hotel", pos: "50% 55%" },
  { img: "hero-shrine", alt: "Sacred water pool beside a Balinese shrine", pos: "50% 55%" },
];

export const AUDIENCES = [
  { title: "On your own", text: "Follow your own rhythm, held by a like-minded group." },
  { title: "As a couple", text: "Slow down together, beyond the routines of daily life." },
  { title: "With friends", text: "Share Bali differently, through culture and healing." },
];

/** `alt` marks an image-only tile: a photo that belongs to the category but has no programme item of its own. */
export type ExpItem = { title?: string; text?: string; alt?: string; img: string; img2?: string; pos?: string };
export const EXPERIENCE: { key: string; label: string; items: ExpItem[] }[] = [
  {
    key: "movement",
    label: "Movement",
    items: [
      { title: "Mindful Yoga", text: "A slow practice exploring the meaning behind each posture.", img: "exp-mindful" },
      { title: "Hatha Yoga", text: "Postures held with conscious breath for alignment and ease.", img: "exp-hatha" },
      { title: "Vinyasa Yoga", text: "A breath-led flow that builds strength and balance.", img: "exp-vinyasa" },
      { title: "Yin Yoga", text: "Long, restful holds that release deep, stored tension.", img: "exp-yin" },
    ],
  },
  {
    key: "meditation",
    label: "Meditation & Sound",
    items: [
      { title: "Guided Meditation", text: "Breath and visualisation to quiet the mind.", img: "exp-guided" },
      { title: "Flying Meditation", text: "Weightless rest, held in a soft yoga hammock.", img: "exp-flying" },
      { title: "Sound Bath", text: "Singing bowls that ease you into deep relaxation.", img: "exp-soundbath" },
      { title: "Floating Sound Healing", text: "Float on water as resonant instruments surround you.", img: "exp-floating" },
    ],
  },
  {
    key: "healing",
    label: "Healing",
    items: [
      { title: "Reiki", text: "Light-touch energy work that restores calm and balance.", img: "exp-reiki" },
      { title: "Holistic Massage", text: "Intuitive, targeted pressure to unwind the whole body.", img: "exp-holistic" },
      { title: "Balinese Massage", text: "Flowing strokes and aromatic oils from local tradition.", img: "exp-balinese" },
      { alt: "An open-air treatment lounge in the hotel gardens", img: "exp-lounge" },
    ],
  },
  {
    key: "workshops",
    label: "Workshops",
    items: [
      { title: "Balinese Offerings", text: "Weave your own Canang Sari with Jero Made, then offer it at our temple.", img: "exp-offerings" },
      { title: "Healing Oil", text: "Blend a personal massage oil from natural aromatics.", img: "exp-oil" },
      { title: "Crafting Incense", text: "Shape your own incense from herbs, flowers and woods.", img: "exp-incense" },
      { alt: "Dried herbs, flowers and woods laid out for blending", img: "exp-herbal" },
    ],
  },
  {
    key: "ceremonies",
    label: "Ceremonies",
    items: [
      { title: "Melukat in our Sampuran Pool", text: "A Balinese water purification with prayer and holy water.", img: "exp-melukat", img2: "exp-marigold" },
      { title: "Spiritual & Ancestral Guidance", text: "A one-on-one intuitive session with Jero Ani, our Balian.", img: "exp-guidance", img2: "exp-balian" },
    ],
  },
  {
    key: "activities",
    label: "Activities",
    items: [
      { title: "Mandala Opening", text: "Open the retreat around a flower mandala and a shared intention.", img: "exp-mandala" },
      { title: "Cacao Ceremony", text: "A heart-opening ritual by the bonfire, under the stars.", img: "exp-cacao" },
      { title: "Balinese Dance", text: "Music, movement and stories passed down through generations.", img: "exp-dance" },
    ],
  },
];

export const PRACTITIONERS = [
  { name: "Brian", role: "Yoga & Sound Healing", img: "p-brian", pos: "60% 40%", text: "RYT 200 teacher and certified sound healer. Brian weaves Hatha, Vinyasa, Yin, breathwork and sound into grounded, personal practice." },
  { name: "Adam Alydrus", role: "Musician & Sound Healer", img: "p-adam", pos: "50% 35%", text: "A multi-instrumentalist from Borneo, playing handpan, flutes and the Indulung, an instrument he designed and built himself." },
  { name: "Ibu Jero Ani", role: "Balinese Spiritual Priest", img: "p-jeroani", pos: "50% 30%", text: "Devoted to healing and purification through Melukat, prayer, energy work and spiritual guidance." },
  { name: "Ibu Jero Made", role: "In-house Balinese Priest", img: "p-jeromade", pos: "50% 30%", text: "Part of the Balquisse family for 21 years, she leads the sacred Balinese offering experience." },
  { name: "Joko", role: "Holistic Healing Massage", img: "p-joko", pos: "50% 30%", text: "From Solo, Central Java, with 27 years of practice in traditional healing, acupuncture and oriental medicine." },
  { name: "Ketut", role: "Reiki Tummo", img: "p-ketut", pos: "50% 35%", text: "A Reiki Tummo practitioner from Tabanan, with over 20 years of gentle, deeply calming energy work." },
  { name: "Koming", role: "Herbal Drinks", img: "p-koming", pos: "40% 35%", text: "With Balquisse for 23 years, Koming guides the traditional herbal drink-making experience." },
];

export const LOCATIONS = [
  { title: "The Shaba Shala", img: "loc-shala", text: "A wooden sanctuary for yoga, meditation, sound and workshops. Open-air or air-conditioned, with gym access throughout.", pos: "50% 50%" },
  { title: "Balquisse Heritage Hotel", img: "loc-hotel", text: "Lush gardens, pools and a spa: an intimate setting to rest and settle into the rhythm of the retreat.", pos: "50% 60%" },
  { title: "Saybah Restaurant", img: "loc-saybah", text: "Generous Indonesian fusion from fresh, seasonal produce. Every dietary need welcome with notice.", pos: "50% 55%" },
];

export const AMENITIES = [
  { icon: "icon-bed", label: "Bed", value: "Double king-size or twins" },
  { icon: "icon-view", label: "View", value: "Pool or garden" },
  { icon: "icon-bathroom", label: "Bathroom", value: "Bathtub & shower" },
  { icon: "icon-terrace", label: "Terrace", value: "Private terrace or balcony" },
  { icon: "icon-amenities", label: "Amenities", value: "Organic" },
  { icon: "icon-tv", label: "TV", value: "Smart TV" },
];

export const RHYTHM = [
  { time: "Morning", text: "Meditation, yoga and breakfast" },
  { time: "Late morning", text: "Free time or healing treatments" },
  { time: "Afternoon", text: "Lunch and cultural workshops" },
  { time: "Evening", text: "Ceremonies and shared dinners" },
];

export const HEALING_CHOICE = "Choose Reiki, a holistic or Balinese massage, guidance with Ibu Jero Ani, or the herbal drinks workshop.";

export const DAYS = [
  {
    day: "Day 1", theme: "Arrival, Intention, Purification", img: "day-1", alt: "Hands lighting a sage bundle beside a candle in the shala",
    slots: [
      ["2:00 – 3:30 PM", "Arrival, check-in & Mandala Opening Ceremony"],
      ["3:30 – 5:30 PM", "Melukat purification & the wishing tree"],
      ["5:30 – 7:00 PM", "Time for yourself"],
      ["7:00 – 9:00 PM", "Rijsttafel dinner & Balinese dance"],
    ],
  },
  {
    day: "Day 2", theme: "Movement, Culture, Connection", img: "day-2", alt: "A marigold offering on a Shaba Shala yoga mat",
    slots: [
      ["6:30 – 8:00 AM", "Meditation & Mindful Yoga"],
      ["8:00 – 10:00 AM", "Breakfast"],
      ["10:00 AM – 12:00 PM", "Healing at your own pace"],
      ["12:00 – 2:00 PM", "Lunch"],
      ["2:00 – 3:30 PM", "The Sacred Art of Balinese Offerings"],
      ["3:30 – 4:00 PM", "Healthy indulgence"],
      ["4:00 – 5:30 PM", "Yin Yoga & Flying Meditation"],
      ["5:30 – 7:00 PM", "Time for yourself"],
      ["7:00 – 9:00 PM", "Dinner"],
    ],
  },
  {
    day: "Day 3", theme: "Restore, Create, Reconnect", img: "day-3", alt: "Daybeds beside the hotel pool in the morning sun",
    slots: [
      ["6:30 – 8:00 AM", "Meditation & Vinyasa Yoga"],
      ["8:00 – 10:00 AM", "Breakfast"],
      ["10:00 AM – 12:00 PM", "Healing at your own pace"],
      ["12:00 – 2:00 PM", "Lunch"],
      ["2:00 – 3:30 PM", "Create Your Own Healing Oil"],
      ["3:30 – 4:00 PM", "Healthy indulgence"],
      ["4:00 – 5:30 PM", "Hatha Yoga & Sound Bath"],
      ["5:30 – 7:00 PM", "Time for yourself"],
      ["7:00 – 9:00 PM", "Dinner"],
    ],
  },
  {
    day: "Day 4", theme: "Healing, Reflection, Celebration", img: "day-4", alt: "A candlelit farewell table set with marigolds and hydrangeas",
    slots: [
      ["6:30 – 8:00 AM", "Meditation & Mindful Yoga"],
      ["8:00 – 10:00 AM", "Breakfast"],
      ["10:00 AM – 12:00 PM", "Healing at your own pace"],
      ["12:00 – 2:00 PM", "Lunch"],
      ["2:00 – 3:30 PM", "The Ritual of Crafting Incense"],
      ["3:30 – 4:00 PM", "Healthy indulgence"],
      ["4:00 – 6:00 PM", "Yin Yoga, Sound Healing & Floating Meditation"],
      ["6:00 – 7:00 PM", "Time for yourself"],
      ["7:00 – 9:00 PM", "Shared dinner, cacao ceremony & bonfire"],
    ],
  },
  {
    day: "Day 5", theme: "Integration, Closing, Farewell", img: "day-5", alt: "A Balinese split gate on the hotel lawn",
    slots: [
      ["7:00 – 8:00 AM", "Vinyasa Yoga"],
      ["8:00 – 10:00 AM", "Breakfast"],
      ["10:00 – 11:00 AM", "Closing ceremony"],
      ["11:00 AM – 12:00 PM", "Time for yourself"],
      ["12:00 PM", "Check-out & farewell"],
    ],
  },
] as const;

export const PACKAGES = [
  {
    name: "Campuhan Immerse",
    kind: "Stay package",
    img: "room-tub",
    intro: "The complete journey, staying at Balquisse Heritage Hotel.",
    includes: [
      "Accommodation, single or double",
      "Every yoga, meditation, workshop & ceremony",
      "Balinese massage + one healing session",
      "All meals and afternoon treats",
      "Airport transfer & hotel facilities",
    ],
    prices: [
      { amount: "IDR 45,500,000", note: "single occupancy" },
      { amount: "IDR 38,500,000", note: "per person, double" },
    ],
  },
  {
    name: "Campuhan Experience",
    kind: "Retreat-only package",
    img: "exp-guided",
    intro: "Staying nearby? Join every session and shared meal.",
    includes: [
      "Every yoga, meditation, workshop & ceremony",
      "Balinese massage + one healing session",
      "All meals and afternoon treats",
      "Yoga equipment",
      "Accommodation & daily transport not included",
    ],
    prices: [{ amount: "IDR 29,500,000", note: "net per person" }],
  },
  {
    name: "Campuhan Moment",
    kind: "One-day retreat",
    img: "exp-offerings",
    intro: "Step into Campuhan for a single, unhurried day.",
    includes: [
      "Selected yoga & meditation sessions",
      "Selected workshops or ceremonies",
      "Meals in the day’s programme",
      "Hotel facilities for the day",
      "Accommodation & transport not included",
    ],
    prices: [{ amount: "On request", note: "contact us for details" }],
  },
];

export const GALLERY = [
  "poolside-gourmet-dining-spread", "balinese-dance-performance", "restorative-yin-yoga-bolster-session",
  "authentic-balinese-nasi", "balinese-shrine-offering-ceremony", "wooden-building", "balinese-incense-blessing-ritual",
  "essential-oil-aromatherapy-wellness", "mediterranean-courtyard-water-feature", "balinese-brick-gate",
  "energy-healing-reiki", "outdoor-dining-deck-chandeliers", "candlelit-dining-lounge", "traditional-balinese-gate",
  "bali-coastal-beach-landscape", "vintage-car-tour-bali", "indoor-fitness-gym-studio", "aerial-yoga-hammock-session",
  "stone-pathway", "balinese-healer-spiritual-blessing", "balinese-flower-mandala-incense", "sage-green-luxury-suite-interior",
  "balinese-spa-massage-treatment", "gourmet-breakfast-croissant-scrambled-eggs", "luxury-bedroom-ensuite-bathtub",
  "heritage-bedroom-suite-interior", "tropical-garden-pavilion-grounds", "swimming-pool-sun-loungers-bali",
  "balinese-water-purification-ritual", "bedroom-suite-bali", "meditation-instructor-lotus-pose",
  "floating-sound-healing-pool", "yoga-class-instructor-bali", "garden-outdoor-lounge-bali",
  "luxury-suite-bathroom-interior", "swimming-pool-villa-retreat",
];

export const TERMS = [
  { title: "Payment", text: "A 40% non-refundable deposit confirms your place. The balance is due one month before the retreat; later bookings pay in full." },
  { title: "Cancellation", text: "Bookings are non-refundable but can be transferred to another guest with written notice. If we ever cancel, we offer new dates or a credit." },
  { title: "Insurance", text: "We strongly recommend travel insurance covering cancellation, medical costs and personal belongings." },
  { title: "Health", text: "Please share any medical conditions, injuries, allergies or dietary needs in advance, and practise within your own limits." },
  { title: "Programme", text: "The schedule may shift slightly with the group and practitioners, always to enhance your experience." },
  { title: "Belongings", text: "Every care is taken, but we cannot accept responsibility for loss, theft or damage to personal belongings." },
  { title: "Photography", text: "Photos may be taken during the retreat. Let us know before it begins if you would rather not appear." },
];

export const DATES_2027 = [
  { days: "21 – 25", month: "January" },
  { days: "1 – 5", month: "April" },
  { days: "8 – 12", month: "July" },
  { days: "21 – 25", month: "October" },
];

export const FAMILY = [
  { name: "Balquisse Heritage Hotel", place: "Bali" },
  { name: "The Shaba House", place: "Bali" },
  { name: "The Shaba Casba", place: "Marrakech" },
  { name: "The Shaba Phinisi", place: "Indonesia" },
];
