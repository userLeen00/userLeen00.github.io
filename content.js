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
    "I'm usually the one holding the camera. I film and edit, I study computer science at HTU, and at home I'm building my own JARVIS. This page is my real road: the events, the robots, the late nights, and the people who were there with me.",

  /* Mini Leen's lines, per scene. She speaks the first line when you
     arrive at a scene; tapping her plays the next one. */
  narrator: {
    hero: ["Hi! I'm Mini Leen. Scroll down and I'll show you everything I've been up to.", "Psst, the rings are new."],
    camera: ["This is my favourite part. The photos change by themselves, or press the shutter! 📸", "Tap the photo to flip it. The story is on the back.", "The album is down there too. One page for every event, certificates included."],
    craft: ["People ask: media or tech? I never could pick just one.", "Media taught me how people feel. Computer science taught me how things actually work."],
    road: ["This is the real road. Pink is media, lilac is tech.", "Press Media or IT & software to see only one of them.", "Every stop here really happened. I have the photos to prove it."],
    mun: ["HTUMUN! I joined as a media member, and came back as Deputy Head of Media. Press it, there's a whole page inside.", "Three days, and new posts every single day."],
    work: ["Press it! All my projects have their own page now.", "JARVIS is the pink one. Obviously.", "Open Rent Nest. It is the biggest thing I have built. 💗"],
    screening: ["Welcome to the screening room! The first one won me 75 JD.", "Grab popcorn. 🍿"],
    awards: ["Every certificate is in there, and the moments behind it.", "Best Recap was a late-night edit. Worth it. 🏆", "172 volunteering hours in one year. 💗", "I film a robot called DeathRoll. Yes, it fights. 🤖"],
    stills: ["Two rows of memories. Drag them sideways!", "I'm usually behind the camera, so the ones with me in them are rare."],
    source: ["This is my real GitHub, loaded live."],
    quote: ["That's really how I do it."],
    credits: ["Roll credits! Want to be in the sequel? Say hi below.", "Thanks for watching. 💗"],
  },

  /* 📷 The camera near the top. Each press of the shutter prints the next photo
     in "roll" (use any photo that is already in an award below). "portrait" is
     the photo of you on the opening screen. */
  camera: {
    portrait: { src: "assets/awards/htumun-25/photo-1.jpg", date: "HTUMUN ’25", caption: "me, where it all started", focus: "46% 40%" },
    every: 2, // seconds between photos
    roll: [
      "assets/awards/htumun/photo-2.jpg",
      "assets/awards/volunteering/photo-1.jpg",
      "assets/awards/htumun-25/photo-3.jpg",
      "assets/awards/ccna/photo-1.jpg",
      "assets/awards/htumun/photo-18.jpg",
      "assets/awards/stem-expo/photo-1.jpg",
      "assets/awards/media/photo-2.jpg",
      "assets/awards/htumun-25/photo-2.jpg",
      "assets/awards/international-week/photo-2.jpg",
      "assets/awards/htumun/photo-19.jpg",
      "assets/awards/sumo/photo-2.jpg",
      "assets/awards/htumun/photo-6.jpg",
      "assets/awards/htumun-25/photo-4.jpg",
      "assets/awards/deathroll/photo-3.jpg",
      "assets/awards/htumun/photo-20.jpg",
      "assets/awards/stem-expo/photo-2.jpg",
      "assets/awards/htumun/photo-3.jpg",
      "assets/awards/ccna/photo-2.jpg",
      "assets/awards/htumun/photo-21.jpg",
      "assets/awards/sumo/photo-1.jpg",
      "assets/awards/htumun/photo-23.jpg",
      "assets/awards/volunteering/photo-2.jpg",
      "assets/awards/htumun/photo-16.jpg",
    ],
  },

  worlds: [
    {
      kind: "media", icon: "camera", title: "Media", line: "How people feel.",
      text: "I photograph, film, edit and run media teams. Most of my weeks at HTU end the same way: a full memory card, a timeline open, and one more export before I sleep.",
      facts: [["1st place", "STEM Expo video competition"], ["1st place", "HTU Media Best Recap"], ["Head of Media", "HTU International Week"], ["Deputy Head of Media", "HTUMUN ’26"]],
      chips: ["Photography", "Filming", "Video editing", "Social media", "Leading a media team"],
      clip: { src: "assets/videos/loop-stem.mp4", poster: "assets/videos/stem-expo-winner.jpg", caption: "From my winning STEM Expo video" },
      tiles: [
        { src: "assets/awards/htumun/photo-17.jpg", caption: "Filming from the old train", focus: "50% 45%" },
        { src: "assets/awards/media/photo-3.jpg", caption: "The edit that won Best Recap" },
        { src: "assets/awards/htumun-25/photo-2.jpg", caption: "My first media team, HTUMUN ’25", focus: "60% 30%" },
        { src: "assets/awards/sumo/photo-1.jpg", caption: "On the floor at SUMO, for the shot" },
      ],
      link: { text: "Watch the videos", url: "#screening" },
    },
    {
      kind: "tech", icon: "chip", icon2: "globe", title: "IT, Web & Software", line: "How things work.",
      text: "It is one major, computer science, so here it is as one world. Networks, operating systems, databases, websites, robots, and an assistant that answers when I say “Hey Jarvis”.",
      facts: [["3 of 3", "Cisco CCNA courses completed"], ["JARVIS", "my own desktop assistant"], ["StockNest & Rent Nest", "two full web systems"], ["363 tests", "checking Rent Nest for me"]],
      chips: ["PHP & MySQL", "JavaScript", "Java", "Python", "Networking", "Operating systems", "Arduino & ESP32"],
      hero: { src: "assets/projects/stocknest-1.jpg", caption: "StockNest, my warehouse system" },
      tiles: [
        { src: "assets/projects/jarvis-3.jpg", caption: "JARVIS answering me", focus: "50% 30%" },
        { src: "assets/awards/stem-robot/photo-1.jpg", caption: "The robot we built in our STEM course" },
        { src: "assets/projects/rentnest-1.jpg", caption: "Rent Nest, the biggest system I built", focus: "100% 60%" },
        { src: "assets/awards/ccna/photo-1.jpg", caption: "With Israa Saadeh, my CCNA instructor", focus: "50% 35%" },
      ],
      link: { text: "See the projects", url: "projects.html" },
    },
  ],

  /* The road has three parts. "sign" is the short text on Mini Leen's signs; each stop below says which year it belongs to. */
  years: [
    { name: "First year", when: "2024 – 2025", sign: "small projects, big feelings", text: "Simple projects, and they still felt so hard. And the code wasn't even the hardest part. Finding my people was." },
    { name: "Second year", when: "2025 – 2026", sign: "my actual work starts here", text: "This is where my actual work starts. I joined a media team, won my first competition, and built things that really moved." },
    { name: "Third year", when: "2026 – now", sign: "what I'm doing now", text: "Now I lead media teams, and I build things that people will really use." },
  ],

  /* kind: "media" (pink) or "tech" (lilac). pics appear beside the card; no pics? write a note instead. */
  road: [
    { year: 1, when: "Spring 2025", kind: "tech", status: "done", title: "CakeShop in Java", era: "One cake shop, built three ways", text: "My Java course project: the same cake shop written procedurally, with objects, and then with real windows and buttons. A 10% discount if you order enough cake.", tags: ["Java", "Swing", "OOP"], pics: [], note: "Same cake shop, three ways: methods, then objects, then real windows.", link: "https://github.com/userLeen00/CakeShopJava" },
    { year: 1, when: "June 2025", kind: "tech", status: "done", title: "A network for six cities", era: "Cisco Packet Tracer", text: "One head office in Amman and five branches that have to talk to each other. Static routes first, then RIP, then OSPF.", tags: ["Networking", "Routing"], pics: [], note: "Six cities. The first ping that worked felt like magic.", link: "https://github.com/userLeen00/Networking-Packet-Tracer" },
    { year: 1, when: "September 2025", kind: "tech", status: "done", title: "A bakery in a database", era: "My first real database", text: "Products, orders and stock for a bakery, designed on paper first and then built in MySQL.", tags: ["MySQL", "Database design"], pics: [], note: "First a cake shop, then a bakery. I see the pattern too.", link: "https://github.com/userLeen00/Database-Bakery" },
    { year: 2, when: "Oct 2025 – Jan 2026", kind: "tech", status: "done", title: "CCNA courses", era: "Cisco Networking Academy, all three certificates", text: "The full course with my instructor Israa Saadeh: routers, switches, cables, subnetting and the basics of network security.", tags: ["Networking", "3 certificates"], pics: ["assets/awards/ccna/photo-1.jpg", "assets/awards/ccna/certificate-3.jpg", "assets/awards/ccna/photo-3.jpg"], link: "certificates.html#award-ccna" },
    { year: 2, when: "HTUMUN ’25", kind: "media", status: "done", title: "HTUMUN ’25, media team", era: "My first MUN, my first media team", text: "I spent it behind a Canon, going from one committee room to the next. I met truly wonderful people, and we were really happy.", tags: ["Photography", "Media team"], pics: ["assets/awards/htumun-25/photo-2.jpg", "assets/awards/htumun-25/photo-3.jpg", "assets/awards/htumun-25/photo-7.jpg"], link: "htumun.html#chapter-25" },
    { year: 2, when: "January 2026", kind: "media", status: "done", title: "STEM Expo video competition", era: "1st place, 75 JD", text: "Little robots on a green track and a very loud crowd. I filmed it, produced it, and it won.", tags: ["1st place", "Filming", "Editing"], clip: { src: "assets/videos/stem-expo-short.mp4", poster: "assets/videos/stem-expo-winner.jpg", caption: "From the winning video" }, pics: ["assets/awards/stem-expo/photo-1.jpg"], link: "certificates.html#award-stem" },
    { year: 2, when: "February 2026", kind: "media", status: "done", title: "HTU Political Club promo", era: "Filmed and edited for the club", text: "A short promo for the club, shot around a ballot box and some very serious chairs.", tags: ["Volunteering", "Filming", "Editing"], pics: ["assets/videos/political-club.jpg", "assets/awards/political-club/photo-1.jpg"], link: "certificates.html#award-club" },
    { year: 2, when: "Second year", kind: "tech", status: "done", title: "Our STEM course robot", era: "Arduino Nano, ultrasonic sensors, four wheels", text: "We measured, wired, fixed and rebuilt it step by step until it moved.", tags: ["Arduino", "Robotics", "Teamwork"], pics: ["assets/awards/stem-robot/photo-1.jpg", "assets/awards/stem-robot/photo-2.jpg", "assets/awards/stem-robot/photo-4.jpg"], link: "certificates.html#award-robot" },
    { year: 2, when: "Web course", kind: "tech", status: "done", title: "HTU Martial Arts gym website", era: "My first full website", text: "Sign-up, classes, coaches, memberships, loyalty points and an admin panel, from an empty folder to a working site.", tags: ["PHP", "MySQL", "HTML & CSS"], pics: ["assets/projects/gym-2.jpg", "assets/projects/gym-1.jpg"], link: "projects.html#htu-martial-arts" },
    { year: 2, when: "June 2026", kind: "tech", status: "done", title: "My Hakeem", era: "A doctor's appointment app, designed in Figma", text: "From paper-style wireframes to a prototype you can click. Check in with a QR code, and see how long you will wait.", tags: ["Figma", "Prototyping", "UX"], pics: ["assets/projects/hakeem-1.jpg", "assets/projects/hakeem-2.jpg"], link: "projects.html#my-hakeem" },
    { year: 3, when: "17 September 2026", kind: "media", status: "done", title: "SUMO Robot Contest", era: "Volunteer, on the floor with a camera", text: "Robots pushing each other out of a ring, and me trying to get low enough for the shot.", tags: ["Volunteering", "Filming"], pics: ["assets/awards/sumo/photo-1.jpg", "assets/awards/sumo/photo-2.jpg"], link: "certificates.html#award-sumo" },
    { year: 3, when: "26 – 28 September 2026", kind: "media", status: "done", title: "HTUMUN ’26", era: "Deputy Head of Media", text: "From media member to Deputy Head of Media. We posted every single day of the conference, with a team I love.", tags: ["Leadership", "Social media", "Certificate"], pics: ["assets/awards/htumun/photo-2.jpg", "assets/awards/htumun/photo-16.jpg", "assets/awards/htumun/photo-18.jpg"], link: "htumun.html#chapter-26" },
    { year: 3, when: "5 October 2026", kind: "tech", status: "done", title: "MicroMouse National Contest", era: "Contestant, and recognised for helping organize it", text: "A maze, an ESP32 and a lot of soldering the night before.", tags: ["ESP32", "Robotics", "Certificate"], pics: ["assets/awards/micromouse/photo-4.jpg", "assets/awards/micromouse/photo-1.jpg"], link: "certificates.html#award-mouse" },
    { year: 3, when: "10 – 12 November 2026", kind: "media", status: "done", title: "HTU International Week", era: "Head of Media, then 1st place for Best Recap", text: "Three days of covering everything with my media team. Then one late night of editing with the city lights behind my screen, and our recap won first place.", tags: ["Head of Media", "1st place", "Editing"], pics: ["assets/awards/international-week/photo-2.jpg", "assets/awards/media/photo-3.jpg", "assets/awards/media/photo-2.jpg"], link: "certificates.html#award-week" },
    { year: 3, when: "November 2026", kind: "media", status: "done", title: "DeathRoll joins my camera roll", era: "Media for a combat robot team", text: "The team took 2nd place at RoboFight 2026. I'm the fifth member, the one who makes sure people see the fight.", tags: ["Filming", "Editing", "HTU Hackerspace"], pics: ["assets/awards/deathroll/photo-2.jpg", "assets/awards/deathroll/photo-3.jpg"], link: "certificates.html#award-deathroll" },
    { year: 3, when: "November 2026", kind: "tech", status: "done", title: "Kernel course", era: "Web and mobile apps with AI coding tools", text: "I attended the course taught by Eng. Abdullah Alghwairi, founder and CEO of Kernel.", tags: ["AI tools", "Apps"], pics: ["assets/awards/kernel/photo-1.jpg"], link: "certificates.html#award-kernel" },
    { year: 3, when: "December 2026", kind: "tech", status: "done", title: "StockNest", era: "A warehouse system, from database to screen", text: "Stock in, stock out, damaged items, move requests and reports, with a different view for each role.", tags: ["PHP", "MySQL", "Full system"], pics: ["assets/projects/stocknest-1.jpg", "assets/projects/stocknest-4.jpg"], link: "projects.html#stocknest" },
    { year: 3, when: "14 December 2026", kind: "media", status: "done", title: "172 hours of volunteering", era: "Honoured on stage by HTU", text: "They called my name for 172 hours in one academic year. Most of those hours were spent behind a camera.", tags: ["Certificate", "Volunteering"], pics: ["assets/awards/volunteering/photo-1.jpg", "assets/awards/volunteering/photo-3.jpg"], link: "certificates.html#award-hours" },
    { year: 3, when: "December 2026", kind: "tech", status: "done", title: "Study pages I built for myself", era: "Operating Systems and Computer Organization", text: "I couldn't learn from slides alone, so I built pages where you press a button and watch the computer think.", tags: ["JavaScript", "Simulators"], pics: ["assets/projects/os-3.jpg", "assets/projects/comporg-1.jpg"], link: "https://github.com/userLeen00/os-interactive-study" },
    { year: 3, when: "Happening now", kind: "tech", status: "now", title: "Rent Nest", era: "The biggest system I have built", text: "A whole rental business in one place: a website where visitors find an apartment, and a private side for leases, payments, contracts and a calendar that never books the same room twice.", tags: ["PHP", "MySQL", "Full system"], pics: ["assets/projects/rentnest-1.jpg", "assets/projects/rentnest-3.jpg", "assets/projects/rentnest-4.jpg"], link: "projects.html#rent-nest" },
    { year: 3, when: "Happening now", kind: "tech", status: "now", title: "JARVIS", era: "My own assistant. Yes, like the movie. But pink", text: "It already hears “Hey Jarvis”, answers out loud and decides which AI to ask. Next I want it to know my calendar, my mail and my music.", tags: ["Electron", "Voice", "AI"], pics: ["assets/projects/jarvis-1.jpg", "assets/projects/jarvis-3.jpg"], link: "projects.html#jarvis" },
    { year: 3, when: "Next", kind: "both", status: "next", title: "The next scene", era: "Still filming, still building", text: "More videos, more code, and hopefully more people to make them with. Maybe you?", tags: ["To be continued"], pics: [], note: "Save me a seat in the front row.", link: "#credits" },
  ],

  /* Project cards. shots: real screenshots (tap to enlarge). phone: true for tall phone-like screens. */
  work: [
    { title: "JARVIS", type: "Desktop assistant · Still growing", wide: true, phone: true,
      text: "My own assistant for the Mac: a glowing pink orb that floats on my desktop. I say “Hey Jarvis” and it listens, on my Mac only, then answers in text or out loud.",
      points: ["Small questions go to Gemini, personal or harder ones go to Claude, and every answer says who replied.", "It always asks me before it uses Claude.", "Only Claude can see the facts about me, and my keys stay in the Mac's Keychain.", "Next: my calendar, my mail and my music."],
      tags: ["Electron", "JavaScript", "Swift", "On-device voice"], lock: "Private code",
      shots: [{ src: "assets/projects/jarvis-1.jpg", caption: "JARVIS at home on my desktop" }, { src: "assets/projects/jarvis-2.jpg", caption: "“I'm listening…”" }, { src: "assets/projects/jarvis-3.jpg", caption: "I asked it what projects I have done" }] },
    { title: "Rent Nest", type: "Rental system · PHP & MySQL · In progress", wide: true,
      text: "The biggest thing I have built. Around 30 furnished apartments in Amman were run on paper: who is staying, until when, what was paid. I am moving all of it into one system that I designed, built and tested.",
      points: ["Visitors walk around a little 3D building, see which apartments are free, switch between JD and USD, and ask for a viewing.", "The owner opens one page in the morning and sees who owes money, who is leaving soon and what is empty.", "Two leases can never overlap, even when one flat is rented room by room.", "It writes the contract as a PDF, and a payment is never deleted, only cancelled with a reason.", "363 automatic tests check the money and the dates for me."],
      tags: ["PHP", "MySQL", "PDF contracts", "Calendar", "PHPUnit"], lock: "Private code · every name and number here is made up",
      shots: [{ src: "assets/projects/rentnest-1.jpg", caption: "The website, with the 3D building" }, { src: "assets/projects/rentnest-2.jpg", caption: "The owner's morning page" }, { src: "assets/projects/rentnest-3.jpg", caption: "Four months of bookings on one calendar" }, { src: "assets/projects/rentnest-4.jpg", caption: "One lease: the rent, what is paid, what is left" }, { src: "assets/projects/rentnest-5.jpg", caption: "Who owes money, with a WhatsApp reminder" }, { src: "assets/projects/rentnest-6.jpg", caption: "The month report" }, { src: "assets/projects/rentnest-7.jpg", caption: "Viewing requests from visitors" }] },
    { title: "StockNest", type: "Warehouse system · PHP & MySQL",
      text: "An inventory system for a furniture warehouse. Staff record stock and damaged items, the manager follows move requests, and reports show what is running low.",
      tags: ["PHP", "MySQL", "Roles & reports"], lock: "Private code · screens show sample data",
      shots: [{ src: "assets/projects/stocknest-1.jpg", caption: "Products, with low stock in red" }, { src: "assets/projects/stocknest-2.jpg", caption: "Damage reports" }, { src: "assets/projects/stocknest-3.jpg", caption: "Move requests" }, { src: "assets/projects/stocknest-4.jpg", caption: "A stock report" }, { src: "assets/projects/stocknest-5.jpg", caption: "The front page" }] },
    { title: "Robots", type: "Arduino & ESP32",
      text: "Two so far. A four-wheel robot with ultrasonic sensors that my team built in our STEM course, and a maze robot for the MicroMouse National Contest.",
      tags: ["Arduino Nano", "ESP32", "Sensors", "Soldering"], link: "certificates.html#award-robot", linkText: "The story",
      shots: [{ src: "assets/awards/stem-robot/photo-1.jpg", caption: "The STEM robot, finished" }, { src: "assets/awards/stem-robot/photo-3.jpg", caption: "Measuring every part" }, { src: "assets/awards/micromouse/photo-4.jpg", caption: "The MicroMouse robot, one day before the contest" }] },
    { title: "Operating Systems, explained", type: "Study page · JavaScript",
      text: "I could not learn it by only reading slides, so I built the study page I wished I had: 40 screens with a scheduler, page faults and paging you can actually play with. Download it and study with me, it works without internet.",
      tags: ["JavaScript", "Simulators", "One file"], download: "https://github.com/userLeen00/os-interactive-study/archive/refs/heads/main.zip", link: "https://github.com/userLeen00/os-interactive-study",
      shots: [{ src: "assets/projects/os-1.jpg", caption: "The scheduling simulator" }, { src: "assets/projects/os-2.jpg", caption: "FIFO, OPT and LRU" }, { src: "assets/projects/os-3.jpg", caption: "The life of a process" }, { src: "assets/projects/os-4.jpg", caption: "The paging translator" }] },
    { title: "The Basic Computer, explained", type: "Study page · JavaScript",
      text: "Press “Next beat” and watch values move between the registers. All 25 commands of the Computer Organization course, one step at a time. Download it, it is yours too.",
      tags: ["JavaScript", "Simulators"], download: "https://github.com/userLeen00/computer-organization-interactive-explorer/archive/refs/heads/main.zip", link: "https://github.com/userLeen00/computer-organization-interactive-explorer",
      shots: [{ src: "assets/projects/comporg-1.jpg", caption: "The cycle of each command" }, { src: "assets/projects/comporg-2.jpg", caption: "The ALU" }, { src: "assets/projects/comporg-3.jpg", caption: "Running real programs" }, { src: "assets/projects/comporg-4.jpg", caption: "Dark mode" }] },
    { title: "HTU Martial Arts", type: "Gym website · PHP",
      text: "A full gym website from scratch: classes, coaches, memberships, loyalty points, and an admin panel to run it.",
      tags: ["PHP", "MySQL", "Admin panel"], lock: "Private code",
      shots: [{ src: "assets/projects/gym-1.jpg", caption: "The home page" }, { src: "assets/projects/gym-2.jpg", caption: "Classes" }, { src: "assets/projects/gym-3.jpg", caption: "The coaches" }, { src: "assets/projects/gym-4.jpg", caption: "Membership and prices" }] },
    { title: "My Hakeem", type: "App design · Figma",
      text: "A healthcare appointment app, from paper-style wireframes to a clickable prototype. Scan a QR code to check in, and see how long you will wait.",
      tags: ["Figma", "Prototyping", "UX"], lock: "Private project",
      shots: [{ src: "assets/projects/hakeem-1.jpg", caption: "Every screen, for every role" }, { src: "assets/projects/hakeem-2.jpg", caption: "The secretary and the manager" }] },
    { title: "A network for six cities", type: "Cisco Packet Tracer",
      text: "One head office in Amman and five branches, connected and talking to each other. I built it with static routes, then RIP, then OSPF.",
      tags: ["Routing", "Subnetting", "DHCP & DNS"], link: "https://github.com/userLeen00/Networking-Packet-Tracer", art: "network" },
  ],

  /* 🎬 Your videos. Put .mp4 files in assets/videos/ and use
     src: "assets/videos/name.mp4", or paste a YouTube / Vimeo
     embed link as embed: "https://www.youtube.com/embed/ID".
     tall: true is for phone-shaped (vertical) videos. */
  reels: [
    { title: "STEM Expo, the winning video", note: "1st place · 75 JD", src: "assets/videos/stem-expo-winner.mp4", poster: "assets/videos/stem-expo-winner.jpg", text: "One minute of tiny robots and a huge crowd. Filmed and produced by me.", feature: true },
    { title: "Side quests", note: "International Week ’26 · Teaser", src: "assets/videos/international-week-teaser.mp4", poster: "assets/videos/international-week-teaser.jpg" },
    { title: "The agenda, animated", note: "International Week ’26 · Day 1", src: "assets/videos/international-week-agenda.mp4", poster: "assets/videos/international-week-agenda.jpg" },
    { title: "Lines in the Sands", note: "HTUMUN ’26 · Theme teaser", src: "assets/videos/htumun-theme-teaser.mp4", poster: "assets/videos/htumun-theme-teaser.jpg" },
    { title: "HTU Political Club", note: "Promo · 2026", src: "assets/videos/political-club.mp4", poster: "assets/videos/political-club.jpg" },
    { title: "Meet the team", note: "HTUMUN ’26 · Team reveal", src: "assets/videos/htumun-team-reveal.mp4", poster: "assets/videos/htumun-team-reveal.jpg", tall: true },
    { title: "Our website is live", note: "HTUMUN ’26 · Announcement", src: "assets/videos/htumun-website-live.mp4", poster: "assets/videos/htumun-website-live.jpg", tall: true },
    { title: "The countdown", note: "HTUMUN ’26 · Teaser", src: "assets/videos/htumun-countdown-teaser.mp4", poster: "assets/videos/htumun-countdown-teaser.jpg", tall: true },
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
      id: "hours", kind: "media",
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
      id: "week", kind: "media",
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
      id: "recap", kind: "media",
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
      id: "stem", kind: "media",
      title: "STEM Expo Video Competition",
      short: "STEM Expo",
      issuer: "HTU Media · Al Hussein Technical University",
      role: "1st place · Filming & production",
      date: "January 2026",
      badge: "1st place",
      stamp: "JAN 2026",
      cover: "assets/awards/stem-expo/photo-1.jpg",
      coverCaption: "With Eng. Muna, certificate in hand",
      coverFocus: "50% 78%",
      thanks: { name: "Eng. Muna Saadeh", text: "and the HTU Media Club, for the support the whole way." },
      link: { text: "Watch the winning video", url: "index.html#screening" },
      story: [
        "First place, and 75 JD! HTU Media asked for videos of the STEM Expo, where student robots race around a green track and everybody screams.",
        "I filmed it and produced it. Watching the crowd in it still makes me smile.",
      ],
      photos: [
        { src: "assets/awards/stem-expo/photo-2.jpg", caption: "The winners", note: "Three winners, one very happy pink jacket." },
        { src: "assets/awards/stem-expo/photo-3.jpg", caption: "The announcement", focus: "50% 45%" },
      ],
    },
    {
      id: "mun25", kind: "media",
      title: "HTUMUN ’25",
      short: "HTUMUN ’25",
      issuer: "HTU Model United Nations",
      role: "Media team",
      date: "2025",
      badge: "Media team",
      stamp: "2025",
      page: "htumun.html#chapter-25",
      crewTitle: "With",
      crew: ["Mira", "Sara Abu Saad"],
      story: [
        "My first Model UN, and my first time on a media team. I spent it behind a Canon, going from one committee room to the next.",
        "I took photos I'm still proud of, I met truly wonderful people, and we were really happy. And then I came back.",
      ],
      photos: [
        { src: "assets/awards/htumun-25/photo-1.jpg", caption: "With my camera", focus: "46% 40%", note: "First MUN, first media badge, and a camera I didn't want to give back." },
        { src: "assets/awards/htumun-25/photo-2.jpg", caption: "Checking the shot", focus: "60% 30%", note: "Behind a Canon, exactly where I like to be." },
        { src: "assets/awards/htumun-25/photo-3.jpg", caption: "With Mira and Sara", note: "I got to know really wonderful people here." },
        { src: "assets/awards/htumun-25/photo-4.jpg", caption: "Between two sessions", note: "Between one committee room and the next." },
        { src: "assets/awards/htumun-25/photo-5.jpg", caption: "Badge says MEDIA", note: "My first media badge." },
        { src: "assets/awards/htumun-25/photo-6.jpg", caption: "Red wall, quick portrait" },
        { src: "assets/awards/htumun-25/photo-7.jpg", caption: "This way to the exit", note: "Yes, we are pointing at the exit sign." },
        { src: "assets/awards/htumun-25/photo-8.jpg", caption: "Laughing at something" },
        { src: "assets/awards/htumun-25/photo-9.jpg", caption: "Coffee first", focus: "50% 55%" },
        { src: "assets/awards/htumun-25/photo-10.jpg", caption: "A photo of a photo of me", focus: "50% 55%" },
        { src: "assets/awards/htumun-25/photo-11.jpg", caption: "Outside HTU", focus: "50% 55%" },
      ],
    },
    {
      id: "mun26", kind: "media", page: "htumun.html#chapter-26",
      title: "HTUMUN ’26",
      short: "HTUMUN ’26",
      issuer: "HTU Model United Nations",
      role: "Deputy Head of Media",
      date: "September 26 – 28, 2026",
      badge: "Organizer",
      certificate: "assets/awards/htumun/certificate.jpg",
      stamp: "26–28 SEP 2026",
      story: [
        "I came back, this time as Deputy Head of Media. For three days we posted every day: for the delegates, the chairs, the staff and the team.",
        "The months before it were just as good: teasers, an old train station, the Citadel, and long team dinners.",
      ],
      crewTitle: "The people who went through it with me",
      crew: ["Dima Azazi", "Dina Mohammad", "Dania Abdeen", "Shahd Ashour"],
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
        { src: "assets/awards/htumun/photo-17.jpg", caption: "Getting the shot from the train", focus: "50% 45%", date: "2026", note: "An old train, a lot of sun, and me leaning out of it with a camera." },
        { src: "assets/awards/htumun/photo-18.jpg", caption: "All aboard", focus: "50% 60%", date: "2026", note: "Filming day at the old train station." },
        { src: "assets/awards/htumun/photo-19.jpg", caption: "Mirror selfie, 1900s edition", focus: "50% 55%", date: "2026", note: "Red velvet, a golden mirror and the two of us. Of course we took a selfie." },
        { src: "assets/awards/htumun/photo-20.jpg", caption: "At the old train station", date: "12 JUL 2026", note: "A hot July morning at the train station, filming for HTUMUN." },
        { src: "assets/awards/htumun/photo-21.jpg", caption: "The team at the Citadel", date: "2026", note: "All of us in black, with Amman behind us." },
        { src: "assets/awards/htumun/photo-22.jpg", caption: "Me, at the Citadel", focus: "50% 70%", date: "2026" },
        { src: "assets/awards/htumun/photo-23.jpg", caption: "Team dinner, the two of us", date: "17 FEB 2026", note: "Long before the conference, there were the dinners." },
        { src: "assets/awards/htumun/photo-24.jpg", caption: "Everyone squeezed in", date: "17 FEB 2026" },
      ],
    },
    {
      id: "deathroll", kind: "media",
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
      id: "ccna", kind: "tech",
      title: "CCNA Courses",
      short: "CCNA",
      issuer: "Cisco Networking Academy · offered by HTU",
      role: "Completed all three courses",
      date: "October 14, 2025 – January 4, 2026",
      badge: "3 certificates",
      stamp: "JAN 2026",
      certificate: "assets/awards/ccna/certificate-3.jpg",
      moreCertificates: [
        { src: "assets/awards/ccna/certificate-1.jpg", caption: "CCNA: Introduction to Networks" },
        { src: "assets/awards/ccna/certificate-2.jpg", caption: "CCNA: Switching, Routing, and Wireless Essentials" },
      ],
      projectsTitle: "The three courses",
      projects: [
        { name: "Introduction to Networks", role: "14 October 2025" },
        { name: "Switching, Routing, and Wireless Essentials", role: "15 November 2025" },
        { name: "Enterprise Networking, Security, and Automation", role: "4 January 2026" },
      ],
      thanks: { name: "Israa Saadeh", text: "for teaching us with so much patience." },
      story: [
        "I took the full course with my instructor, Israa Saadeh, and finished all three parts. Real routers, real switches, and a lot of cables.",
        "I learned routing, switching, subnetting and the basics of network security.",
      ],
      photos: [
        { src: "assets/awards/ccna/photo-1.jpg", caption: "With my instructor, Israa Saadeh", focus: "50% 40%", note: "My instructor, through all three courses." },
        { src: "assets/awards/ccna/photo-2.jpg", caption: "The girls of the class" },
        { src: "assets/awards/ccna/photo-3.jpg", caption: "The whole class" },
      ],
    },
    {
      id: "sumo", kind: "media",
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
      id: "robot", kind: "tech",
      title: "Our STEM Course Robot",
      short: "STEM robot",
      issuer: "Al Hussein Technical University · STEM course",
      role: "Built with my team",
      date: "Second year",
      badge: "Distinction",
      stamp: "2ND YEAR",
      label: "Course project",
      cover: "assets/awards/stem-robot/photo-1.jpg",
      coverCaption: "Finished, and out on the grass",
      crewTitle: "My team",
      crew: ["Noor Abu Nasser", "Heba Al-Mahamid"],
      story: [
        "An Arduino Nano for a brain, three ultrasonic sensors for eyes, motors and wheels. It did not look like this on day one.",
        "We measured the parts, wired the board, put it together, took it apart and tried again. At the end it was graded Distinction.",
      ],
      photos: [
        { src: "assets/awards/stem-robot/photo-2.jpg", caption: "The brain, in my hand" },
        { src: "assets/awards/stem-robot/photo-3.jpg", caption: "Measuring every part" },
        { src: "assets/awards/stem-robot/photo-4.jpg", caption: "Half robot, half screws", note: "If you can't see the table, you're doing it right." },
      ],
    },
    {
      id: "kernel", kind: "tech",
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
    {
      id: "club", kind: "media",
      title: "HTU Political Club Promo",
      short: "Political Club",
      issuer: "HTU Political Club",
      role: "Filming & editing, volunteer",
      date: "February 2026",
      badge: "Volunteer",
      stamp: "FEB 2026",
      label: "Volunteering",
      cover: "assets/awards/political-club/photo-1.jpg",
      coverCaption: "The best backdrop I have filmed in",
      coverFocus: "50% 60%",
      link: { text: "Watch the promo", url: "index.html#screening" },
      story: [
        "The Political Club needed a promo, so I filmed and edited one for them as a volunteer.",
        "Green curtains, chandeliers and very serious chairs.",
      ],
      photos: [
        { src: "assets/awards/political-club/photo-2.jpg", caption: "Before everyone sat down", focus: "50% 70%" },
      ],
    },
    {
      id: "expo", kind: "media",
      title: "Engineering Design Expo",
      short: "Design Expo",
      issuer: "Al Hussein Technical University",
      role: "Media officer, volunteer",
      date: "HTU",
      badge: "Volunteer",
      stamp: "",
      label: "Volunteering",
      cover: "assets/awards/design-expo/photo-1.jpg",
      coverCaption: "The greatest volunteering team",
      story: [
        "I volunteered in media at the Engineering Design Expo and made the recap video.",
        "And because events are never only about one job, I handed out badges too.",
      ],
      photos: [
        { src: "assets/awards/design-expo/photo-2.jpg", caption: "Badge duty", focus: "50% 45%", note: "Media officer. Also, professional badge person." },
      ],
    },
    {
      id: "mouse", kind: "tech", stillsMax: 3,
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
  ],

  /* 📸 Stills: any photos you want in the gallery. Award photos are added
     automatically; add your own here, e.g. { src: "assets/stills/shoot-1.jpg", caption: "..." } */
  stills: [],
  includeAwardPhotosInStills: true,

  credits: [
    ["Directed by", "Leen Shannak"],
    ["Written by", "Leen Shannak"],
    ["Starring", "Mini Leen, and everyone in the photos"],
    ["Media & Design", "Leen Shannak"],
    ["Engineering", "Leen Shannak"],
    ["Special thanks", "Eng. Muna Saadeh"],
    ["Filmed at", "HTU, Jordan"],
  ],

  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/userLeen00" },
    { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/leen-shannak-ab0849362" },
    // add these when you are ready: { label: "Instagram", icon: "instagram", url: "https://instagram.com/…" }, { label: "Email me", icon: "mail", url: "mailto:…" }
  ],
};

