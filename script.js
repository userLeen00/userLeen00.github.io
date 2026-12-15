/* =========================================================
   ✏️  EDIT YOUR CONTENT HERE — the whole page is generated
   from this one object.
   status: "done" (reached) | "now" (in production) | "next" (coming soon)
   ========================================================= */
const PROFILE = {
  firstName: "Leen",
  fullName: "Leen Shannak",
  studio: "A Leen Shannak Production",
  location: "Jordan",
  study: "HTU",
  github: "userLeen00", // repos load live from this account
  tagline:
    "I'm the one with the camera. I photograph, film and edit, I study IT at HTU, and I'm building my way to an AI assistant of my own. This is my road so far, and the road ahead.",

  /* Mini Leen's lines, per scene. She speaks the first line when you
     arrive at a scene; tapping her plays the next one. */
  narrator: {
    hero: ["Hi! I'm Mini Leen, your guide for tonight's screening. Scroll down and I'll walk you through it.", "Psst, the rings are new. Every chapter of this road earned one."],
    camera: ["This is my favourite part. Press the shutter! 📸", "Tap the photo to flip it. There's a date and a story on the back.", "The album is down there too. One page for every event."],
    craft: ["Three crafts: media, IT and web. I never could pick just one.", "Media taught me how people feel. IT taught me how things actually work."],
    road: ["This is the plot. Gold is what I've reached, pink is what I'm filming right now, lilac is still a dream.", "Keep scrolling. The road draws itself as you go.", "Spoiler: the ending involves building my own JARVIS."],
    work: ["The filmography. StockNest is the big one in production right now.", "Every project here started as a 'what if'."],
    screening: ["Welcome to the screening room! These are my reels and AI-generated films.", "Grab popcorn. 🍿"],
    awards: ["Awards night! Swipe the photos to see how each one happened.", "Best Recap was my favourite. Media and me, a winning team. 🏆", "172 volunteering hours in one year. Worth every minute. 💗", "International Week, MUN, MicroMouse, SUMO… busy fall!", "I film a robot called DeathRoll. Yes, it fights. 🤖"],
    stills: ["Stills from the set. Tap any photo to see it big.", "I'm usually the one behind the camera, so these are rare!"],
    source: ["Behind the scenes, this is my real GitHub, loaded live.", "Robots, salons, bakeries, health data... I build a bit of everything."],
    quote: ["That's the whole philosophy, really."],
    credits: ["Roll credits! Want to be in the sequel? Say hi below.", "Thanks for watching. 💗"],
  },

  /* 📷 The camera near the top. Each press of the shutter prints the next photo
     in "roll" (use any photo that is already in an award below). "portrait" is
     the photo of you on the opening screen. */
  camera: {
    portrait: { src: "assets/awards/htumun/photo-7.jpg", date: "26–28 SEP 2026", caption: "me, camera always on", focus: "62% 70%" },
    roll: [
      "assets/awards/htumun/photo-12.jpg",
      "assets/awards/sumo/photo-1.jpg",
      "assets/awards/volunteering/photo-1.jpg",
      "assets/awards/media/photo-3.jpg",
      "assets/awards/international-week/photo-2.jpg",
      "assets/awards/htumun/photo-7.jpg",
      "assets/awards/deathroll/photo-2.jpg",
      "assets/awards/micromouse/photo-4.jpg",
      "assets/awards/htumun/photo-5.jpg",
      "assets/awards/media/photo-2.jpg",
      "assets/awards/sumo/photo-7.jpg",
      "assets/awards/volunteering/photo-3.jpg",
    ],
  },

  craft: [
    { title: "Media", icon: "camera", text: "Visual storytelling across photo, video, brand and AI-generated film. Content people stop scrolling for, and identities that feel like someone.", chips: ["Photography", "Video editing", "AI video", "Brand identity", "Social strategy"] },
    { title: "IT", icon: "chip", text: "How machines think underneath: operating systems, processes, memory and networks. The foundation that makes everything else possible.", chips: ["Operating systems", "Cisco networking", "Packet Tracer", "Linux", "Hardware"] },
    { title: "Web & Software", icon: "globe", text: "Where design and logic meet. Websites and systems that look considered and work hard, from front-end to database.", chips: ["HTML / CSS / JS", "PHP", "Java", "SQL", "Python"] },
  ],

  road: [
    { when: "Act I", title: "The Spark", era: "Falling for media", status: "done", progress: 100, text: "Picked up a camera and never put it down. Learned that every frame is a decision, and every story has a structure.", tags: ["Photography", "Storytelling"] },
    { when: "Act I", title: "A Visual Voice", era: "Media expertise", status: "done", progress: 100, text: "Brand identities, social content and edits for real accounts and events, then winning HTU Media's Best Recap competition and leading media for HTUMUN ’26.", tags: ["Branding", "Video", "Award winner"] },
    { when: "Act II", title: "Learning to Build", era: "Software foundations", status: "done", progress: 100, text: "Java apps like CakeShop, data structures, a C records manager and a bakery SQL database. Logic, one program at a time.", tags: ["Java", "C", "SQL"] },
    { when: "Act II", title: "Websites that Work", era: "Design meets code", status: "done", progress: 100, text: "A full gym website built from scratch in PHP, with coaches, courses, timetables and loyalty points. Then the StyleUp salon system.", tags: ["PHP", "Web design", "Systems"] },
    { when: "Act II", title: "Into the Machine", era: "IT & networks at HTU", status: "now", progress: 65, text: "OS internals, CPU scheduling, memory management, IPC, and Cisco networks in Packet Tracer. Understanding the engine before driving it.", tags: ["OS", "Networking", "Cisco"] },
    { when: "Act III", title: "Machines that Sense", era: "Robots & intelligence", status: "now", progress: 45, text: "A Micromouse robot that solves mazes, and stress detection from wearable signals with machine learning. The first pieces of an assistant.", tags: ["Robotics", "Python", "ML"] },
    { when: "In production", title: "StockNest", era: "An inventory system that thinks ahead", status: "now", progress: 40, text: "Inventory and stock management with real-time levels, low-stock alerts, supplier tracking and reports, so small businesses never run out of what matters.", tags: ["Full-stack", "Database", "Dashboard"] },
    { when: "Coming soon", title: "Media × Tech Studio", era: "Where both worlds merge", status: "next", progress: 10, text: "A creative-tech studio offering brand, AI film, content and web under one roof, for businesses that want to look good and run well.", tags: ["Entrepreneurship", "Clients"] },
    { when: "The finale", title: "Project JARVIS", era: "My own AI assistant", status: "next", progress: 5, text: "The dream from the movies, built for real: a voice-driven personal AI that knows my schedule, runs my smart home, manages my projects and remembers context.", tags: ["AI", "Voice", "IoT", "Automation"] },
    { when: "Post-credits", title: "Still Writing the Script", era: "The road keeps going", status: "next", progress: 0, text: "Some scenes aren't written yet. That's the point.", tags: ["To be continued"] },
  ],

  work: [
    { title: "StockNest", type: "Inventory System · In production", text: "Smart inventory and stock management with alerts, supplier tracking and a dashboard designed for humans, not accountants.", art: "nest", wide: true, link: "#" },
    { title: "Gym Website", type: "PHP · Web", text: "Built from scratch to a client brief: coaches, courses, gym plans, a timetable and loyalty points.", art: "web", link: "https://github.com/userLeen00/Website-HTUmaterial-Art" },
    { title: "Micromouse", type: "Robotics", text: "A small autonomous robot that maps and solves a maze on its own.", art: "maze", link: "https://github.com/userLeen00/Micromouse-Robot" },
    { title: "Stress Detection", type: "Python · Machine learning", text: "Detecting stress from wearable sensor data (WESAD), a first step toward an assistant that understands people.", art: "wave", link: "https://github.com/userLeen00/WESAD-Stress-Detection-CRP" },
    { title: "Media Portfolio", type: "Photo · Video · Brand", text: "Selected shoots, edits and brand identities. Replace this link with your Behance, Instagram or Drive folder.", art: "lens", link: "#" },
    { title: "Project JARVIS", type: "AI Assistant · Concept", text: "Research and early prototypes toward a personal voice assistant with memory and home automation.", art: "hud", wide: true, link: "#" },
  ],

  /* 🎬 Your videos. Put .mp4 files in assets/videos/ and use
     src: "assets/videos/name.mp4", or paste a YouTube / Vimeo
     embed link as embed: "https://www.youtube.com/embed/ID".
     Leave src and embed empty to show a "coming soon" frame. */
  reels: [
    { title: "AI Film No. 1", note: "Higgsfield", src: "", embed: "" },
    { title: "Brand Reel", note: "Edit", src: "", embed: "" },
    { title: "AI Film No. 2", note: "Higgsfield", src: "", embed: "" },
  ],

  /* 🏆 Awards. Each one has its certificate, a photo stack and a story.
     - badge: short label on the certificate ("Winner", "Organizer"...)
     - story: one or more paragraphs, write as much as you like
     - crew:  people you worked with, e.g. ["Leen Ayasra", "Sara ..."] (hidden when empty)
     - crewTitle: heading above the names (default "Worked with")
     - cover + coverCaption: use a photo instead of a certificate when there is none
     - label: replaces "Award 01" above the frame, e.g. "Collaboration" (optional)
     - link: { text, url }, a button under the story (optional)
     - projects: [{ name, role }] list, with its heading in projectsTitle (optional)
     - thanks: { name, text }, a special thank-you line (optional)
     - photos: [{ src, caption }]; leave empty to show the certificate alone.
       For tall photos add focus: "50% 75%" to choose which part the stack shows
       Add note: "..." to write the story on the back of the photo
     - stamp: the orange date printed on the photos; add date: "18 SEP 2026"
       to a single photo when it was taken on a different day
     Put the files in assets/awards/<folder>/ */
  awards: [
    {
      title: "172 Hours of Volunteering",
      short: "172 hours",
      issuer: "Al Hussein Technical University · Office of the President & Student Affairs",
      role: "Volunteer",
      date: "Honoured on December 14, 2026",
      badge: "172 hours",
      certificate: "assets/awards/volunteering/certificate.jpg",
      story: [
        "On December 14, 2026, HTU honoured its student volunteers on stage, and I was one of them: 172 hours of volunteer work in a single academic year, 2025 / 2026.",
        "Most of my volunteering happens behind a camera: covering events, helping HTU staff and giving student projects a voice. This one means a lot to me.",
      ],
      projectsTitle: "Where I've volunteered",
      projects: [
        { name: "HTU International Week", role: "Head of Media, with the International Relations Office" },
        { name: "Engineering Design Expo", role: "Media officer" },
        { name: "Engineering Managing Society", role: "Head of Media" },
        { name: "HTUMUN ’26", role: "Deputy Head of Media" },
        { name: "SUMO Robot Contest", role: "Volunteer and event filming" },
        { name: "MicroMouse National Contest", role: "Recognised for helping organize it" },
      ],
      thanks: { name: "Eng. Muna Saadeh", text: "for helping me through this whole journey." },
      crew: [],
      stamp: "14 DEC 2026",
      photos: [
        { src: "assets/awards/volunteering/photo-1.jpg", caption: "172 hours, in my hands", focus: "50% 62%", note: "They called my name for 172 hours of volunteering in one year. I won't forget this day." },
        { src: "assets/awards/volunteering/photo-2.jpg", caption: "Proud day, side by side", focus: "50% 42%" },
        { src: "assets/awards/volunteering/photo-3.jpg", caption: "On stage at HTU", note: "HTU honoured its student volunteers, and this was my turn to walk up." },
        { src: "assets/awards/volunteering/photo-4.jpg", caption: "Seen from the crowd", focus: "50% 55%" },
        { src: "assets/awards/volunteering/photo-5.jpg", caption: "After the ceremony, all smiles" },
      ],
    },
    {
      title: "HTU International Week",
      short: "International Week",
      issuer: "Office of International Relations · Al Hussein Technical University",
      role: "Head of Media",
      date: "November 10 – 12, 2026",
      badge: "Head of Media",
      stamp: "10–12 NOV 2026",
      cover: "assets/awards/international-week/photo-1.jpg",
      coverCaption: "The International Week team",
      story: [
        "As Head of Media, I led full coverage of all three days of International Week, from feed posts to live stories of every activity.",
        "I worked side by side with my lovely media team and the logistics team, who kept the whole event moving.",
      ],
      crewTitle: "My media team",
      crew: ["Saba Obaidat", "Raghad Malas", "Leen Ayasra", "Rand"],
      photos: [
        { src: "assets/awards/international-week/photo-2.jpg", caption: "International Day food corner", note: "Three days, countless posts and stories. I was Head of Media, running from stand to stand with my team." },
        { src: "assets/awards/international-week/photo-3.jpg", caption: "With the team at the food stalls", focus: "50% 40%" },
        { src: "assets/awards/international-week/photo-4.jpg", caption: "Coffee break between shoots" },
      ],
    },
    {
      title: "HTU Media Best Recap Competition",
      short: "Best Recap",
      issuer: "HTU Media · Dean of Student Affairs",
      role: "1st place · Videography & editing",
      date: "2026",
      badge: "1st place",
      stamp: "12 NOV 2026",
      certificate: "assets/awards/media/certificate.jpg",
      story: [
        "First place! Our one-minute recap of International Week won the HTU Media club's Best Recap competition, announced on stage as the best International Week video.",
        "Leen Ayasra and I shot it together, and I did all of the video editing, late nights included.",
      ],
      crew: ["Leen Ayasra"],
      photos: [
        { src: "assets/awards/media/photo-1.jpg", caption: "Receiving the Certificate of Achievement" },
        { src: "assets/awards/media/photo-2.jpg", caption: "“And the winners are…”", note: "Best International Week video. Leen Ayasra and I filmed it, I edited it, and we won first place." },
        { src: "assets/awards/media/photo-3.jpg", caption: "Late-night edit of the winning recap", note: "Timeline full, city lights behind the screen. This edit won first place." },
      ],
    },
    {
      title: "DeathRoll · Combat Robot Team",
      short: "DeathRoll",
      issuer: "HTU Hackerspace",
      role: "Media coverage & editing",
      date: "2026",
      badge: "2nd place team",
      stamp: "18 NOV 2026",
      cover: "assets/awards/deathroll/photo-1.jpg",
      coverCaption: "The DeathRoll team with the RoboFight trophy",
      story: [
        "DeathRoll is the combat robot whose team took 2nd place at RoboFight 2026, Jordan's first robot combat championship.",
        "I joined the team as its fifth member, alongside four teammates and our supervisor. My part is media coverage and editing: filming the robot and telling its story.",
      ],
      crew: [],
      photos: [
        { src: "assets/awards/deathroll/photo-2.jpg", caption: "The runner-up trophy, next to DeathRoll", note: "Runner-up at RoboFight 2026. My job is to make sure everyone sees this robot fight." },
        { src: "assets/awards/deathroll/photo-3.jpg", caption: "Team photo with the trophy", focus: "50% 100%" },
        { src: "assets/awards/deathroll/photo-4.jpg", caption: "Planning with the team", focus: "50% 72%", date: "2026" },
      ],
    },
    {
      title: "MicroMouse 2026 National Contest",
      short: "MicroMouse",
      issuer: "IEEE RAS Student Chapter · Al Hussein Technical University",
      role: "Contestant",
      date: "October 5, 2026",
      badge: "Appreciation",
      certificate: "assets/awards/micromouse/certificate.jpg",
      stamp: "5 OCT 2026",
      story: [
        "Recognised for exceptional skill, leadership and creativity in organizing and running the 2026 MicroMouse Robot National Contest, where autonomous robots race to solve a maze.",
        "I was on the contest floor too, competing with a robot built around an ESP32.",
      ],
      crew: [],
      photos: [
        { src: "assets/awards/micromouse/photo-1.jpg", caption: "Certificate in hand", focus: "50% 50%" },
        { src: "assets/awards/micromouse/photo-2.jpg", caption: "Contest day" },
        { src: "assets/awards/micromouse/photo-3.jpg", caption: "Contestant badges, next to the maze", focus: "50% 95%" },
        { src: "assets/awards/micromouse/photo-4.jpg", caption: "The robot, powered on", focus: "50% 62%", date: "4 OCT 2026", note: "An ESP32, a motor driver and a lot of soldering, awake one day before the contest." },
        { src: "assets/awards/micromouse/photo-5.jpg", caption: "Soldered board: ESP32, motor driver and power", date: "OCT 2026" },
        { src: "assets/awards/micromouse/photo-6.jpg", caption: "ESP32, the robot’s brain", focus: "50% 35%", date: "1 OCT 2026" },
        { src: "assets/awards/micromouse/photo-7.jpg", caption: "Motor and encoder", focus: "50% 60%", date: "1 OCT 2026" },
        { src: "assets/awards/micromouse/photo-8.jpg", caption: "TMC2225 motor driver", focus: "50% 28%", date: "1 OCT 2026" },
        { src: "assets/awards/micromouse/photo-9.jpg", caption: "The driver’s heat sink", focus: "50% 68%", date: "1 OCT 2026" },
        { src: "assets/awards/micromouse/photo-10.jpg", caption: "Motion sensor", focus: "50% 75%", date: "OCT 2026" },
        { src: "assets/awards/micromouse/photo-11.jpg", caption: "ESP32 up close", focus: "50% 55%", date: "OCT 2026" },
      ],
    },
    {
      title: "HTUMUN ’26",
      short: "HTUMUN",
      issuer: "HTU Model United Nations",
      role: "Deputy Head of Media",
      date: "September 26 – 28, 2026",
      badge: "Organizer",
      certificate: "assets/awards/htumun/certificate.jpg",
      stamp: "26–28 SEP 2026",
      story: [
        "Organized HTUMUN ’26 as Deputy Head of Media, leading coverage across three days of committees, debate and ceremonies.",
      ],
      crew: [],
      photos: [
        { src: "assets/awards/htumun/photo-16.jpg", caption: "The official HTUMUN team photo" },
        { src: "assets/awards/htumun/photo-1.jpg", caption: "On the podium at HTUMUN ’26" },
        { src: "assets/awards/htumun/photo-2.jpg", caption: "Reviewing shots with the media team", date: "26 SEP 2026" },
        { src: "assets/awards/htumun/photo-3.jpg", caption: "Certificate selfie" },
        { src: "assets/awards/htumun/photo-4.jpg", caption: "Part of the HTUMUN crew" },
        { src: "assets/awards/htumun/photo-5.jpg", caption: "Writing on the knafeh in pistachio", focus: "50% 55%", note: "Some stories are written in pistachio." },
        { src: "assets/awards/htumun/photo-6.jpg", caption: "Outside the Security Council" },
        { src: "assets/awards/htumun/photo-7.jpg", caption: "Camera always on me", focus: "50% 75%", note: "Badge on, camera on my shoulder. Three days of HTUMUN as Deputy Head of Media." },
        { src: "assets/awards/htumun/photo-8.jpg", caption: "Conference smiles" },
        { src: "assets/awards/htumun/photo-9.jpg", caption: "With the media team", focus: "50% 75%" },
        { src: "assets/awards/htumun/photo-10.jpg", caption: "Conference mascot approved", focus: "50% 74%" },
        { src: "assets/awards/htumun/photo-11.jpg", caption: "Behind the podium" },
        { src: "assets/awards/htumun/photo-12.jpg", caption: "Caught on camera", focus: "50% 74%", note: "A photo of a photo. I really do love cameras." },
        { src: "assets/awards/htumun/photo-13.jpg", caption: "Speaking at the podium" },
        { src: "assets/awards/htumun/photo-14.jpg", caption: "Gavel moment" },
        { src: "assets/awards/htumun/photo-15.jpg", caption: "The stage before everyone arrived", focus: "50% 40%" },
      ],
    },
    {
      title: "SUMO Robot Contest 2026",
      short: "SUMO",
      issuer: "Al Hussein Technical University · Office of the President",
      role: "Volunteer",
      date: "September 17, 2026",
      badge: "Appreciation",
      certificate: "assets/awards/sumo/certificate.jpg",
      stamp: "SEP 2026",
      story: [
        "Volunteered at the SUMO Robot Contest 2026, where robots battle to push each other out of the ring, and captured the action on camera.",
      ],
      crew: [],
      photos: [
        { src: "assets/awards/sumo/photo-5.jpg", caption: "At the SUMO Contest 2026 backdrop", date: "18 SEP 2026" },
        { src: "assets/awards/sumo/photo-1.jpg", caption: "Filming the matches", date: "18 SEP 2026", note: "Robots pushing each other out of the ring, and me on the floor trying to get the shot." },
        { src: "assets/awards/sumo/photo-2.jpg", caption: "The volunteer crew" },
        { src: "assets/awards/sumo/photo-3.jpg", caption: "Team photo" },
        { src: "assets/awards/sumo/photo-9.jpg", caption: "Contest day, arenas full", date: "18 SEP 2026" },
        { src: "assets/awards/sumo/photo-8.jpg", caption: "On the edge of the arena", date: "18 SEP 2026" },
        { src: "assets/awards/sumo/photo-6.jpg", caption: "After the crowd went home", date: "18 SEP 2026" },
        { src: "assets/awards/sumo/photo-7.jpg", caption: "The same moment, on my camera", focus: "50% 70%", date: "18 SEP 2026", note: "The theatre was empty and the arenas were quiet. One last photo on my camera." },
        { src: "assets/awards/sumo/photo-4.jpg", caption: "Thank you to our amazing volunteers" },
      ],
    },
    {
      label: "Course",
      title: "Building Web & Mobile Apps with Vibe Coding Tools",
      short: "Kernel",
      issuer: "Kernel",
      role: "Course attendee",
      date: "November 2026",
      badge: "Course",
      stamp: "NOV 2026",
      cover: "assets/awards/kernel/photo-1.jpg",
      coverCaption: "At Kernel",
      story: [
        "I attended this course by Kernel, an AI company, on building web and mobile apps using vibe coding tools.",
      ],
      thanks: { name: "Eng. Abdullah Alghwairi", text: "founder and CEO of Kernel, who taught the course." },
      link: { text: "See the post on Instagram", url: "https://www.instagram.com/p/DfQJ2A3No6P/" },
      crew: [],
      photos: [],
    },
  ],

  /* 📸 Stills: any photos you want in the gallery. Award photos are added
     automatically; add your own here, e.g. { src: "assets/stills/shoot-1.jpg", caption: "..." } */
  stills: [],
  includeAwardPhotosInStills: true,

  credits: [
    ["Directed by", "Leen Shannak"],
    ["Written by", "Leen Shannak"],
    ["Starring", "Mini Leen"],
    ["Media & Design", "Leen Shannak"],
    ["Engineering", "Leen Shannak"],
    ["Filmed at", "HTU, Jordan"],
  ],

  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/userLeen00" },
    { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/your-profile" },
    { label: "Instagram", icon: "instagram", url: "https://instagram.com/your-handle" },
    { label: "Email me", icon: "mail", url: "mailto:you@example.com" },
  ],
};

