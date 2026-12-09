/* ================================================================
   AK Media — site data, shared by index.html and client.html
   ================================================================ */

/* ----------------------------------------------------------------
   VIDEO LIST — edit here!
   Only selected videos are shown on the site. Drop the video file
   in assets/videos/ and set its path as "src". Leave src as null
   to show a placeholder until the file is in place.
   category: "reels" | "commercial" | "bts"
   client: the slug of a client in CLIENTS below, so the video also
   shows on that client's page.
   ---------------------------------------------------------------- */
const VIDEOS = [
  // Reels (portrait, cars & vertical edits)
  { title: "Däckcentrum, Porsche 718 Spyder", category: "reels", client: "dackcentrum", src: "assets/videos/porsche-dackcentrum.mp4" },
  { title: "Tom Auto AB, Mercedes-AMG C63", category: "reels", src: "assets/videos/tomauto-c63.mp4" },
  { title: "Däckcentrum, Range Rover", category: "reels", client: "dackcentrum", src: "assets/videos/rangerover-reel.mp4" },
  { title: "Venedig, Reklamvideo", category: "reels", client: "venedig", src: "assets/videos/helsingborg-reel.mp4" },
  // Commercial shoots (landscape, rendered as wide 16:9 cards)
  { title: "Däckcentrum, Car & wheels", category: "commercial", client: "dackcentrum", src: "assets/videos/custom-wheels.mp4", wide: true },
  { title: "Halmstad University, International department", category: "commercial", client: "halmstad-university", src: "assets/videos/hh-campus-aerial.mp4", wide: true },
  { title: "Ademi AB, Client interview", category: "commercial", src: "assets/videos/industrial-aerial.mp4", wide: true },
  { title: "Däckcentrum, Reklamfilm", category: "commercial", client: "dackcentrum", src: "assets/videos/helsingborg-cityfilm.mp4", wide: true },
  // BTS
  { title: "Däckcentrum, Premium Wheel & Tire", category: "bts", client: "dackcentrum", src: "assets/videos/dackcentrum-showroom.mp4" },
  { title: "Däckcentrum, Premium Wheel & Tire", category: "bts", client: "dackcentrum", src: "assets/videos/dackcentrum-wheels.mp4" },
  { title: "Ademi AB, In studio", category: "bts", src: "assets/hero.mp4" },
  { title: "IBJJF, European Championship", category: "bts", client: "ibjjf", src: "assets/videos/sports-event.mp4" },
];

const CATEGORY_LABELS = {
  en: { reels: "Reels", commercial: "Commercial shoots", bts: "BTS", soon: "Coming soon" },
  sv: { reels: "Reels", commercial: "Reklamfilm", bts: "BTS", soon: "Kommer snart" },
};

/* ----------------------------------------------------------------
   CLIENTS — edit here!
   Each client gets a card in the "Featured clients" grid and its own
   page at /clients/<slug>. Only add results and reviews the client
   has actually had; a client without them still gets a page with
   the year they joined and their videos.
   group: "local" | "intl" (which row of the grid)
   light: true = white logo background
   logoClass: "zoom" = crop into a square logo, "raise" = nudge up a
   logo with extra whitespace below it
   results.proof: screenshot of the numbers, in assets/results/
   ---------------------------------------------------------------- */
const CLIENTS = [
  {
    slug: "excite", name: "Excite", group: "local", since: 2025,
    logo: "assets/clients/excite.png", light: true, url: "https://exciteclo.com/",
    results: {
      proof: "assets/results/excite.jpg",
      proofAlt: "Excite's TikTok videos with their view counts",
      stats: [
        { value: "10", en: "videos", sv: "videor" },
        { value: "5", en: "days", sv: "dagar" },
        { value: "1M+", en: "views", sv: "visningar" },
        { value: "10x", en: "ROAS", sv: "ROAS" },
      ],
    },
    review: {
      en: '"Revenue is up 5x since we started with AK Media. That says more than I ever could."',
      sv: '"Omsättningen har ökat 5x sedan vi började med AK Media. Det säger mer än vad jag kan."',
      author: "Dany R, COO, Exciteclo",
    },
  },
  {
    slug: "dackcentrum", name: "Däckcentrum", group: "local", since: 2026,
    logo: "assets/clients/dackcentrum.png", url: "https://dc.se/",
  },
  {
    slug: "burger-mansion", name: "Burger Mansion", group: "local", since: 2025,
    logo: "assets/clients/burgermansion.png", url: "https://burgermansion.se/",
    results: {
      proof: "assets/results/burgermansion.jpg",
      proofAlt: "Burger Mansion's TikTok videos with their view counts",
      stats: [
        { value: "3", en: "videos", sv: "videor" },
        { value: "7", en: "days", sv: "dagar" },
        { value: "250K+", en: "views", sv: "visningar" },
        { value: "10K+", en: "engagements", sv: "interaktioner" },
        { value: "0", en: "ad spend", sv: "kr i annonsbudget" },
      ],
    },
  },
  {
    slug: "venedig", name: "Venedig Restaurang", group: "local", since: 2025,
    logo: "assets/clients/venedig.webp", logoClass: "zoom", url: "https://www.restaurangvenedig.se/",
  },
  {
    slug: "qvantum", name: "Qvantum", group: "intl", since: 2025,
    logo: "assets/clients/qvantum.png", light: true, url: "https://www.qvantum.com/sv/",
  },
  {
    slug: "halmstad-university", name: "Halmstad University", group: "intl", since: 2026,
    logo: "assets/clients/hh-en.svg", light: true, logoClass: "raise", url: "https://www.hh.se/english.html",
  },
  {
    slug: "abu-dhabi-ajp", name: "Abu Dhabi AJP", group: "intl", since: 2025,
    logo: "assets/clients/ajp.svg", light: true, url: "https://ajptour.com/en",
  },
  {
    slug: "ibjjf", name: "IBJJF", group: "intl", since: 2026,
    logo: "assets/clients/ibjjf.svg", url: "https://ibjjf.com/",
  },
];
