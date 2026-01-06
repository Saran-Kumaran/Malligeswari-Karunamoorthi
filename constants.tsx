
import { Service, VisionItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'numerology',
    title: 'NUMEROLOGY',
    description: 'Decoding the vibrational language of numbers to reveal your destiny.',
    fullContent: 'Numerology is the ancient study of the numerical value of letters in words, names, and ideas. We explore your Birth Path, Soul Urge, and Destiny numbers to provide a comprehensive map of your life’s purpose and timing.',
    imageUrl: 'https://images.unsplash.com/photo-1636955860106-9eb89e576026?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Clarity on your life's true purpose and destiny path.",
      "Understanding of personal yearly and monthly energy cycles.",
      "Insight into relationship compatibility and challenges.",
      "Identification of lucky numbers and dates for major decisions."
    ],
    requirements: [
      "Provide your full birth name as recorded on your birth certificate.",
      "Provide your exact date of birth.",
      "Come with specific questions regarding career or relationships.",
      "Have a notebook ready for recording key insights."
    ]
  },
  {
    id: 'signature-analysis',
    title: 'SIGNATURE ANALYSIS',
    description: 'Unveiling personality traits and subconscious patterns through your script.',
    fullContent: 'Your signature is a projection of your public personality. By analyzing the strokes and flow, we identify limiting beliefs and suggest modifications to align your signature with your success energy.',
    imageUrl: 'https://images.unsplash.com/photo-1555601568-c9e6f328489b?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Discovery of subconscious blocks hindering success.",
      "A redesigned signature to attract abundance and confidence.",
      "Alignment of your public image with your inner potential.",
      "Correction of negative traits like hesitation or lack of focus."
    ],
    requirements: [
      "Submit 3 samples of your current signature on unlined paper.",
      "Use a black or blue ink pen for the samples.",
      "Briefly describe your current professional goals.",
      "Be open to practicing your new signature daily for 21 days."
    ]
  },
  {
    id: 'vastushastra',
    title: 'VASTUSHASTRA',
    description: 'Ancient architectural wisdom for harmonizing your living space.',
    fullContent: 'Vastushastra integrates architecture with nature and the ancient beliefs utilizing perfect geometric patterns and directional alignments. We guide you in creating environments that support health, wealth, and spiritual peace.',
    imageUrl: 'https://images.unsplash.com/photo-1592345279419-95a1702b88a8?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Harmonization of the five elements within your home or office.",
      "Removal of geopathic stress lines affecting health.",
      "Enhanced flow of wealth and opportunities.",
      "Restoration of peace and reduction of family conflicts."
    ],
    requirements: [
      "A rough floor plan or architectural drawing of the space.",
      "Compass directions marked on the plan (North orientation).",
      "List of current problems faced by occupants.",
      "Photographs of the main entrance and master bedroom."
    ]
  },
  {
    id: 'dowsing',
    title: 'DOWSING',
    description: 'Locating energy currents and answering life questions using pendulums.',
    fullContent: 'Dowsing is a type of divination employed in attempts to locate ground water, buried metals or ores, gemstones, oil, gravesites, and many other objects and materials. We use these tools to clear energy blockages in your field.',
    imageUrl: 'https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Immediate answers to Yes/No life questions.",
      "Detection of energy blockages in chakras.",
      "Identification of suitable foods or supplements for your body.",
      "Clearing of negative energy from objects or crystals."
    ],
    requirements: [
      "Prepare a list of specific, clear questions.",
      "Ensure you are well-hydrated before the session.",
      "Be in a calm, open state of mind.",
      "Bring any objects you wish to have checked for energy."
    ]
  },
  {
    id: 'crystal-therapy',
    title: 'CRYSTAL THERAPY',
    description: 'Harnessing the mineral kingdom for deep energetic healing.',
    fullContent: 'Crystals act as conduits for healing — allowing positive, healing energy to flow into the body as negative, disease-causing energy flows out. Each session is tailored to your specific chakra needs.',
    imageUrl: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Rebalancing of the seven major chakras.",
      "Deep relaxation and stress reduction.",
      "Release of emotional trauma stored in the body.",
      "Amplification of personal intentions and manifestation power."
    ],
    requirements: [
      "Wear comfortable, loose clothing (natural fibers preferred).",
      "Avoid heavy meals 2 hours before the session.",
      "Set a clear intention for what you wish to heal.",
      "Remove metal jewelry during the session."
    ]
  },
  {
    id: 'rudraksha-therapy',
    title: 'RUDRAKSHA THERAPY',
    description: 'Spiritual empowerment through sacred seeds of divine protection.',
    fullContent: 'Rudraksha beads are known for their healing properties and spiritual significance. We provide guidance on selecting the right Mukhi beads to balance your bio-rhythms and protect your aura.',
    imageUrl: 'https://images.unsplash.com/photo-1614035651471-ef6e17f5e79c?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Selection of the perfect Mukhi bead for your planetary chart.",
      "Protection from negative energies and psychic attacks.",
      "Stabilization of blood pressure and anxiety.",
      "Enhanced focus during meditation and spiritual practice."
    ],
    requirements: [
      "Provide birth details (Date, Time, Place) for planetary analysis.",
      "Be willing to wear the bead continuously as prescribed.",
      "Respect the sanctity of the Rudraksha (dietary guidelines may apply).",
      "Openness to the Shiva consciousness."
    ]
  },
  {
    id: 'dragon-energy',
    title: 'DRAGON ENERGY',
    description: 'Connecting with elemental dragon guardians for courage and power.',
    fullContent: 'Invoke the primordial energy of the Dragons. This powerful modality focuses on burning through stagnant energy and reclaiming your personal power and ancestral wisdom.',
    imageUrl: 'https://images.unsplash.com/photo-1610427382218-a89a0710609b?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Activation of dormant inner power and confidence.",
      "Clearing of deep-seated ancestral karma.",
      "Connection with your personal Dragon guardian.",
      "Rapid transformation of stagnant life situations."
    ],
    requirements: [
      "A brave heart willing to face inner shadows.",
      "Hydrate well to handle high-frequency energy.",
      "Quiet space where you can visualize without interruption.",
      "Grounding food (root vegetables) recommended after session."
    ]
  },
  {
    id: 'sound-healing',
    title: 'SOUND HEALING',
    description: 'Vibrational recalibration using celestial tones and frequencies.',
    fullContent: 'Experience deep cellular relaxation through Tibetan singing bowls, gongs, and tuning forks. These frequencies bypass the analytical mind to heal at a fundamental level.',
    imageUrl: 'https://images.unsplash.com/photo-1593026046429-1582e3b23555?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Deep state of Theta brainwave relaxation.",
      "Relief from chronic pain and tension.",
      "Synchronization of brain hemispheres.",
      "Release of suppressed emotions."
    ],
    requirements: [
      "Wear comfortable clothing suitable for lying down.",
      "Eye mask recommended (provided, or bring your own).",
      "Avoid caffeine before the session.",
      "Allow time for rest immediately after the session."
    ]
  },
  {
    id: 'psychosymbology',
    title: 'PSYCHOSYMBOLOGY',
    description: 'Exploring the language of symbols within the subconscious mind.',
    fullContent: 'Every symbol holds a universe of meaning. We explore the archetypes and symbols manifesting in your life to help you understand hidden psychological dynamics and soul contracts.',
    imageUrl: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Understanding of recurring dreams and symbols.",
      "Unlocking of subconscious messages.",
      "Communication with the deeper self.",
      "Resolution of internal conflicts through symbolic work."
    ],
    requirements: [
      "Bring a dream journal if you have one.",
      "List of recurring numbers, animals, or symbols you see.",
      "Open mind to metaphorical thinking.",
      "Willingness to explore shadow aspects."
    ]
  },
  {
    id: 'money-reiki',
    title: 'MONEY REIKI GRANDMASTER',
    description: 'Clearing financial blockages and aligning with prosperity consciousness.',
    fullContent: 'Money Reiki specifically handles the spiritual energy of money. It helps clear away negative energy surrounding money and installs new positive financial imprints.',
    imageUrl: 'https://images.unsplash.com/photo-1561025700-0e104b2c0db3?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Removal of energetic blockages to wealth.",
      "Shift from scarcity mindset to abundance mindset.",
      "Healing of financial trauma or past failures.",
      "Activation of the 'Money Magnet' aura."
    ],
    requirements: [
      "List of current financial goals.",
      "Identification of your biggest fear regarding money.",
      "A specific banknote or coin to be energized.",
      "Commitment to take practical action alongside energy work."
    ]
  },
  {
    id: 'yoga-instruction',
    title: 'GENERAL YOGA INSTRUCTION',
    description: 'Uniting breath, body, and spirit through mindful asana practice.',
    fullContent: 'Customized Hatha and Vinyasa practices designed for all levels. Focus on alignment, pranayama, and achieving state of dhyana (meditation) within movement.',
    imageUrl: 'https://images.unsplash.com/photo-1599447421405-0753f5d16274?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Improved flexibility and physical strength.",
      "Better posture and spinal health.",
      "Mastery of breath control (Pranayama).",
      "Mental clarity and stress reduction."
    ],
    requirements: [
      "Yoga mat and comfortable athletic wear.",
      "Empty stomach (no food 2 hours prior).",
      "Inform instructor of any injuries.",
      "Water bottle for hydration."
    ]
  },
  {
    id: 'pregnancy-yoga',
    title: 'PREGNANCY INSTRUCTION',
    description: 'Supportive movement and meditation for the sacred journey of motherhood.',
    fullContent: 'Safe and gentle yoga designed to nurture both mother and child. Focus on pelvic health, breath control for birth, and connecting with the incoming soul.',
    imageUrl: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Relief from common pregnancy discomforts (back pain, swelling).",
      "Preparation of the pelvic floor for labor.",
      "Deep bonding with the baby.",
      "Anxiety reduction and emotional balance."
    ],
    requirements: [
      "Medical clearance from your doctor.",
      "Yoga mat and supportive cushions/bolsters.",
      "Comfortable, non-restrictive clothing.",
      "Water and a light snack if needed."
    ]
  },
  {
    id: 'reiki-healer',
    title: 'REIKI HEALER',
    description: 'Universal life force channeling for physical and emotional relief.',
    fullContent: 'A hands-on or distant healing technique where a practitioner channels energy into the patient to activate the natural healing processes and restore well-being.',
    imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Acceleration of the body's self-healing abilities.",
      "Reduction of pain and inflammation.",
      "Emotional release and balance.",
      "Deep sense of peace and security."
    ],
    requirements: [
      "Comfortable clothing.",
      "Willingness to receive energy.",
      "Quiet environment (for distance sessions).",
      "Hydration before and after the session."
    ]
  },
  {
    id: 'reiki-grandmaster',
    title: 'REIKI GRANDMASTER',
    description: 'Master-level energy attunements and deep spiritual lineage work.',
    fullContent: 'Advanced energy work involving ancient symbols and high-frequency attunements. This session is for those seeking a total spiritual overhaul and deep connection to the Reiki source.',
    imageUrl: 'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Attunement to Master level symbols.",
      "Ability to heal past and future timelines.",
      "Deep spiritual awakening and lineage connection.",
      "Massive expansion of the auric field."
    ],
    requirements: [
      "Previous Reiki experience recommended but not required.",
      "3-day purification (clean diet) prior to session.",
      "White clothing recommended.",
      "Commitment to 21-day self-healing practice post-session."
    ]
  },
  {
    id: 'angel-messenger',
    title: 'ANGEL MESSENGER',
    description: 'Direct communication with angelic realms for guidance and comfort.',
    fullContent: 'Receive messages from your guardian angels and the archangels. This session provides celestial clarity and a sense of profound peace and safety.',
    imageUrl: 'https://images.unsplash.com/photo-1618228394464-92750e334a1d?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Messages from your Guardian Angels.",
      "Guidance on your life path and decisions.",
      "Comfort during times of grief or loneliness.",
      "Identification of signs angels send you."
    ],
    requirements: [
      "Open heart and mind.",
      "Specific questions you wish to ask the angels.",
      "A quiet space free from distractions.",
      "Tissue (sessions can be emotional)."
    ]
  },
  {
    id: 'tarot-reader',
    title: 'TAROT CARD READER',
    description: 'Intuitive mapping of your current energy and potential futures.',
    fullContent: 'Using the traditional 78-card deck, we explore your past, present, and the most likely future path based on your current vibrational state.',
    imageUrl: 'https://images.unsplash.com/photo-1620023429380-6ee57a8767e3?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Clarity on complex situations.",
      "Prediction of likely future outcomes.",
      "Insight into others' feelings or intentions.",
      "Empowerment to change your path."
    ],
    requirements: [
      "Prepare open-ended questions (avoid Yes/No).",
      "Be open to the truth, even if unexpected.",
      "Center yourself before the reading.",
      "Take notes or record the session."
    ]
  },
  {
    id: 'akashic-reading',
    title: 'AKASHIC READING',
    description: 'Accessing the cosmic library of your soul’s entire history.',
    fullContent: 'The Akashic Records are a compendium of all human events, thoughts, words, emotions, and intent ever to have occurred. We open your records to find answers to soul-level questions.',
    imageUrl: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Discovery of your Soul's origin and purpose.",
      "Understanding of karmic patterns and lessons.",
      "Healing of past life vows or contracts.",
      "Validation of your intuition and gifts."
    ],
    requirements: [
      "Permission to access your records (verbal).",
      "Full legal name.",
      "List of deep life questions.",
      "No alcohol 24 hours prior."
    ]
  },
  {
    id: 'past-life-regression',
    title: 'PAST LIFE REGRESSION',
    description: 'Journeying into previous incarnations to heal present blockages.',
    fullContent: 'A deep meditative journey into your previous lives. Identify karmic loops, soul contracts, and carry-over skills from other times and places.',
    imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Resolution of unexplained phobias or pains.",
      "Understanding of deep connections with certain people.",
      "Retrieval of talents from past lives.",
      "Peace regarding death and the soul's journey."
    ],
    requirements: [
      "Ability to relax and visualize.",
      "Quiet, comfortable environment where you won't be disturbed.",
      "Headphones (for online sessions).",
      "Time to integrate the experience afterwards."
    ]
  },
  {
    id: 'lema-fera',
    title: 'LEMA FERA',
    description: 'Powerful Buddhist healing technique for rapid energy clearing.',
    fullContent: 'Lama Fera is an ancient and extremely fast healing technique used by Buddhist monks. It involves a set of specific symbols to remove evil eye, black magic, and deep chronic ailments.',
    imageUrl: 'https://images.unsplash.com/photo-1625464190808-140232fb554a?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Removal of negative energy, entities, or black magic.",
      "Clearing of space (home/office) from negativity.",
      "Rapid relief from chronic depression or anxiety.",
      "Balancing of chemical imbalances in the body."
    ],
    requirements: [
      "Wear a maroon or red colored cloth/robe if possible.",
      "Do not wear any leather items or jewelry.",
      "Prepare a dedicated space for the ritual.",
      "Absolute faith in the process."
    ]
  },
  {
    id: 'prasannam',
    title: 'PRASANNAM',
    description: 'Spiritual diagnostic method for identifying root causes of problems.',
    fullContent: 'Prasannam is a deep intuitive process to find the "Prashna" or the question that needs answering. It reveals the unseen obstacles preventing your growth.',
    imageUrl: 'https://images.unsplash.com/photo-1602324911850-848e02613d29?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Identification of the root spiritual cause of a problem.",
      "Remedies for specific obstacles.",
      "Timing for when a problem will be resolved.",
      "Clarity on divine will regarding a situation."
    ],
    requirements: [
      "Focus on a single, burning problem.",
      "Offer a small fruit or flower during the session (symbolic).",
      "Be present at the exact scheduled time.",
      "Openness to perform suggested remedies."
    ]
  },
  {
    id: 'yantra-writing',
    title: 'YANTRA WRITING',
    description: 'Sacred geometry drawing for manifesting specific energetic goals.',
    fullContent: 'Learn and create your own Yantras — visual mantras that hold specific cosmic frequencies. Perfect for stabilizing planetary influences in your birth chart.',
    imageUrl: 'https://images.unsplash.com/photo-1625206253775-4309e33887c3?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Creation of a personal power talisman.",
      "Enhanced concentration and meditation focus.",
      "Manifestation of specific goals (wealth, love, protection).",
      "Harmonization of planetary doshas."
    ],
    requirements: [
      "Drawing materials (paper, ruler, compass, pens).",
      "Specific ink colors (usually red, gold, or black).",
      "Patience and precision.",
      "A clean, sanctified workspace."
    ]
  },
  {
    id: 'divinations',
    title: 'DIVINATIONS (Tarot & Scanner)',
    description: 'Dual-layered insight using cards and advanced geophysical scanners.',
    fullContent: 'A high-tech approach to spirituality. We combine the intuitive wisdom of Tarot with the precision of Geophysical scanners to identify exact energy leaks in your aura or environment.',
    imageUrl: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "Visual map of your aura's weak points.",
      "Scientific validation of intuitive feelings.",
      "Comprehensive report on environmental energy.",
      "Holistic strategy for energy repair."
    ],
    requirements: [
      "Submit a recent full-body photograph.",
      "Floor plan of the property (for environmental scan).",
      "List of physical symptoms.",
      "Openness to both science and spirituality."
    ]
  },
  {
    id: 'life-architecture',
    title: 'INTUITIVE & LIFE ARCHITECTURE',
    description: 'Co-designing your future based on soul alignment and cosmic flow.',
    fullContent: 'The ultimate coaching experience. We rebuild your life structure from the ground up, ensuring every brick is laid in alignment with your highest self and universal laws.',
    imageUrl: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=800',
    outcomes: [
      "A complete 'Life Blueprint' aligned with your soul.",
      "Daily routines that support high vibration.",
      "Career strategy based on spiritual gifts.",
      "Sustainable joy and fulfillment."
    ],
    requirements: [
      "Commitment to a 3-6 month process.",
      "Willingness to change habits.",
      "Journaling practice.",
      "Honesty about current life dissatisfaction."
    ]
  }
];

export const VISION_ITEMS: VisionItem[] = [
  {
    id: 1,
    title: 'Divine Awakening',
    content: 'To awaken the divine energy within every individual and guide them towards a life of harmony, abundance, and spiritual strength.',
    icon: '✨'
  },
  {
    id: 2,
    title: 'Universal Resonance',
    content: 'To connect humanity with universal cosmic vibrations through authentic and powerful holistic healing techniques.',
    icon: '🌌'
  },
  {
    id: 3,
    title: 'Conscious Humanity',
    content: 'To build a conscious world where people understand their soul purpose and live with clarity and awareness.',
    icon: '🌍'
  },
  {
    id: 4,
    title: 'Infinite Transformation',
    content: 'To inspire continuous inner transformation, promoting healing, self-discovery, and spiritual evolution for all.',
    icon: '🧘'
  }
];