/* Repos to leave off the GitHub section */
const HIDE_REPOS = ["userLeen00", "raghad-birthday"];

/* Fallback if GitHub can't be reached (fetched 2026-12-04) */
const REPO_FALLBACK = [
  { name: "WESAD-Stress-Detection-CRP", language: "Python", description: "" },
  { name: "Website-HTUmaterial-Art", language: "PHP", description: "Gym website developed from scratch under requested requirements: coaches, courses, gym plans, timetable and loyalty points." },
  { name: "Java-Data-Structures", language: "Java", description: "" },
  { name: "CakeShopJava", language: "Java", description: "A customer interface to choose cakes from a menu and check out with a receipt, built twice: OOP and event-driven." },
  { name: "Database-Bakery", language: "", description: "A SQL database to manage a bakery." },
  { name: "My-Hakeem-Prototype", language: "", description: "" },
  { name: "Networking-Packet-Tracer", language: "", description: "" },
  { name: "StyleUp-Salon-System", language: "", description: "" },
  { name: "Healthcare-Predictive-Flow", language: "", description: "" },
  { name: "People-Records-Manager-C", language: "", description: "" },
  { name: "Micromouse-Robot", language: "", description: "" },
].map((r) => ({ ...r, html_url: `https://github.com/userLeen00/${r.name}` }));

