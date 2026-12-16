export const CONTACT = {
  brandName: 'HOUSE OF KALAKRITI',
  instructorName: 'Anshika',
  phoneDisplay: '9334730782',
  phoneHref: 'tel:+919334730782',
  whatsappNumber: '919334730782',
  whatsappDisplay: '9334730782',
  whatsappHref: 'https://wa.me/919334730782',
  youtubeHref: 'https://youtube.com/@dancexanshika',
  youtubeHandle: '@dancexanshika',
};

export const TRIAL_STYLE_OPTIONS = [
  'Belly Dance',
  'Semi-Classical',
  'Bollywood',
  'Contemporary',
  'Zumba',
  'Freestyle',
  'Haryanvi & Folklore',
  'Stretching & Basic Fitness',
  'Expressions & Stage Performance',
  'Wedding & Sangeet Choreography (Online & Offline)',
  'Other',
];

export const PREFERRED_TIME_SLOTS = [
  'Weekday Evening',
  'Weekend Morning',
  'Weekend Evening',
];

export const LIVE_TRIAL_MESSAGE =
  "Hi House of Kalakriti! I'd like to book a live online dance trial class.";

export const LIVE_TRIAL_WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
  LIVE_TRIAL_MESSAGE
)}`;

export const MAX_TRIAL_FIELD_LENGTH = 80;

export function sanitizeTrialField(value, maxLength = MAX_TRIAL_FIELD_LENGTH) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>`\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function getStyleEnquiryWhatsAppUrl(styleTitle) {
  const text = `Hi House of Kalakriti! I'd like to book a live online trial class for ${styleTitle}.`;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getStyleModalWhatsAppUrl(styleTitle) {
  const text = `Hi House of Kalakriti! I'd like to book a live online ${styleTitle} trial class. Can you share available slots?`;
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
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Levels', href: '#levels' },
  { label: 'About & Gallery', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'book-trial',
    step: 'STEP 01',
    title: 'Book Your Trial',
    description: 'Choose a convenient time slot on WhatsApp.',
  },
  {
    id: 'personal-guidance',
    step: 'STEP 02',
    title: 'Get Personal Step-by-Step Guidance',
    description:
      'Live interactive feedback tailored to your pace and camera setup (no pre-recorded videos).',
  },
  {
    id: 'learn-from-home',
    step: 'STEP 03',
    title: 'Learn Comfortably From Home',
    description:
      'No commute, no crowded batches—just steady progress at your own pace.',
  },
];

export const DANCE_STYLES = [
  {
    id: 'belly-dance',
    title: 'Belly Dance',
    description:
      'Fluid isolations and graceful hip control taught live online for beginners, women, and all ages.',
    image: '/styles/belly-dance.webp',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Belly dance focuses on smooth, controlled body isolations—moving your hips, ribcage, and shoulders independently to Middle Eastern and fusion rhythms. Movements range from soft figure-eights to crisp shimmies and graceful arm waves.',
      whatYouLearn:
        'In live online sessions, Anshika guides you step-by-step through posture alignment, basic hip drops, chest lifts, shimmies, and gentle combinations so every movement feels natural without straining your lower back.',
      bestFor:
        'Beginners, women looking for joyful core toning and flexibility from home, and learners of all age groups wanting a graceful, confidence-boosting practice.',
    },
  },
  {
    id: 'semi-classical',
    title: 'Semi-Classical',
    description:
      'Graceful mudras and expressive storytelling in live online classes for kids, beginners, and women.',
    image: '/styles/semi-classical.webp',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Semi-classical blends the timeless elegance of Indian classical forms like Kathak and Bharatanatyam with accessible, lyrical choreography set to melodious Hindi and fusion songs.',
      whatYouLearn:
        'Over live video, you build clean hand mudras, graceful turns (chakkars), rhythmic footwork, soft wrist movements, and expressive eye and facial storytelling tailored to your pace.',
      bestFor:
        'Kids, teens, women, and beginners who love Indian music and want poise, grace, and cultural expression from home.',
    },
  },
  {
    id: 'zumba',
    title: 'Zumba',
    description:
      'High-energy live online dance fitness routines to build stamina at your own pace.',
    image: '/styles/zumba.webp',
    details: {
      howPerformed:
        'Zumba feels more like a dance party than a workout—combining upbeat Latin, Bollywood, and international rhythms with easy-to-follow cardio steps that keep your heart rate energized.',
      whatYouLearn:
        'Each live online session follows a structured warm-up, high-energy choreography blocks, and cool-down stretches paced around your personal energy and stamina.',
      bestFor:
        'Women, busy professionals, and beginners of all ages looking for an uplifting, no-commute cardio workout from home.',
    },
  },
  {
    id: 'contemporary',
    title: 'Contemporary',
    description:
      'Expressive breath-led movement and fluid transitions coached live online from home.',
    image: '/styles/contemporary.webp',
    details: {
      howPerformed:
        'Contemporary dance is fluid, grounded, and deeply expressive. It uses breath, momentum, smooth transitions, and artistic body lines to tell a story through movement.',
      whatYouLearn:
        'Anshika breaks down safe weight transfers, spirals, balance, and flowing routines over clear camera angles so you move seamlessly in your own space.',
      bestFor:
        'Kids, teens, and adults who connect emotionally with music and want mindful, expressive dance training at their own pace.',
    },
  },
  {
    id: 'bollywood',
    title: 'Bollywood',
    description:
      'Vibrant expressions and joyful choreography taught live online for kids, beginners, and all ages.',
    image: '/styles/bollywood.webp',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'Bollywood dance brings high energy, catchy hook steps, rhythmic grooves, and lively expressions together—drawing from Indian folk, classical, and modern commercial styles.',
      whatYouLearn:
        'In live interactive sessions, you learn how to catch beats effortlessly, coordinate arms and footwork cleanly, and complete full song routines with confidence.',
      bestFor:
        'Kids, complete beginners, women, and learners of all age groups who want to enjoy dancing to Hindi music from home.',
    },
  },
  {
    id: 'freestyle',
    title: 'Freestyle',
    description:
      'Unlock natural groove, rhythm, and confidence to any song in live online sessions.',
    image: '/styles/freestyle.webp',
    details: {
      howPerformed:
        'Freestyle is all about listening to the music and moving naturally in the moment—using rhythm, grooves, pauses, and personal style instead of memorizing fixed steps.',
      whatYouLearn:
        'You will master foundational grooves, timing, step transitions, and how to read beats and melodies live with your teacher so you can dance comfortably anytime.',
      bestFor:
        'Beginners who feel stiff on the floor, kids and adults wanting natural rhythm, and learners who want freedom at their own pace.',
    },
  },
  {
    id: 'haryanvi-folklore',
    title: 'Haryanvi & Folklore',
    description:
      'Energetic traditional folk footwork and vibrant storytelling in live online classes.',
    image: '/styles/haryanvi-folklore.webp',
    imageClass: 'object-center',
    details: {
      howPerformed:
        'Haryanvi and North Indian folk styles celebrate earthy energy, lively foot taps, spirited hops, rhythmic claps, and joyful cultural storytelling set to dholak and folk beats.',
      whatYouLearn:
        'In live personal coaching, you build folk stamina, authentic posture, crisp regional footwork, and lively stage energy step by step from home.',
      bestFor:
        'Kids, women, cultural performers, and anyone across all age groups wanting spirited, high-energy traditional routines.',
    },
  },
  {
    id: 'stretching-basic-fitness',
    title: 'Stretching & Basic Fitness',
    description:
      'Guided full-body flexibility, posture alignment, and core conditioning live online.',
    image: '/styles/stretching-fitness.webp',
    details: {
      howPerformed:
        'A calm, structured live movement session combining breath-guided mobility, full-body stretching, core activation, and light conditioning to support daily posture and dance.',
      whatYouLearn:
        'You will safely improve hamstring, hip, shoulder, and spine flexibility, strengthen your core, reduce stiffness, and build lasting stamina at a gentle pace.',
      bestFor:
        'Working professionals, women, beginners building foundational strength, and all age groups seeking guided flexibility from home.',
    },
  },
  {
    id: 'expressions-stage-performance',
    title: 'Expressions & Stage Performance',
    description:
      'Facial expressions (Abhinaya), camera presence, and stage confidence taught live online.',
    image: '/styles/expressions-stage.webp',
    imageClass: 'object-[center_18%]',
    details: {
      howPerformed:
        'Great dancing goes beyond steps—it lives in the eyes, subtle smiles, head tilts, and emotional connection (Abhinaya) that captivate an audience or camera lens.',
      whatYouLearn:
        'Anshika coaches you live on lyric interpretation, eye focus, natural facial expressions, camera framing, and overcoming shyness in a supportive setting.',
      bestFor:
        'Kids, stage performers, video creators, and beginners who know basic steps and want magnetic screen and stage presence.',
    },
  },
  {
    id: 'wedding-sangeet-choreography',
    title: 'Wedding & Sangeet Choreography',
    description:
      'Online & offline choreography for full sangeet events or individual bride, groom, couple, family & friends routines.',
    image: '/styles/wedding.webp',
    imageClass: 'object-top',
    details: {
      howPerformed:
        'We offer both live online and offline on-site wedding & sangeet choreography. Book full-event sangeet production or individual routines—including bride entry, groom entry, couple dance, family group performances, and friends or bridesmaids acts—blending Bollywood, folk, and semi-classical moves tailored to every performer.',
      whatYouLearn:
        'Rehearse live online via Zoom/Google Meet from anywhere worldwide, or schedule offline on-site sessions across Delhi NCR and India. Every package covers custom song curation, audio mixing, simplified steps for non-dancers, and clear stage formation cues.',
      bestFor:
        'Brides, grooms, couples, families, friends/bridesmaids groups, and NRI wedding parties seeking either complete sangeet event choreography or polished individual performances—online or on-site.',
    },
  },
];