/* Repos to leave off the GitHub section */
const HIDE_REPOS = ["userLeen00", "raghad-birthday", "husam-portfolio", "sama-portfolio"];

/* Fallback if GitHub can't be reached (fetched 2026-12-04) */
const REPO_FALLBACK = [
  { name: "os-interactive-study", language: "HTML", description: "An interactive study page for Operating Systems, with simulators and drawings." },
  { name: "computer-organization-interactive-explorer", language: "HTML", description: "An interactive study page that shows how a simple computer works inside." },
  { name: "Java-Data-Structures", language: "Java", description: "" },
  { name: "CakeShopJava", language: "Java", description: "A customer interface to choose cakes from a menu and check out with a receipt, built twice: OOP and event-driven." },
  { name: "Database-Bakery", language: "", description: "A SQL database to manage a bakery." },
  { name: "Networking-Packet-Tracer", language: "", description: "" },
].map((r) => ({ ...r, html_url: `https://github.com/userLeen00/${r.name}` }));


/* 🇺🇳 The HTUMUN page (htumun.html) */
const MUN = {
  team: "assets/awards/htumun/photo-16.jpg",
  videos: ["assets/videos/htumun-theme-teaser.mp4", "assets/videos/htumun-team-reveal.mp4", "assets/videos/htumun-website-live.mp4", "assets/videos/htumun-countdown-teaser.mp4"],
};