/* ========================================================= */

const ICONS = {
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.6l1.4-2h7l1.4 2h1.6A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="4"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  laurel: '<svg class="laurel" viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M42 72C22 64 12 46 14 22"/><path d="M78 72c20-8 30-26 28-50"/>' +
    [[16,30,-50],[18,42,-40],[22,53,-28],[29,62,-15],[38,68,-2]].map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.2" transform="rotate(${r} ${x} ${y})"/><ellipse cx="${120 - x}" cy="${y}" rx="7" ry="3.2" transform="rotate(${-r} ${120 - x} ${y})"/>`).join("") +
    '<path d="M60 20l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L60 38l-7 3.8 1.3-7.9-5.7-5.6 7.9-1.1z" fill="currentColor" fill-opacity=".2"/></svg>',
};

const P = { rose: "#f2a7c3", champ: "#e9c9a8", lilac: "#c9b6ff" };
const ART = {
  nest: `<div class="art" style="background:radial-gradient(circle at 75% 40%,rgba(242,167,195,.25),transparent 45%),linear-gradient(135deg,#1c0d13,#0e0709)">
    <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">
      ${[60,110,80,150,120,180,140].map((h, i) => `<rect x="${430 + i * 48}" y="${230 - h}" width="30" height="${h}" rx="4" fill="${P.rose}" fill-opacity="${0.18 + i * 0.09}"/>`).join("")}
      <polyline points="445,150 493,110 541,135 589,80 637,100 685,55 733,70" fill="none" stroke="${P.champ}" stroke-width="2"/>
      ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${40 + c * 52}" y="${50 + r * 52}" width="40" height="40" rx="8" fill="none" stroke="${P.rose}" stroke-opacity="${(r + c) % 3 ? 0.18 : 0.6}"/>`).join("")).join("")}
    </svg></div>`,
  lens: `<div class="art" style="background:radial-gradient(circle at 50% 55%,#2e1620 0%,#0e0709 65%)">
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">
      ${[90, 70, 52, 34].map((r, i) => `<circle cx="200" cy="118" r="${r}" fill="none" stroke="${P.rose}" stroke-opacity="${0.15 + i * 0.18}" stroke-width="${i === 3 ? 2 : 1}"/>`).join("")}
      ${Array.from({ length: 6 }, (_, i) => `<line x1="200" y1="118" x2="${200 + Math.cos(i * 1.047) * 34}" y2="${118 + Math.sin(i * 1.047) * 34}" stroke="${P.rose}" stroke-opacity=".5"/>`).join("")}
      <circle cx="230" cy="92" r="7" fill="#fbeef2" fill-opacity=".7"/>
    </svg></div>`,
  web: `<div class="art" style="background:linear-gradient(160deg,#1a0e14,#0e0709)">
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">
      <rect x="70" y="40" width="260" height="160" rx="10" fill="#1f1015" stroke="#ffffff" stroke-opacity=".12"/>
      <circle cx="88" cy="56" r="4" fill="${P.rose}"/><circle cx="102" cy="56" r="4" fill="#fff" fill-opacity=".2"/><circle cx="116" cy="56" r="4" fill="#fff" fill-opacity=".2"/>
      <rect x="90" y="82" width="120" height="14" rx="3" fill="#fbeef2" fill-opacity=".8"/>
      <rect x="90" y="104" width="90" height="8" rx="3" fill="#fff" fill-opacity=".2"/>
      <rect x="90" y="128" width="54" height="18" rx="9" fill="${P.rose}"/>
      <rect x="230" y="82" width="80" height="94" rx="8" fill="${P.lilac}" fill-opacity=".15" stroke="${P.lilac}" stroke-opacity=".4"/>
      <rect x="90" y="160" width="120" height="6" rx="3" fill="#fff" fill-opacity=".1"/>
    </svg></div>`,
  maze: `<div class="art" style="background:linear-gradient(160deg,#160b10,#0e0709)">
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%" fill="none" stroke-linecap="round">
      <path d="M110 30h180v165H110zM140 30v50h40M200 60v60h-60M230 30v40h30M260 100h30M230 100v60M140 140h60v30M170 195v-25M260 130v40h-30" stroke="${P.champ}" stroke-opacity=".55" stroke-width="3"/>
      <path d="M125 45 V95 H190 V135 H215 V180 H275" stroke="${P.rose}" stroke-width="2.5" stroke-dasharray="5 6"/>
      <rect x="266" y="172" width="18" height="16" rx="4" fill="${P.rose}"/>
    </svg></div>`,
  wave: `<div class="art" style="background:radial-gradient(circle at 50% 50%,rgba(201,182,255,.14),transparent 60%),#0e0709">
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%" fill="none">
      <path d="M0 120 L80 120 L95 90 L110 150 L125 60 L140 140 L155 120 L230 120 L245 100 L260 135 L275 120 L400 120" stroke="${P.rose}" stroke-width="2.5"/>
      <path d="M0 160 C60 140 100 180 160 160 S260 140 320 165 S380 150 400 155" stroke="${P.lilac}" stroke-opacity=".6" stroke-width="1.5"/>
      <path d="M0 80 C70 95 120 65 190 80 S300 95 400 75" stroke="${P.champ}" stroke-opacity=".4" stroke-width="1.5"/>
    </svg></div>`,
  hud: `<div class="art" style="background:radial-gradient(circle at 50% 50%,rgba(242,167,195,.18),transparent 50%),#0b0507">
    <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">
      ${[40, 70, 100, 135].map((r, i) => `<circle cx="400" cy="150" r="${r}" fill="none" stroke="${i % 2 ? P.lilac : P.rose}" stroke-opacity="${0.6 - i * 0.1}" stroke-dasharray="${["2 6", "80 20", "1 4", "140 40 10 40"][i]}"><animateTransform attributeName="transform" type="rotate" from="0 400 150" to="${i % 2 ? -360 : 360} 400 150" dur="${20 + i * 15}s" repeatCount="indefinite"/></circle>`).join("")}
      <circle cx="400" cy="150" r="16" fill="#ffe3ee" fill-opacity=".85"/>
      ${Array.from({ length: 28 }, (_, i) => { const h = 6 + Math.abs(Math.sin(i * 0.7)) * 40; return `<rect x="${80 + i * 8}" y="${150 - h / 2}" width="3" height="${h}" rx="1.5" fill="${P.rose}" fill-opacity=".5"/>`; }).join("")}
      ${Array.from({ length: 28 }, (_, i) => { const h = 6 + Math.abs(Math.cos(i * 0.6)) * 40; return `<rect x="${500 + i * 8}" y="${150 - h / 2}" width="3" height="${h}" rx="1.5" fill="${P.lilac}" fill-opacity=".5"/>`; }).join("")}
    </svg></div>`,
};

const LANG_COLORS = { Python: "#3572A5", JavaScript: "#f1e05a", Java: "#b07219", PHP: "#4F5D95", C: "#a8b9cc", "C++": "#f34b7d", HTML: "#e34c26", CSS: "#663399", TypeScript: "#3178c6" };
const STATUS_LABEL = { done: "Reached", now: "In production", next: "Coming soon" };
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (u) => (/^https?:/.test(u) ? 'target="_blank" rel="noopener"' : "");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
};

/* ---------- render ---------- */
document.querySelectorAll("[data-bind]").forEach((el) => { const v = PROFILE[el.dataset.bind]; if (v) el.textContent = v; });
document.title = `${PROFILE.fullName} — The Road Ahead`;
$("#year").textContent = new Date().getFullYear();

$("#craftGrid").innerHTML = PROFILE.craft.map((c, i) => `
  <article class="craft reveal" style="transition-delay:${i * 0.12}s">
    <span class="craft-num">0${i + 1}</span>
    <div class="craft-icon">${ICONS[c.icon] || ""}</div>
    <h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
    <ul class="chips">${c.chips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  </article>`).join("");

$("#milestones").innerHTML = PROFILE.road.map((m, i) => `
  <li class="milestone ${i % 2 ? "right" : "left"} ${m.status}">
    <span class="node"></span>
    <article class="card">
      <div class="card-top"><span class="when">${esc(m.when)}</span><span class="status ${m.status}">${STATUS_LABEL[m.status]}</span></div>
      <h3>${esc(m.title)}</h3><div class="era">${esc(m.era)}</div><p>${esc(m.text)}</p>
      <div class="bar-label"><span>Progress</span><span>${m.progress}%</span></div>
      <div class="bar"><span data-w="${m.progress}"></span></div>
      <ul class="chips">${m.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </article>
  </li>`).join("");

$("#workGrid").innerHTML = PROFILE.work.map((w) => `
  <a class="work reveal ${w.wide ? "wide" : ""}" href="${esc(w.link)}" ${ext(w.link)}>
    <div class="work-visual">${ART[w.art] || ""}<span class="label">${esc(w.title)}</span></div>
    <div class="work-body">
      <span class="mono" style="color:var(--muted)">${esc(w.type)}</span>
      <h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>
      <span class="work-link">${/github\.com/.test(w.link) ? "View the code" : "View project"} <span>→</span></span>
    </div>
  </a>`).join("");

$("#reelGrid").innerHTML = PROFILE.reels.map((r) => {
  const media = r.embed
    ? `<div class="reel"><iframe src="${esc(r.embed)}" title="${esc(r.title)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
    : r.src
      ? `<div class="reel"><video src="${esc(r.src)}" controls preload="metadata" playsinline ${r.poster ? `poster="${esc(r.poster)}"` : ""}></video></div>`
      : `<div class="reel empty"><span class="play">${ICONS.play}</span><span class="soon">Premiering soon</span></div>`;
  return `<figure>${media}<figcaption class="reel-cap"><span>${esc(r.title)}</span><span class="mono">${esc(r.note)}</span></figcaption></figure>`;
}).join("");

