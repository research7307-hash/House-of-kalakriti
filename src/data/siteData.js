export const CONTACT = {
  brandName: 'HOUSE OF KALAKRITI',
  instructorName: 'Anshika',
  phoneDisplay: '9334730782',
  phoneHref: 'tel:+919334730782',
  whatsappNumber: '918957663306',
  whatsappDisplay: '8957663306',
  whatsappHref: 'https://wa.me/918957663306',
  youtubeHref: 'https://youtube.com/@dancexanshika',
  youtubeHandle: '@dancexanshika',
  address: '238, Block E, Beta 1, Greater Noida, Uttar Pradesh',
  mapsQuery: 'https://www.google.com/maps/search/?api=1&query=238+Block+E+Beta+1+Greater+Noida',
  mapsEmbedSrc:
    'https://www.google.com/maps?q=238%2C%20Block%20E%2C%20Beta%201%2C%20Greater%20Noida&output=embed',
};

export function getStyleEnquiryWhatsAppUrl(styleTitle) {
  const text = `Hi Anshika! I want to enquire about private ${styleTitle} classes at House of Kalakriti.`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getStyleModalWhatsAppUrl(styleTitle) {
  const text = `Hi Anshika! I saw House of Kalakriti and I'm interested in private ${styleTitle} classes. Can you share details?`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function trackCallClick() {
  if (typeof window !== 'undefined' && typeof window.reportCallConversion === 'function') {
    window.reportCallConversion();
  }
}

export function trackWhatsAppClick() {
  if (typeof window !== 'undefined' && typeof window.reportWhatsAppConversion === 'function') {
    window.reportWhatsAppConversion();
  }
}

export const NAV_LINKS = [
  { label: 'Dance Styles', href: '#styles' },
  { label: 'Class Formats', href: '#formats' },
  { label: 'Levels', href: '#levels' },
  { label: 'About & Proofs', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
];

export const CLASS_FORMATS = [
  {
    id: 'home-tutoring',
    badge: 'MOST POPULAR IN GREATER NOIDA',
    title: 'Personal Home Coaching',
    description:
      'Private dance coaching in the comfort and privacy of your own home—zero travel hassle, full personal attention, and flexible morning or evening slots.',
    bullets: [
      'Available across Greater Noida (Beta, Alpha, Gamma, Delta, Omega & nearby sectors)',
      'Ideal for kids, women, beginners & shy learners who prefer privacy',
      'Personalized pacing with step-by-step posture & rhythm correction',
    ],
    ctaLabel: 'Enquire Home Tuition on WhatsApp',
    whatsappText:
      'Hi Anshika! I am interested in Personal Home Dance Coaching in Greater Noida.',
    modalDetails: {
      subtitle: 'Personal home visits across Greater Noida',
      sections: [
        {
          heading: 'How Home Sessions Work',
          body: 'Each 60-minute session happens right in your living room or home space—beginning with a gentle warm-up, followed by step-by-step rhythm, posture, and routine coaching at your pace, and ending with a relaxed cool-down. Zero commute or traffic stress.',
        },
        {
          heading: 'Greater Noida Areas & Space Needed',
          body: 'Anshika travels directly to homes across Beta 1 & 2, Alpha 1 & 2, Gamma, Delta, Omega, and nearby Greater Noida sectors. You only need a small, clear corner to move comfortably and a phone or speaker for music.',
        },
        {
          heading: 'Flexible Scheduling',
          body: 'Choose morning, afternoon, or evening slots that fit around school timings, home routines, or office hours—with personal attention tailored to kids, women, beginners, or shy learners.',
        },
      ],
    },
  },
  {
    id: 'live-online',
    badge: 'LEARN FROM ANYWHERE',
    title: 'Live Private Online Classes',
    description:
      'Interactive live sessions via Zoom or Google Meet with real-time feedback, clear camera angles, and practice recap videos after class.',
    bullets: [
      'Open to students across India and worldwide',
      '100% live interactive coaching (never pre-recorded generic videos)',
      'Flexible scheduling around school, college, or office hours',
    ],
    ctaLabel: 'Book Online Class on WhatsApp',
    whatsappText:
      'Hi Anshika! I am interested in Live Private Online Dance Classes.',
    modalDetails: {
      subtitle: 'Interactive live video training via Zoom or Google Meet',
      sections: [
        {
          heading: 'Dual-Angle Camera Setup & Live Guidance',
          body: 'Classes are 100% live—never generic pre-recorded videos. Anshika uses clear framing so you can see both full-body lines and footwork clearly while receiving live corrections on posture, hands, and timing.',
        },
        {
          heading: 'Practice Recap Videos on WhatsApp',
          body: 'After your session, clean slow-count recap clips are shared directly on WhatsApp so you can revise steps easily between classes without forgetting counts.',
        },
        {
          heading: 'Learn From Anywhere in the World',
          body: 'Available for students across India and internationally, with flexible slots planned around your local timezone, college timetable, or workday.',
        },
      ],
    },
  },
  {
    id: 'wedding-sangeet',
    badge: 'EVENTS & CELEBRATIONS',
    title: 'Wedding Sangeet & Group Packages',
    description:
      'Stress-free custom choreography for brides, grooms, couples, and entire families—available via home visits or online rehearsals.',
    bullets: [
      'Custom song mixing, step simplification & formation planning',
      'Solo, couple, bridesmaids & full-family group routines',
      'Fast-track crash courses available for upcoming wedding dates',
    ],
    ctaLabel: 'Plan Sangeet on WhatsApp',
    whatsappText:
      'Hi Anshika! I want to enquire about Wedding Sangeet Choreography.',
    modalDetails: {
      subtitle: 'Custom choreography for solos, couples, bridesmaids & families',
      sections: [
        {
          heading: 'Song Selection & Audio Track Editing',
          body: 'Get guidance picking high-impact songs plus custom track cutting and medley mixing so your entry, transitions, and finale hit right on cue.',
        },
        {
          heading: 'Simplified Steps for Non-Dancers',
          body: 'Every routine is tailored to your outfits (lehengas, sarees, sherwanis) and comfort level—keeping steps clean, joyful, and easy to remember so even first-timers look confident on stage.',
        },
        {
          heading: 'Formations & Flexible Rehearsals',
          body: 'Includes complete stage entry, exit, and group formation planning. Rehearse via Greater Noida home visits, live online sessions for outstation relatives, or fast-track crash courses before the wedding.',
        },
      ],
    },
  },
];

export const DANCE_STYLES = [
  {
    id: 'belly-dance',
    title: 'Belly Dance',
    description: 'Fluid isolations, core control, and graceful hip articulation.',
    image: '/styles/belly-dance.webp',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Belly dance focuses on smooth, controlled body isolations—moving your hips, ribcage, and shoulders independently to Middle Eastern and fusion rhythms. Movements range from soft, flowing figure-eights to crisp shimmies and graceful arm waves.',
      whatYouLearn:
        'In private sessions, Anshika guides you step-by-step through posture alignment, basic hip drops, chest lifts, shimmies, and gentle combinations so every movement feels natural without straining your lower back.',
      bestFor:
        'Complete beginners, women looking for joyful core toning and flexibility, and anyone wanting a graceful, confidence-boosting movement practice.',
    },
  },
  {
    id: 'semi-classical',
    title: 'Semi-Classical',
    description: 'Graceful mudras, classical footwork, and expressive storytelling.',
    image: '/styles/semi-classical.jpg',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Semi-classical blends the timeless elegance of Indian classical forms like Kathak and Bharatanatyam with accessible, lyrical choreography set to melodious Hindi and fusion songs.',
      whatYouLearn:
        'You will build clean hand mudras, graceful turns (chakkars), rhythmic footwork, soft wrist movements, and expressive eye and facial storytelling tailored to your pace.',
      bestFor:
        'Learners who love Indian music, beginners seeking poise and grace, and wedding or cultural performers wanting a soulful solo routine.',
    },
  },
  {
    id: 'zumba',
    title: 'Zumba',
    description: 'High-energy cardio routines that build stamina while you groove.',
    image: '/styles/zumba.jpg',
    details: {
      howPerformed:
        'Zumba feels more like a dance party than a workout—combining upbeat Latin, Bollywood, and international rhythms with easy-to-follow cardio steps that keep your heart rate energized.',
      whatYouLearn:
        'Each private session follows a structured warm-up, high-energy choreography blocks, and cool-down stretches, paced specifically around your fitness level and stamina goals.',
      bestFor:
        'Fitness seekers bored of repetitive gym routines, busy professionals wanting an uplifting home workout, and beginners looking to burn calories joyfully.',
    },
  },
  {
    id: 'contemporary',
    title: 'Contemporary',
    description: 'Expressive floorwork, breath-led movement, and emotional storytelling.',
    image: '/styles/contemporary.jpg',
    details: {
      howPerformed:
        'Contemporary dance is fluid, grounded, and deeply expressive. It uses breath, momentum, smooth transitions, and artistic body lines to tell a story through movement rather than rigid rules.',
      whatYouLearn:
        'Anshika breaks down safe weight transfers, spirals, balance, gentle floorwork, and flowing routines so you learn to move seamlessly across the space without feeling overwhelmed.',
      bestFor:
        'Teens and adults who connect emotionally with music, intermediate dancers expanding artistry, and beginners ready for mindful, expressive training.',
    },
  },
  {
    id: 'bollywood',
    title: 'Bollywood',
    description: 'Vibrant expressions, sharp beats, and joyful cinematic choreography.',
    image: '/styles/bollywood.jpg',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Bollywood dance brings high energy, catchy hook steps, rhythmic grooves, and lively expressions together—drawing from Indian folk, classical, and modern commercial styles.',
      whatYouLearn:
        'You will learn how to catch beats effortlessly, coordinate arms and footwork cleanly, add natural swag and smiles, and finish full song routines with confidence.',
      bestFor:
        'Absolute beginners, social dancers who never want to sit out at parties, and anyone who loves dancing to Hindi chartbusters.',
    },
  },
  {
    id: 'wedding-choreography',
    title: 'Wedding Choreography',
    description: 'Custom Sangeet, couple, and family performances made stress-free.',
    image: '/styles/wedding.jpg',
    imageClass: 'object-[center_15%]',
    details: {
      howPerformed:
        'Custom wedding choreography is designed specifically around your chosen songs, outfit comfort, stage size, and dancing comfort—creating memorable Sangeet moments that look polished yet natural.',
      whatYouLearn:
        'From song medleys and couple entries to solo bridal or family group routines, every count is broken down simply, with practice videos provided after sessions so you never forget steps.',
      bestFor:
        'Brides, grooms, siblings, parents, and wedding guests—especially non-dancers—who want a joyful, confident Sangeet performance without last-minute panic.',
    },
  },
  {
    id: 'freestyle',
    title: 'Freestyle',
    description: 'Unlock natural groove, improvisation, and confidence to any track.',
    image: '/styles/freestyle.jpg',
    details: {
      howPerformed:
        'Freestyle is all about listening to the music and moving naturally in the moment—using rhythm, grooves, pauses, and personal style instead of memorizing fixed choreography.',
      whatYouLearn:
        'You will master foundational grooves, timing, transitions between steps, and how to read beats and melodies so you can dance comfortably whenever a song comes on.',
      bestFor:
        'Shy beginners who freeze on the dance floor, party-goers wanting natural confidence, and learners who want freedom rather than memorized routines.',
    },
  },
  {
    id: 'haryanvi-folklore',
    title: 'Haryanvi & Folklore',
    description: 'Energetic traditional folk footwork, rhythmic claps, and vibrant storytelling.',
    image: '/styles/haryanvi-folklore.jpg',
    imageClass: 'object-center',
    details: {
      howPerformed:
        'Haryanvi and North Indian folk styles celebrate earthy energy, lively foot taps, spirited hops, rhythmic claps, and joyful cultural storytelling set to dholak and folk beats.',
      whatYouLearn:
        'In personal coaching, you will build folk stamina, authentic posture, dupatta/ghagra handling, crisp regional footwork, and lively stage energy step by step.',
      bestFor:
        'Cultural event performers, Sangeet family performances, folk music lovers, and anyone wanting spirited, high-energy traditional routines.',
    },
  },
  {
    id: 'stretching-basic-fitness',
    title: 'Stretching & Basic Fitness',
    description: 'Guided full-body flexibility, posture alignment, stamina building, and core conditioning.',
    image: '/styles/stretching-fitness.jpg',
    details: {
      howPerformed:
        'A calm, structured movement session combining breath-guided mobility, full-body stretching, core activation, and light conditioning tailored to support both daily posture and dance.',
      whatYouLearn:
        'You will safely improve hamstring, hip, shoulder, and spine flexibility, strengthen your core, reduce stiffness from desk work, and build lasting stamina at a gentle pace.',
      bestFor:
        'Working professionals with stiff joints, dance beginners building foundational strength, and anyone seeking guided personal flexibility and wellness at home.',
    },
  },
  {
    id: 'expressions-stage-performance',
    title: 'Expressions & Stage Performance',
    description: 'Facial expressions (Abhinaya), camera presence, confidence, and stage command.',
    image: '/styles/expressions-stage.jpg',
    imageClass: 'object-[center_18%]',
    details: {
      howPerformed:
        'Great dancing goes beyond steps—it lives in the eyes, subtle smiles, head tilts, and emotional connection (Abhinaya) that captivate an audience or camera lens.',
      whatYouLearn:
        'Anshika coaches you on lyric interpretation, eye focus, natural facial expressions without overacting, camera angles, and overcoming stage fright in a supportive private setting.',
      bestFor:
        'Stage performers, reels and video creators, wedding soloists, and dancers who already know steps but want magnetic screen and stage presence.',
    },
  },
];

