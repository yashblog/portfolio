/* ============================================================
   EDIT THIS FILE ONLY. Everything on the site comes from here.
   Videos/posters live in works.js + media/.
   Logos: drop files in media/logos/ and media/partners/ and
   put the file name in "logo" below. Empty logo = name in text.
   ============================================================ */
window.SITE = {
  name: "Yash Verma",
  headline: "I'M YASH VERMA",
  role: "AI Creative Director & Educator",
  intro: "Films, brand content, VFX and motion, made with AI and directed like cinema.",
  available: "Available for new projects",
  photo: "media/yash.jpg",
  photoCutout: "media/yash-cutout.png",
  // hero photo look: "arch", "cutout", "stack", "bleed" or "capsule" (compare them on variants.html)
  photoStyle: "stack",
  photoChips: ["AI Creative Director", "Educator", "67K+ followers"],

  // the three numbers in the hero (one line)
  stats: [["8+", "Years of experience"], ["500+", "Projects completed"], ["10", "Vertical series"]],

  // quiet moving line under the hero
  marquee: ["Creative AI", "AI Films", "Video", "VFX", "Motion Design", "Graphics", "CGI", "AI Avatars", "Brand Content", "Sound Design"],

  // best work on the home page, small grid (slug from works.js). You'll send the final list.
  top: [
    ["saraswati-lotus", "Saraswati on a white lotus, with veena, swan and waterfall: a devotional film with full score.", "CGI & VFX"],
    ["one-more-lap", "An F1 film with an all-animal cast: ten years after a fiery crash, a scarred tiger races one more lap, straight through the fire.", "Original film · CGI & VFX"],
    ["jewellery-films", "Luxury jewellery films for our jewellery brand, from the set to the final frame.", "Jewellery"],
    ["ai-mythology-films", "Two giant-god mythology films: Shiva calls Vasuki at a snowbound Kedarnath, and a giant Hanuman rises for Shri Ram in a 1970s film look.", "CGI & VFX"],
    ["fated-to-the-dragon-king", "A fantasy vertical drama for Shortical, with the same characters locked in across all 43 episodes.", "Vertical drama · Shortical", "https://watch.showrizo.com/video/48"],
    ["neem-karoli-baba", "My own micro-drama series: true stories of Neem Karoli Baba's miracles. 10M+ views within 30 days of launch.", "Original micro-drama · 10M+ views", "https://www.youtube.com/playlist?list=PLOXBcSmP8MF4"],
    ["lyra-influencer", "Lyra, an AI influencer with one consistent face and style.", "AI avatar"],
    ["my-lovely-inheritance", "A vertical drama series, with cast and continuity built entirely with AI.", "Vertical drama"]
  ],

  // brands wall, 8 per row. icon: true = the logo is only a symbol, so the name is written next to it
  brands: [
    { name: "Kuku TV", logo: "media/logos/full/kuku.png" },
    { name: "Seekho", logo: "media/logos/seekho.png", icon: true },
    { name: "Dashverse", logo: "media/logos/full/dashverse.png" },
    { name: "Vertical TV", logo: "media/logos/v-icon.png", icon: true },
    { name: "IPV", logo: "media/logos/full/ipv.png" },
    { name: "RNTU", logo: "media/logos/full/rntu.png" },
    { name: "The Sage Group", logo: "media/logos/full/sage-group.png" },
    { name: "WordPress", logo: "media/logos/full/wordpress.png", icon: true },
    { name: "FrameArc", logo: "media/logos/framearc.png", icon: true },
    { name: "Supercharge Life", logo: "media/logos/supercharge-life.png", icon: true },
    { name: "Social Kraft AI", logo: "media/logos/full/social-kraft.png" },
    { name: "MyMuse", logo: "media/logos/red-wave.png", icon: true },
    { name: "Shortical", logo: "media/logos/s-icon.png", icon: true },
    { name: "Maharishi Ayurveda", logo: "media/logos/full/maharishi-ayurveda.png" },
    { name: "315 Work Avenue", logo: "media/logos/full/315-work-avenue.png" },
    { name: "BangaloreOffice.com", logo: "media/logos/full/bangalore-office.png" },
    { name: "AdverAim", logo: "media/logos/full/adveraim.png" },
    { name: "Sage University Bhopal", logo: "media/logos/full/sage-university.png" }
    // not shown until named: media/logos/cyan-wave.png
  ],

  // "Featured on" logos, shown in the hero
  featured: [{ name: "DD India", logo: "media/logos/full/dd-india.png" }, { name: "9XM", logo: "media/logos/full/9xm.png" }],

  // ABOUT ME section. Replace the text when you send your page.
  about: {
    photo: "media/yash.jpg",
    title: "Hi, I am Yash Verma.",
    lines: [
      "I make films with AI, and I make them like a director: story first, then cast, look, sound and the final cut. In 8+ years I've delivered 500+ projects and 10 vertical series for brands like Kuku TV, Seekho, Dashverse, Vertical TV and MyMuse.",
      "Today I consult at EverAI. Before that I led creative and content at Supercharge Life AI, Skil.AI and Inflection Point Ventures. I'm an ElevenLabs Ambassador, an official creative partner of Higgsfield, BytePlus, Dreamina and ImagineArt, and my work has been featured on DD India and 9XM.",
      "I also teach: 67K+ people follow along as I show how AI films get made. If you want AI content that looks like cinema, let's talk."
    ]
  },
  // followers, shown in About. Instagram = 32K + 13K (two accounts). Total = 5K + 45K + 17K
  creator: {
    handle: "@yashvermx",
    total: "67K+",
    line: "people follow my work",
    accounts: [
      { label: "YouTube", count: "5K+", url: "https://www.youtube.com/@yashvermx" },
      { label: "Instagram", count: "45K+", url: "https://www.instagram.com/yashvermx/" },
      { label: "LinkedIn", count: "17K+", url: "https://www.linkedin.com/in/yashblog/" }
    ]
  },
  // YouTube: put one video id (the part after watch?v=) to show it playing on the page
  youtube: { channel: "", video: "" },

  // official creative partner
  partners: [
    { name: "Higgsfield", logo: "media/partners/color/higgsfield.png" },
    { name: "BytePlus", logo: "media/partners/color/byteplus.png" },
    { name: "Dreamina", logo: "media/partners/color/dreamina.png" },
    { name: "ImagineArt", logo: "media/partners/color/imagineart.png" },
    { name: "ElevenLabs", logo: "media/partners/color/elevenlabs.png", badge: "Ambassador" },
    { name: "Minion Arts", logo: "media/partners/color/minion-arts.png" }
  ],
  ambassador: { image: "media/elevenlabs-ambassador.jpg", title: "ElevenLabs Ambassador", sub: "Eleven Creative · 2026" },
  alsoUse: "Kling · Veo · Runway · Flux · Nanobanana · Claude · DaVinci Resolve · Premiere Pro",

  // the end
  ctaLine: "Let's make something|cinematic.",
  email: "yashvermx@gmail.com",
  phone: "+91 98270 77288",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yashblog/" }
  ],
  location: "Bhopal, India"
};