/* ---------- photos: every photo knows its date, caption and event ---------- */
PROFILE.awards.forEach((a, i) => {
  a.pics = [...(a.cover ? [{ src: a.cover, caption: a.coverCaption }] : []), ...(a.photos || [])]
    .map((p) => Object.assign(p, { date: p.date || a.stamp || "", event: a.title, award: i, note: p.note || (a.story || [])[0] || "" }));
});
const ALL_PICS = PROFILE.awards.flatMap((a) => a.pics);
const stamp = (d) => (d ? `<span class="stamp" aria-hidden="true">${esc(d)}</span>` : "");

/* ---------- awards ---------- */
$("#awardsList").innerHTML = PROFILE.awards.map((a, i) => {
  const hasPhotos = a.photos && a.photos.length;
  const deck = hasPhotos ? `
    <div class="deck-wrap reveal">
      <div class="deck" tabindex="0" role="group" aria-roledescription="photo stack" aria-label="${esc(a.title)} photos, use arrow keys to flip">
        ${a.photos.map((p, j) => `<figure class="deck-card" data-j="${j}"><img src="${esc(p.src)}" alt="${esc(p.caption || a.title)}" loading="lazy" draggable="false"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""}>${stamp(p.date)}<figcaption>${esc(p.caption || "")}</figcaption></figure>`).join("")}
      </div>
      <div class="deck-ui">
        <button type="button" class="deck-prev" aria-label="Previous photo">‹</button>
        <span class="deck-count">1 / ${a.photos.length}</span>
        <button type="button" class="deck-next" aria-label="Next photo">›</button>
      </div>
      <span class="deck-hint mono">swipe or drag the photo</span>
    </div>` : "";
  return `
  <article class="award-scene ${hasPhotos ? "" : "solo"} ${i % 2 ? "flip" : ""}" id="award-${i}" data-award="${i}">
    <div class="award-main reveal">
      <div class="award-num">${a.label ? esc(a.label) : `Award ${String(i + 1).padStart(2, "0")}`}</div>
      <div class="cert-frame">
        <button type="button" class="cert" aria-label="View the ${esc(a.title)} ${a.certificate ? "certificate" : "photo"} full size">
          ${a.badge ? `<span class="cert-badge ${i % 2 ? "rose" : ""}">★ ${esc(a.badge)}</span>` : ""}
          <img src="${esc(a.certificate || a.cover)}" alt="${a.certificate ? `${esc(a.title)} certificate awarded to ${esc(PROFILE.fullName)}` : esc(a.coverCaption || a.title)}" loading="lazy">
        </button>
      </div>
      <div class="award-info">
        <div class="award-meta"><span class="role">${esc(a.role)}</span><span>${esc(a.date)}</span></div>
        <h3>${esc(a.title)}</h3>
        <div class="issuer">${esc(a.issuer)}</div>
        ${(a.story || []).map((s) => `<p class="story">${esc(s)}</p>`).join("")}
        ${a.link ? `<a class="award-link" href="${esc(a.link.url)}" ${ext(a.link.url)}>${esc(a.link.text)} <span>→</span></a>` : ""}
        ${a.projects && a.projects.length ? `<div class="projects"><span class="mono">${esc(a.projectsTitle || "Projects")}</span><ul>${a.projects.map((p) => `<li><strong>${esc(p.name)}</strong><span>${esc(p.role || "")}</span></li>`).join("")}</ul></div>` : ""}
        ${a.thanks ? `<p class="thanks"><span class="mono">Special thanks</span><strong>${esc(a.thanks.name)}</strong> ${esc(a.thanks.text || "")}</p>` : ""}
        ${a.crew && a.crew.length ? `<div class="crew"><span class="mono">${esc(a.crewTitle || "Worked with")}</span><ul class="chips">${a.crew.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
      </div>
    </div>
    ${deck}
  </article>`;
}).join("");

/* ---------- stills ---------- */
const STILLS = [
  ...PROFILE.stills,
  ...(PROFILE.includeAwardPhotosInStills ? ALL_PICS.map((p) => ({ src: p.src, date: p.date, caption: p.caption ? `${p.caption} · ${p.event}` : p.event })) : []),
];
$("#stillsGrid").innerHTML = STILLS.map((s, i) => `
  <button type="button" class="still reveal" data-i="${i}" aria-label="Open photo: ${esc(s.caption || "")}">
    <img src="${esc(s.src)}" alt="${esc(s.caption || "")}" loading="lazy">${stamp(s.date)}<figcaption>${esc(s.caption || "")}</figcaption>
  </button>`).join("");
if (!STILLS.length) $("#stills").remove();

$("#roll").innerHTML = `<dl>${PROFILE.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
$("#socials").innerHTML = PROFILE.socials.map((s) => `<a class="social" href="${esc(s.url)}" ${ext(s.url)}>${ICONS[s.icon] || ""}${esc(s.label)}</a>`).join("");

/* ---------- GitHub (live, with fallback) ---------- */
const prettyName = (n) => n.replace(/[-_]+/g, " ");
function renderRepos(repos, live) {
  const list = repos.filter((r) => !HIDE_REPOS.includes(r.name) && !r.fork);
  $("#repoGrid").innerHTML = list.map((r) => `
    <a class="repo reveal in" href="${esc(r.html_url)}" target="_blank" rel="noopener">
      <h3>${esc(prettyName(r.name))}</h3>
      <p>${esc(r.description || "Open the repository to see the code and notes.")}</p>
      <div class="repo-meta">
        ${r.language ? `<span><span class="lang-dot" style="background:${LANG_COLORS[r.language] || "#c9b6ff"}"></span>${esc(r.language)}</span>` : ""}
        ${r.pushed_at ? `<span>Updated ${new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>` : ""}
      </div>
    </a>`).join("");
  $("#ghSummary").textContent = `${list.length} public repositories${live ? ", loaded live from GitHub" : ""}.`;
  $("#ghLink").href = `https://github.com/${PROFILE.github}`;
}
renderRepos(REPO_FALLBACK, false);
fetch(`https://api.github.com/users/${PROFILE.github}/repos?per_page=100&sort=pushed`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((repos) => { if (Array.isArray(repos) && repos.length) { renderRepos(repos, true); buildRoad(); } })
  .catch(() => {});

/* ---------- lightbox ---------- */
const lb = { el: $("#lightbox"), img: $("#lbImg"), cap: $("#lbCap"), list: [], i: 0, last: null };
function lbShow() { const it = lb.list[lb.i]; lb.img.src = it.src; lb.img.alt = it.caption || ""; lb.cap.textContent = [it.caption, it.date].filter(Boolean).join(" · "); const many = lb.list.length > 1; $("#lbPrev").hidden = !many; $("#lbNext").hidden = !many; }
function openLightbox(list, i) { lb.list = list; lb.i = i; lb.last = document.activeElement; lbShow(); lb.el.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); }
function closeLightbox() { lb.el.hidden = true; document.body.style.overflow = ""; lb.last && lb.last.focus && lb.last.focus(); }
const lbStep = (d) => { lb.i = (lb.i + d + lb.list.length) % lb.list.length; lbShow(); };
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => lbStep(-1));
$("#lbNext").addEventListener("click", () => lbStep(1));
lb.el.addEventListener("click", (e) => { if (e.target === lb.el) closeLightbox(); });
addEventListener("keydown", (e) => {
  if (lb.el.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") lbStep(1);
  if (e.key === "ArrowLeft") lbStep(-1);
});

/* certificates: gentle 3D tilt + sheen, tap to view full size */
const CERT_LIST = PROFILE.awards.map((a) => ({ src: a.certificate || a.cover, date: a.certificate ? "" : a.stamp, caption: a.certificate ? `${a.title} · ${a.role}` : a.coverCaption || a.title }));
document.querySelectorAll(".award-scene").forEach((scene) => {
  const i = +scene.dataset.award, cert = $(".cert", scene);
  cert.addEventListener("click", () => openLightbox(CERT_LIST, i));
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  cert.addEventListener("pointermove", (e) => {
    const r = cert.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    cert.style.setProperty("--rx", `${(0.5 - y) * 7}deg`); cert.style.setProperty("--ry", `${(x - 0.5) * 9}deg`); cert.style.setProperty("--sheen", `${120 - x * 140}%`);
  });
  cert.addEventListener("pointerleave", () => { cert.style.setProperty("--rx", "0deg"); cert.style.setProperty("--ry", "0deg"); cert.style.setProperty("--sheen", "120%"); });
});

/* photo stacks: the front photo flies to the back when you swipe it */
const TILT = [-2, 5, -6, 4, -4, 6, -3];
document.querySelectorAll(".award-scene").forEach((scene) => {
  const deck = $(".deck", scene);
  if (!deck) return;
  const award = PROFILE.awards[+scene.dataset.award];
  const cards = [...deck.querySelectorAll(".deck-card")], n = cards.length, count = $(".deck-count", scene);
  let order = cards.map((_, j) => j), busy = false;

  const layout = () => {
    order.forEach((j, k) => {
      const c = cards[j], depth = Math.min(k, 3);
      c.style.zIndex = n - k;
      c.style.opacity = k > 3 ? 0 : 1;
      c.style.transform = k === 0 ? "translate(0,0) rotate(-1.5deg)" : `translate(${depth * 16}px, ${depth * -12}px) rotate(${TILT[j % TILT.length]}deg) scale(${1 - depth * 0.045})`;
      c.setAttribute("aria-hidden", k === 0 ? "false" : "true");
    });
    count.textContent = `${order[0] + 1} / ${n}`;
  };
  const next = (dir = 1) => {
    if (busy || n < 2) return;
    busy = true;
    const front = cards[order[0]];
    front.classList.remove("dragging");
    front.style.transform = `translate(${dir * 115}%, -6%) rotate(${dir * 18}deg)`;
    setTimeout(() => { order.push(order.shift()); layout(); busy = false; }, reduceMotion ? 0 : 260);
  };
  const prev = () => { if (busy || n < 2) return; order.unshift(order.pop()); layout(); };

  $(".deck-next", scene).addEventListener("click", () => next(1));
  $(".deck-prev", scene).addEventListener("click", prev);
  deck.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(award.photos, order[0]); }
  });

  let drag = null;
  deck.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(".deck-card");
    if (!card || +card.dataset.j !== order[0] || busy) return;
    drag = { card, x: e.clientX, y: e.clientY, dx: 0, dy: 0, id: e.pointerId };
    card.setPointerCapture(e.pointerId);
    card.classList.add("dragging");
  });
  deck.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
    drag.card.style.transform = `translate(${drag.dx}px, ${drag.dy * 0.35}px) rotate(${-1.5 + drag.dx / 14}deg)`;
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { card, dx, dy } = drag; drag = null;
    card.classList.remove("dragging");
    if (Math.abs(dx) > 70) next(Math.sign(dx));
    else { layout(); if (Math.abs(dx) < 6 && Math.abs(dy) < 6) openLightbox(award.photos, order[0]); }
  };
  deck.addEventListener("pointerup", end);
  deck.addEventListener("pointercancel", end);
  layout();
});