export const LEARNING_LEVELS = [
  {
    badge: 'BRAND NEW',
    title: 'Zero Experience Welcome',
    description:
      'Never danced before? We start with basic rhythm, posture, and simple steps in a judgment-free private space.',
    cardBg: 'bg-[#F3EFEA]',
    textColor: 'text-[#1A1A1A]',
    mutedColor: 'text-[#4A453F]',
    badgeClass: 'bg-[#1A1A1A]/8 text-[#1A1A1A] border border-[#1A1A1A]/15',
    accentColor: 'text-[#B85D3B]',
    stepNumber: '01',
  },
  {
    badge: 'BEGINNER',
    title: 'Foundations & Flow',
    description:
      'Know the basics? Build coordination, musicality, and full routines at a comfortable pace.',
    cardBg: 'bg-[#EAE0D5]',
    textColor: 'text-[#1A1A1A]',
    mutedColor: 'text-[#4A453F]',
    badgeClass: 'bg-[#B85D3B]/12 text-[#8F4326] border border-[#B85D3B]/25',
    accentColor: 'text-[#B85D3B]',
    stepNumber: '02',
  },
  {
    badge: 'INTERMEDIATE',
    title: 'Technique & Polish',
    description:
      'Ready to level up? Master cleaner footwork, transitions, expressions, and style-specific technique.',
    cardBg: 'bg-[#E2CFC3]',
    textColor: 'text-[#1A1A1A]',
    mutedColor: 'text-[#403732]',
    badgeClass: 'bg-[#1A1A1A]/10 text-[#1A1A1A] border border-[#1A1A1A]/20',
    accentColor: 'text-[#7B3920]',
    stepNumber: '03',
  },
  {
    badge: 'WEDDING & STAGE',
    title: 'Performance Ready',
    description:
      'Prepping for a Sangeet, event, or solo performance? Get custom choreography broken down step-by-step.',
    cardBg: 'bg-[#1E1E1E]',
    textColor: 'text-[#FAF8F5]',
    mutedColor: 'text-[#D6CFC5]',
    badgeClass: 'bg-[#C59B27]/15 text-[#E3BE52] border border-[#C59B27]/35',
    accentColor: 'text-[#C59B27]',
    stepNumber: '04',
  },
];