export const LEARNING_LEVELS = [
  {
    badge: 'BRAND NEW',
    title: 'Zero Experience Welcome',
    description:
      'Never danced before? We start with basic rhythm, posture, and simple steps in a judgment-free live online space.',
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
      'Know the basics? Build coordination, musicality, and full routines at a comfortable pace from home.',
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
      'Ready to level up? Master cleaner footwork, transitions, expressions, and style-specific technique live.',
    cardBg: 'bg-[#E2CFC3]',
    textColor: 'text-[#1A1A1A]',
    mutedColor: 'text-[#403732]',
    badgeClass: 'bg-[#1A1A1A]/10 text-[#1A1A1A] border border-[#1A1A1A]/20',
    accentColor: 'text-[#7B3920]',
    stepNumber: '03',
  },
  {
    badge: 'STAGE & PERFORMANCE',
    title: 'Confidence & Presence',
    description:
      'Preparing for a showcase, cultural event, or solo reel? Polish custom routines and stage expressions step-by-step.',
    cardBg: 'bg-[#181613]',
    textColor: 'text-[#FAF8F5]',
    mutedColor: 'text-[#D6CFC5]',
    badgeClass: 'bg-[#C59B27]/15 text-[#E3BE52] border border-[#C59B27]/35',
    accentColor: 'text-[#C59B27]',
    stepNumber: '04',
  },
];