/* stills open in the viewer */
document.querySelectorAll(".still").forEach((s) => s.addEventListener("click", () => openLightbox(STILLS, +s.dataset.i)));

/* ---------- my camera: press the shutter, a photo prints; tap it to flip ---------- */
(() => {
  const me = PROFILE.camera.portrait;
  $("#heroPhoto").innerHTML = `<img src="${esc(me.src)}" alt="${esc(PROFILE.fullName)}" style="object-position:${esc(me.focus || "50% 50%")}">${stamp(me.date)}<figcaption>${esc(me.caption)}</figcaption>`;

  const roll = PROFILE.camera.roll.map((src) => ALL_PICS.find((p) => p.src === src)).filter(Boolean);
  const cam = $("#cam"), slot = $("#printSlot"), print = $("#print"), lens = $("#lensPhoto"), counter = $("#camCount");
  if (!roll.length) { $("#camera").remove(); return; }
  let i = -1, busy = false, audio = null;

  const click = () => { // a tiny mechanical shutter sound, made in the browser
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.09].forEach((t, k) => {
        const len = 0.035, buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate), d = buf.getChannelData(0);
        for (let n = 0; n < d.length; n++) d[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / d.length, 4);
        const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
        src.buffer = buf; f.type = "bandpass"; f.frequency.value = k ? 1900 : 3100; g.gain.value = 0.35;
        src.connect(f).connect(g).connect(audio.destination); src.start(audio.currentTime + t);
      });
    } catch {}
  };
  const flip = (on) => {
    print.classList.toggle("flipped", on);
    print.setAttribute("aria-pressed", String(print.classList.contains("flipped")));
    $("#printLink").hidden = false;
  };
  const shoot = (byHand) => {
    if (busy) return;
    busy = true;
    i = (i + 1) % roll.length;
    const p = roll[i], upNext = roll[(i + 1) % roll.length];
    if (byHand) {
      click(); cam.classList.add("pressed"); setTimeout(() => cam.classList.remove("pressed"), 180);
      if (!reduceMotion) { const f = document.createElement("div"); f.className = "screen-flash"; document.body.appendChild(f); setTimeout(() => f.remove(), 600); }
    }
    flip(false);
    print.setAttribute("aria-label", `${p.caption}, ${p.date}. Flip the photo to read its story`);
    print.innerHTML = `<span class="print-face front"><img src="${esc(p.src)}" alt="" draggable="false" style="object-position:${esc(p.focus || "50% 50%")}">${stamp(p.date)}<span class="print-cap">${esc(p.caption)}</span></span>
      <span class="print-face back"><span class="back-date">${esc(p.date)}</span><span class="back-event">${esc(p.event)}</span><span class="back-note">${esc(p.note)}</span></span>`;
    $("#printLink").href = `#award-${p.award}`;
    counter.textContent = String(roll.length - i).padStart(2, "0");
    slot.classList.remove("out", "printing"); void slot.offsetWidth; slot.classList.add("printing");
    setTimeout(() => { slot.classList.add("out"); lens.src = upNext.src; lens.style.objectPosition = upNext.focus || "50% 50%"; busy = false; }, reduceMotion ? 0 : 1500);
  };
  cam.addEventListener("click", () => shoot(true));

  // tap or swipe the photo to flip it
  let x0 = null;
  print.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  print.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 30) { flip(); print.dataset.swiped = "1"; } x0 = null; });
  print.addEventListener("click", () => { if (print.dataset.swiped) { delete print.dataset.swiped; return; } flip(); });

  lens.src = roll[0].src;
  const first = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { first.disconnect(); if (i < 0) shoot(false); } }, { threshold: 0.35 });
  first.observe(cam);
})();