// Helper so adding .mp4/.webm files to PROOF_ITEMS automatically renders video controls & preview
export function isVideoProof(item) {
  if (!item) return false;
  if (item.type === 'video') return true;
  if (item.type === 'image') return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(item.src || '');
}

// Add or remove certificates, awards, photos (.jpg/.png/.webp), or clips (.mp4/.webm) below
export const PROOF_ITEMS = [
  {
    id: 'proof-1',
    src: '/proofs/proof-1.jpg',
    tag: 'Certificate',
    title: 'Certificate of Appreciation — NTPC GEM',
    caption: '1-month Girls Empowerment Program, NTPC Singrauli (July 2024).',
  },
  {
    id: 'proof-2',
    src: '/proofs/proof-2.jpg',
    tag: 'Award',
    title: 'Stage Recognition & Award Presentation',
    caption: 'Honored on stage for choreography and performance direction.',
  },
  {
    id: 'proof-3',
    src: '/proofs/proof-3.jpg',
    tag: 'Workshop Showcase',
    title: 'Girl Empowerment Mission — 2024',
    caption: 'NTPC Singrauli stage showcase with participating young students.',
  },
  {
    id: 'proof-4',
    src: '/proofs/proof-4.jpg',
    tag: 'Ceremony Proof',
    title: 'Balika Sashaktikaran Abhiyan — 2026',
    caption: 'Closing ceremony group showcase at NTPC Faridabad.',
  },
  {
    id: 'proof-5',
    src: '/proofs/proof-5.jpg',
    tag: 'Coaching In Action',
    title: 'Balika Sashaktikaran Abhiyan — 2023',
    caption: 'Leading synchronized group movement and rhythm training.',
  },
  {
    id: 'proof-6',
    src: '/proofs/proof-6.mp4',
    tag: 'Performance Clip',
    title: 'Live Stage Performance Proof — Clip 1',
    caption: 'Real stage choreography & movement clip by Anshika.',
  },
  {
    id: 'proof-7',
    src: '/proofs/proof-7.mp4',
    tag: 'Performance Clip',
    title: 'Live Choreography Showcase — Clip 2',
    caption: 'Real performance & rhythm execution proof video.',
  },
  {
    id: 'proof-8',
    src: '/proofs/proof-8.jpg',
    tag: 'Award & Honor',
    title: 'Trophy & Memento Presentation',
    caption: 'Felicitation memento honoring dance coaching & dedication.',
    imageClass: 'object-[center_20%]',
  },
  {
    id: 'proof-9',
    src: '/proofs/proof-9.jpg',
    tag: 'Student Mentoring',
    title: 'Coaching GEM Program Students',
    caption: 'Backstage and campus mentoring moments with young learners.',
    imageClass: 'object-[center_35%]',
  },
  {
    id: 'proof-10',
    src: '/proofs/proof-10.jpg',
    tag: 'Showcase Prep',
    title: 'Young Performers — Stage Readiness',
    caption: 'Preparing costumed student performers for their stage presentation.',
    imageClass: 'object-[center_22%]',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Beta 1, Greater Noida',
    format: 'Personal Home Visits',
    style: 'Bollywood & Fitness',
    quote:
      'I had two left feet and was nervous about joining a group class. Anshika comes home right on time, breaks every beat down patiently, and makes every hour feel effortless.',
  },
  {
    name: 'Rohan Verma',
    location: 'Alpha 2, Greater Noida',
    format: 'Wedding Choreography',
    style: 'Sangeet Couple & Solo',
    quote:
      'We booked Anshika three weeks before our Sangeet. She tailored custom steps around my stiff shoulders and made both of us look completely natural and stage-ready.',
  },
  {
    name: 'Sneha Kapoor',
    location: 'Online Student',
    format: 'Live Online Private Sessions',
    style: 'Contemporary & Belly Dance',
    quote:
      'Even over video, her camera framing and cueing are crystal clear. She spots tiny posture corrections immediately and adjusts the pace to how my energy feels that day.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Which areas in Greater Noida do you cover for home dance classes?',
    answer:
      'Anshika visits homes across Greater Noida, including Beta 1 & 2, Alpha 1 & 2, Gamma, Delta, Omega, and nearby residential sectors, with flexible morning and evening slots.',
  },
  {
    question: 'Can complete beginners with zero dance experience join?',
    answer:
      'Yes! Most students start as complete beginners. Every personal session begins with basic rhythm, posture, and simple steps taught patiently at your pace in a judgment-free space.',
  },
  {
    question: 'How do live online dance classes work?',
    answer:
      'Live private classes run over Zoom or Google Meet with clear camera framing for both hand movements and footwork, real-time posture and rhythm corrections, plus practice recap videos sent on WhatsApp after class.',
  },
  {
    question: 'How early should we book Wedding Sangeet choreography?',
    answer:
      'Booking 3 to 4 weeks before your wedding gives comfortable rehearsal time for solo, couple, or family routines. Fast-track crash courses are also available for closer wedding dates via home visits or online rehearsals.',
  },
  {
    question: 'How do I book a free trial or enquire about class fees?',
    answer:
      'Click any "Book a Free Trial" button or message Anshika directly on WhatsApp at 8957663306 (or call 9334730782) with your preferred dance style and whether you want home tutoring in Greater Noida or online sessions.',
  },
];