export function isVideoProof(item) {
  if (!item) return false;
  if (item.type === 'video') return true;
  if (item.type === 'image') return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(item.src || '');
}

export const PROOF_ITEMS = [
  {
    id: 'proof-1',
    src: '/proofs/proof-1.webp',
    tag: 'Certificate',
    title: 'Certificate of Appreciation — NTPC GEM',
    caption: '1-month Girls Empowerment Program, NTPC Singrauli (July 2024).',
  },
  {
    id: 'proof-2',
    src: '/proofs/proof-2.webp',
    tag: 'Award',
    title: 'Stage Recognition & Award Presentation',
    caption: 'Honored on stage for choreography and performance direction.',
  },
  {
    id: 'proof-3',
    src: '/proofs/proof-3.webp',
    tag: 'Workshop Highlight',
    title: 'Girl Empowerment Mission — 2024',
    caption: 'NTPC Singrauli stage showcase with participating young students.',
  },
  {
    id: 'proof-4',
    src: '/proofs/proof-4.webp',
    tag: 'Stage Showcase',
    title: 'Balika Sashaktikaran Abhiyan — 2026',
    caption: 'Closing ceremony group showcase at NTPC Faridabad.',
  },
  {
    id: 'proof-5',
    src: '/proofs/proof-5.webp',
    tag: 'Coaching In Action',
    title: 'Balika Sashaktikaran Abhiyan — 2023',
    caption: 'Leading synchronized group movement and rhythm training.',
  },
  {
    id: 'proof-6',
    src: '/proofs/proof-6.mp4',
    tag: 'Performance Clip',
    title: 'Live Stage Choreography — Clip 1',
    caption: 'Stage performance & choreography led by Anshika.',
  },
  {
    id: 'proof-7',
    src: '/proofs/proof-7.mp4',
    tag: 'Performance Clip',
    title: 'Workshop Movement & Rhythm — Clip 2',
    caption: 'Live group choreography & expression coaching by Anshika.',
  },
  {
    id: 'proof-8',
    src: '/proofs/proof-8.webp',
    tag: 'Award & Honor',
    title: 'Trophy & Memento Presentation',
    caption: 'Felicitation memento honoring dance coaching & dedication.',
    imageClass: 'object-[center_20%]',
  },
  {
    id: 'proof-9',
    src: '/proofs/proof-9.webp',
    tag: 'Student Mentoring',
    title: 'Coaching GEM Program Students',
    caption: 'Backstage and campus mentoring moments with young learners.',
    imageClass: 'object-[center_35%]',
  },
  {
    id: 'proof-10',
    src: '/proofs/proof-10.webp',
    tag: 'Showcase Prep',
    title: 'Young Performers — Stage Readiness',
    caption: 'Preparing costumed student performers for their stage presentation.',
    imageClass: 'object-[center_22%]',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Live Online Student • Beginner',
    format: 'Live Online Coaching',
    style: 'Bollywood & Fitness',
    quote:
      'I had two left feet and was nervous about joining a crowded batch. Anshika teaches live from home with so much patience, breaks every beat down clearly, and makes every session effortless.',
  },
  {
    name: 'Rohan Verma',
    location: 'Parent of 9-Year-Old Student',
    format: 'Kids Live Online',
    style: 'Freestyle & Semi-Classical',
    quote:
      'My daughter looks forward to every evening Zoom session. Anshika keeps the class joyful, corrects posture in real time, and adjusts the pace so kids learn confidently from home.',
  },
  {
    name: 'Sneha Kapoor',
    location: 'Live Online Student • Women’s Batch',
    format: 'Personal Live Online',
    style: 'Contemporary & Belly Dance',
    quote:
      'Even over video, her camera framing and cueing are crystal clear. She spots tiny posture corrections immediately and adapts every session to my energy and weekend schedule.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How do live online dance classes work?',
    answer:
      'Classes are conducted live on Zoom or Google Meet with your personal instructor. You get real-time feedback on posture, steps, and rhythm—never pre-recorded videos.',
  },
  {
    question: 'Can complete beginners with zero dance experience join?',
    answer:
      'Yes! Our sessions are designed for complete beginners, kids, women, and all age groups. Every step is broken down slowly at your own comfortable pace.',
  },
  {
    question: 'Which dance styles can I learn online?',
    answer:
      'You can learn 9 regular live online styles—Belly Dance, Semi-Classical, Bollywood, Contemporary, Zumba, Freestyle, Haryanvi & Folklore, Stretching & Basic Fitness, and Expressions & Stage Performance—plus online & offline Wedding & Sangeet Choreography tailored to your goals.',
  },
  {
    question: 'How does Wedding & Sangeet Choreography work?',
    answer:
      'You can book either the entire sangeet event or separate individual performances—such as a bride entry, groom entry, couple dance, family group dance, or friends/bridesmaids act—either live online over Zoom/Google Meet or offline on-site. Message us on WhatsApp to share your songs and event dates.',
  },
  {
    question: 'What do I need at home to attend a class?',
    answer:
      'Just a smartphone, tablet, or laptop with a stable internet connection, a camera angle where your full movement is visible, and a small clear space to move comfortably.',
  },
  {
    question: 'How do I book my trial class and check class timings?',
    answer:
      "Click any 'Book Your Trial' button or fill out the quick form below to message us on WhatsApp. We offer flexible evening and weekend slots.",
  },
];