/* ---------- the photo album: one spread per event ---------- */
(() => {
  const pages = PROFILE.awards.filter((a) => a.pics.length), book = $("#book"), tabs = $("#albumTabs");
  if (!pages.length) { $("#album").remove(); return; }
  const SHORT = (a) => a.short || a.title;
  let at = 0, turning = false;
  const snap = (p, k) => `<button type="button" class="snap s${k}" data-k="${k}" aria-label="Open photo: ${esc(p.caption)}, ${esc(p.date)}"><img src="${esc(p.src)}" alt="" loading="lazy" style="object-position:${esc(p.focus || "50% 50%")}">${stamp(p.date)}<span>${esc(p.caption)}</span></button>`;
  const draw = () => {
    const a = pages[at], pics = a.pics.slice(0, 4), right = pics.slice(1);
    $("#pageL").innerHTML = `<span class="page-date">${esc(a.stamp || a.date)}</span><h3>${esc(a.title)}</h3><p>${esc((a.story || [])[0] || "")}</p>${right.length ? snap(pics[0], 0) : ""}<a href="#award-${PROFILE.awards.indexOf(a)}">the whole story →</a>`;
    $("#pageR").className = `page page-r n${right.length || 1}`;
    $("#pageR").innerHTML = (right.length ? right.map((p, k) => snap(p, k + 1)) : [snap(pics[0], 0)]).join("") + (a.pics.length > 4 ? `<span class="more">+ ${a.pics.length - 4} more</span>` : "");
    $("#albumCount").textContent = `${at + 1} / ${pages.length}`;
    tabs.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", k === at ? "true" : "false"));
  };
  const go = (to) => {
    to = (to + pages.length) % pages.length;
    if (turning || to === at) return;
    if (reduceMotion) { at = to; draw(); return; }
    const fwd = to > at; turning = true;
    book.classList.add(fwd ? "out-r" : "out-l");
    setTimeout(() => {
      at = to; draw();
      book.classList.remove("out-r", "out-l"); book.classList.add(fwd ? "in-l" : "in-r");
      setTimeout(() => { book.classList.remove("in-l", "in-r"); turning = false; }, 380);
    }, 300);
  };
  tabs.innerHTML = pages.map((a, k) => `<button type="button" data-k="${k}">${esc(SHORT(a))}</button>`).join("");
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.k); });
  $("#albumPrev").addEventListener("click", () => go(at - 1));
  $("#albumNext").addEventListener("click", () => go(at + 1));
  book.addEventListener("click", (e) => { const b = e.target.closest(".snap"); if (b) openLightbox(pages[at].pics, +b.dataset.k); });
  let x0 = null;
  book.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  book.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) go(at + (dx < 0 ? 1 : -1)); });
  draw();
})();

/* ---------- HUD ticks ---------- */
(() => {
  let t = "";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, r2 = i % 6 ? 196 : 206;
    t += `<line x1="${200 + Math.cos(a) * 190}" y1="${200 + Math.sin(a) * 190}" x2="${200 + Math.cos(a) * r2}" y2="${200 + Math.sin(a) * r2}"/>`;
  }
  $(".hud .ticks").innerHTML = t;
})();

/* ---------- starfield ---------- */
(() => {
  const c = $("#stars"), ctx = c.getContext("2d");
  let stars = [], w, h;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.offsetWidth; h = c.offsetHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.floor((w * h) / 6000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + 0.2, a: Math.random() * 6, s: Math.random() * 0.015 + 0.003, v: Math.random() * 0.15 + 0.02 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.a += s.s; s.y -= s.v; if (s.y < 0) s.y = h;
      ctx.globalAlpha = 0.25 + Math.abs(Math.sin(s.a)) * 0.6;
      ctx.fillStyle = s.r > 1.1 ? "#f2a7c3" : "#fbeef2";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  };
  resize(); draw();
  addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
})();

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll(".bar span").forEach((b) => (b.style.width = b.dataset.w + "%"));
  io.unobserve(e.target);
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal, .milestone").forEach((el) => io.observe(el));

/* ---------- the road path ---------- */
const wrap = $("#road-wrap"), svg = $("#roadSvg"), path = $("#roadPath"), ghost = $("#roadGhost");
let pathLen = 0;
function buildRoad() {
  const box = wrap.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  $("#roadGrad").setAttribute("y2", box.height); // userSpaceOnUse so a straight (mobile) line still gets a stroke
  const pts = [...wrap.querySelectorAll(".node")].map((n) => { const r = n.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }; });
  if (!pts.length) return;
  const mobile = innerWidth <= 780;
  const cx = mobile ? pts[0].x : box.width / 2;
  const swingMax = mobile ? 0 : Math.min(100, innerWidth * 0.07) * 1.15; // stays inside the gutter between cards
  let d = `M ${cx} 0`, prev = { x: cx, y: 0 };
  pts.forEach((p, i) => {
    const swing = (i % 2 ? -1 : 1) * swingMax, dy = p.y - prev.y;
    d += ` C ${prev.x + swing} ${prev.y + dy * 0.35}, ${p.x + swing} ${p.y - dy * 0.45}, ${p.x} ${p.y}`;
    prev = p;
  });
  d += ` C ${prev.x} ${prev.y + 80}, ${cx} ${box.height - 60}, ${cx} ${box.height}`;
  path.setAttribute("d", d); ghost.setAttribute("d", d);
  pathLen = path.getTotalLength();
  path.style.strokeDasharray = pathLen;
  drawRoad();
}
function drawRoad() {
  if (!pathLen) return;
  const r = wrap.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
  path.style.strokeDashoffset = reduceMotion ? 0 : pathLen * (1 - p);
}

/* ---------- Mini Leen, the narrator ---------- */
const narrator = $("#narrator"), bubble = $("#bubble"), textEl = $("#bubbleText"), character = $("#character");
let scene = "hero", lineIdx = {}, typing = null, bubbleOpen = true;
const POSES = { hero: "pose-wave", camera: "pose-photo", credits: "pose-wave", craft: "pose-photo", screening: "pose-photo", awards: "pose-wave", stills: "pose-photo" };

function setPose(name) { character.classList.remove("pose-wave", "pose-photo"); if (name) character.classList.add(name); }
let tuck = null;
function say(line) {
  clearInterval(typing); clearTimeout(tuck);
  bubble.classList.remove("closed"); bubbleOpen = true;
  character.classList.add("talking");
  // tuck the bubble away after a while so it never sits on top of content; she comes back on the next scene or tap
  const done = () => { character.classList.remove("talking"); tuck = setTimeout(() => bubble.classList.add("closed"), 6000 + line.length * 40); };
  if (reduceMotion) { textEl.textContent = line; done(); return; }
  let i = 0;
  textEl.innerHTML = '<span class="caret"></span>';
  typing = setInterval(() => {
    i += 1;
    textEl.innerHTML = esc(line.slice(0, i)) + '<span class="caret"></span>';
    if (i >= line.length) { clearInterval(typing); textEl.textContent = line; done(); }
  }, 24);
}
function speakScene(name, advance) {
  const lines = PROFILE.narrator[name];
  if (!lines || !lines.length) return;
  if (advance) lineIdx[name] = ((lineIdx[name] ?? 0) + 1) % lines.length;
  else if (lineIdx[name] !== undefined) return; // already introduced this scene
  else lineIdx[name] = 0;
  setPose(POSES[name] || "");
  say(lines[lineIdx[name]]);
}
// a scene is "current" when it crosses the middle of the screen (works for very tall sections too)
const sceneIO = new IntersectionObserver((entries) => {
  const vis = entries.find((e) => e.isIntersecting);
  if (!vis) return;
  scene = vis.target.dataset.scene;
  if (bubbleOpen) speakScene(scene, false);
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

character.addEventListener("click", () => {
  if (character.classList.contains("pose-photo")) {
    character.classList.remove("flashing"); void character.offsetWidth; character.classList.add("flashing");
    if (!reduceMotion) { const f = document.createElement("div"); f.className = "screen-flash"; document.body.appendChild(f); setTimeout(() => f.remove(), 600); }
  }
  speakScene(scene, true);
});
$("#bubbleClose").addEventListener("click", (e) => { e.stopPropagation(); clearInterval(typing); clearTimeout(tuck); character.classList.remove("talking"); bubble.classList.add("closed"); bubbleOpen = false; });

function startNarrator() {
  narrator.classList.remove("hidden-start");
  document.querySelectorAll("[data-scene]").forEach((el) => sceneIO.observe(el));
}

/* ---------- opening titles ---------- */
(() => {
  const intro = $("#intro");
  narrator.classList.add("hidden-start");
  const finish = () => {
    if (intro.classList.contains("done")) return;
    intro.classList.add("done"); document.body.classList.remove("intro-on");
    store.set("introSeen", "1");
    setTimeout(startNarrator, 700);
  };
  if (reduceMotion || store.get("introSeen")) { intro.classList.add("done"); startNarrator(); return; }
  document.body.classList.add("intro-on");
  $("#introSkip").addEventListener("click", finish);
  const num = $("#leaderNum");
  [3, 2, 1].forEach((n, i) => setTimeout(() => { num.textContent = n; }, i * 650));
  setTimeout(() => intro.classList.add("titles"), 3 * 650);
  setTimeout(finish, 3 * 650 + 2600);
})();

/* ---------- scroll & pointer ---------- */
const nav = $(".nav"), bar = $("#progressBar"), glow = $(".cursor-glow");
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (scrollY / max) * 100 + "%";
    nav.classList.toggle("scrolled", scrollY > 30);
    drawRoad();
    ticking = false;
  });
}, { passive: true });
addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  const card = e.target.closest(".card");
  if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", e.clientX - r.left + "px"); card.style.setProperty("--my", e.clientY - r.top + "px"); }
});
addEventListener("load", buildRoad);
addEventListener("resize", () => { clearTimeout(buildRoad.t); buildRoad.t = setTimeout(buildRoad, 150); });
document.fonts && document.fonts.ready.then(buildRoad);
buildRoad();
