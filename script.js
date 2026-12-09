// Invitation template catalog across every family occasion and celebration.
const templates = [
  {
    slug: "temple-archway",
    name: "Temple Archway",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "SIGNATURE · HERITAGE · JAIPUR",
    eyebrow: "SHUBH VIVAH",
    couple: "Aarav & Meera",
    date: "14 NOV 2026",
    isoDate: "2026-11-14T19:00:00",
    venue: "Rambagh Palace, Jaipur",
    ritual: "doors",
    ritualLabel: "Ring Bell & Enter Temple Doors",
    blessing: "|| श्री गणेशाय नमः ||",
    accent: "#8f2438",
    surface: "linear-gradient(165deg, #fff9ee 0%, #f7e4c6 100%)",
    ink: "#4a1726",
    gold: "#b9823a",
    image: "",
    note: "Sacred mandap arches, brass bells, and heirloom Jaipur hospitality—crafted like a royal printed invitation.",
    events: [
      { id: "haldi", name: "Haldi & Choora", time: "13 Nov · 10:30 AM", place: "Surya Courtyard", desc: "Turmeric, marigold petals, and dholki mornings in the sun.", dress: "Marigold Yellow" },
      { id: "mehendi", name: "Mehendi Rasam", time: "13 Nov · 3:30 PM", place: "Fountain Verandah", desc: "Henna artists, chai counters, and folk melodies.", dress: "Emerald & Lime" },
      { id: "sangeet", name: "Royal Sangeet", time: "13 Nov · 7:30 PM", place: "Darbar Hall", desc: "Choreographed family dances beneath crystal chandeliers.", dress: "Festive Indian" },
      { id: "pheras", name: "Baraat & Pheras", time: "14 Nov · 7:00 PM", place: "Rambagh Palace Lawns", desc: "Vintage ghodi, varmala under temple arches, and sacred pheras.", dress: "Heritage Silk" },
      { id: "reception", name: "Ashirwad Reception", time: "14 Nov · 9:30 PM", place: "Mughal Terrace", desc: "Dinner, warm blessings, and portraits with the newlyweds.", dress: "Regal Pastel" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "मंदिर के स्वर्ण द्वार, शुभ घंटी, और शाही राजस्थानी आतिथ्य के साथ एक संपूर्ण डिजिटल निमंत्रण।",
      ritualLabel: "मंदिर की घंटी बजाकर प्रवेश करें",
      events: [
        { id: "haldi", name: "हल्दी एवं चूड़ा", time: "13 नवम्बर · सुबह 10:30", place: "सूर्य आंगन लॉन", desc: "हल्दी की रस्म, गेंदे के फूल और ढोलक के मीठे गीत।", dress: "पीला परिधान" },
        { id: "mehendi", name: "मेहंदी उत्सव", time: "13 नवम्बर · दोपहर 3:30", place: "फाउंटेन बरामदा", desc: "सजी मेहंदी, राजस्थानी लोकगीत और कुल्हड़ चाय।", dress: "हरा और मेहंदी रंग" },
        { id: "sangeet", name: "शाही संगीत संध्या", time: "13 नवम्बर · शाम 7:30", place: "दरबार हॉल", desc: "परिवार के नृत्य और सुरमई शाम।", dress: "उत्सवी परिधान" },
        { id: "pheras", name: "बारात एवं शुभ फेरे", time: "14 नवम्बर · शाम 7:00", place: "रामबाग पैलेस लॉन", desc: "शाही बारात स्वागत, वरमाला और पावन सप्तपदी।", dress: "पारंपरिक रेशमी" },
        { id: "reception", name: "आशीर्वाद एवं प्रीतिभोज", time: "14 नवम्बर · रात्रि 9:30", place: "मुगल टेरेस", desc: "वर-वधू को स्नेहपूर्ण आशीर्वाद व शाही भोज।", dress: "रॉयल पेस्टल" }
      ]
    }
  },
  {
    slug: "marigold-arch",
    name: "Marigold Arch",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "HALDI · FESTIVE · UDAIPUR",
    eyebrow: "SHUBH VIVAH",
    couple: "Kabir & Diya",
    date: "22 NOV 2026",
    isoDate: "2026-11-22T18:30:00",
    venue: "Jagmandir Island, Udaipur",
    ritual: "envelope",
    ritualLabel: "Tap to unseal marigold envelope",
    blessing: "|| वक्रतुण्ड महाकाय ||",
    accent: "#b45309",
    surface: "linear-gradient(165deg, #fff9ec 0%, #fae3b4 100%)",
    ink: "#4a2511",
    gold: "#c67d1e",
    image: "",
    note: "A sunlit celebration wrapped in marigolds.",
    events: [
      { id: "haldi", name: "Phoolon ki Haldi", time: "21 Nov · 11:00 AM", place: "Lake Terrace", dress: "Sunlit Yellow" },
      { id: "mehendi", name: "Mehendi Carnival", time: "21 Nov · 4:00 PM", place: "Courtyard Garden", dress: "Lime & Coral" },
      { id: "pheras", name: "Varmala & Pheras", time: "22 Nov · 6:30 PM", place: "Jagmandir Island", dress: "Royal Traditional" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "गेंदे के फूलों और खुशियों से सजी शादी।",
      ritualLabel: "निमंत्रण लिफाफा खोलें",
      events: [
        { id: "haldi", name: "फूलों की हल्दी", time: "21 नवम्बर · सुबह 11:00", place: "लेक टेरेस", dress: "पीला" },
        { id: "mehendi", name: "मेहंदी उत्सव", time: "21 नवम्बर · शाम 4:00", place: "गार्डन लॉन", dress: "हरा और कोरल" },
        { id: "pheras", name: "वरमाला एवं फेरे", time: "22 नवम्बर · शाम 6:30", place: "जगमंदिर पैलेस", dress: "शाही पारंपरिक" }
      ]
    }
  },
  {
    slug: "coastal-bloom",
    name: "Coastal Bloom Elegance",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "BOTANICAL · COASTAL · GOA",
    eyebrow: "WEDDING INVITATION",
    couple: "Rohan & Ananya",
    date: "05 DEC 2026",
    isoDate: "2026-12-05T17:00:00",
    venue: "Taj Fort Aguada, Goa",
    ritual: "envelope",
    ritualLabel: "Tap to open botanical seal",
    blessing: "With the blessings of our families",
    accent: "#2d5f5d",
    surface: "linear-gradient(165deg, #f9fbf9 0%, #e5efe9 100%)",
    ink: "#1f3c3b",
    gold: "#b38756",
    image: "",
    note: "Salt air, soft blooms, and sacred vows.",
    events: [
      { id: "mehendi", name: "Sundowner Mehendi", time: "04 Dec · 4:30 PM", place: "Seafront Lawn", dress: "Pastel Resort" },
      { id: "pheras", name: "Sunset Vows", time: "05 Dec · 5:00 PM", place: "Aguada Cliff", dress: "Ivory & Sage" },
      { id: "reception", name: "Beachside Dinner", time: "05 Dec · 8:30 PM", place: "Pavilion Deck", dress: "Evening Elegance" }
    ],
    hi: {
      eyebrow: "विवाह निमंत्रण",
      note: "समंदर की लहरों और परिवार के आशीर्वाद के संग।",
      ritualLabel: "निमंत्रण खोलने के लिए टैप करें",
      events: [
        { id: "mehendi", name: "सनडाउनर मेहंदी", time: "04 दिसम्बर · शाम 4:30", place: "सीफ्रंट लॉन", dress: "पेस्टल" },
        { id: "pheras", name: "सूर्यास्त फेरे", time: "05 दिसम्बर · शाम 5:00", place: "अगुआड़ा क्लिफ", dress: "आइवरी" },
        { id: "reception", name: "प्रीतिभोज", time: "05 दिसम्बर · रात 8:30", place: "पैवेलियन डेक", dress: "औपचारिक" }
      ]
    }
  },
  {
    slug: "royal-mandap",
    name: "Royal Mandap Elegance",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "PALACE · MANDAP · JODHPUR",
    eyebrow: "SHUBH VIVAH",
    couple: "Vikramaditya & Tara",
    date: "12 DEC 2026",
    isoDate: "2026-12-12T19:30:00",
    venue: "Umaid Bhawan, Jodhpur",
    ritual: "doors",
    ritualLabel: "Tap to open palace gates",
    blessing: "|| शुभ विवाह मंगलम् ||",
    accent: "#d8ae6e",
    surface: "linear-gradient(165deg, #53172f 0%, #310d1b 100%)",
    ink: "#faebd9",
    gold: "#d8ae6e",
    image: "",
    note: "A regal celebration, thoughtfully composed.",
    events: [
      { id: "sangeet", name: "Royal Sangeet", time: "11 Dec · 8:00 PM", place: "Baradari Lawn", dress: "Velvet & Gold" },
      { id: "pheras", name: "Baraat & Royal Mandap", time: "12 Dec · 7:30 PM", place: "Palace Courtyard", dress: "Heirloom Silk" },
      { id: "reception", name: "Grand Reception", time: "13 Dec · 8:00 PM", place: "Marwar Hall", dress: "Regal Formal" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "राजसी परंपरा और अपनों के स्नेह का उत्सव।",
      ritualLabel: "महल के द्वार खोलें",
      events: [
        { id: "sangeet", name: "शाही संगीत", time: "11 दिसम्बर · रात 8:00", place: "बारादरी लॉन", dress: "मखमली परिधान" },
        { id: "pheras", name: "बारात एवं पाणिग्रहण", time: "12 दिसम्बर · शाम 7:30", place: "पैलेस आंगन", dress: "पारंपरिक रेशम" },
        { id: "reception", name: "भव्य स्वागत समारोह", time: "13 दिसम्बर · रात 8:00", place: "मारवाड़ हॉल", dress: "शाही औपचारिक" }
      ]
    }
  },
  {
    slug: "rose-medallion",
    name: "Rose Medallion",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "SANGEET · MODERN · MUMBAI",
    eyebrow: "CELEBRATING LOVE",
    couple: "Dev & Kavya",
    date: "19 DEC 2026",
    isoDate: "2026-12-19T19:00:00",
    venue: "Taj Lands End, Mumbai",
    ritual: "envelope",
    ritualLabel: "Tap to break the wax seal",
    blessing: "Two families, one celebration",
    accent: "#9e3357",
    surface: "linear-gradient(165deg, #fdf3f5 0%, #f3d7df 100%)",
    ink: "#431a29",
    gold: "#b78459",
    image: "",
    note: "Modern romance framed in heirloom rose.",
    events: [
      { id: "sangeet", name: "Cocktail & Sangeet", time: "18 Dec · 8:00 PM", place: "Ballroom Terrace", dress: "Glamorous Cocktail" },
      { id: "pheras", name: "Wedding Ceremony", time: "19 Dec · 7:00 PM", place: "Garden Seaside", dress: "Blush & Gold" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "आधुनिक अंदाज़ और परिवार के स्नेह का संगम।",
      ritualLabel: "शाही मोहर खोलें",
      events: [
        { id: "sangeet", name: "कॉकटेल एवं संगीत", time: "18 दिसम्बर · रात 8:00", place: "बॉलरूम टेरेस", dress: "इंडो-वेस्टर्न" },
        { id: "pheras", name: "विवाह समारोह", time: "19 दिसम्बर · शाम 7:00", place: "सीसाइड गार्डन", dress: "गुलाबी और सुनहरा" }
      ]
    }
  },
  {
    slug: "ivory-garden",
    name: "Ivory Garden",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "INTIMATE · GARDEN · MUSSOORIE",
    eyebrow: "INTIMATE WEDDING",
    couple: "Siddharth & Naina",
    date: "09 JAN 2027",
    isoDate: "2027-01-09T12:30:00",
    venue: "Savoy Estate, Mussoorie",
    ritual: "envelope",
    ritualLabel: "Tap to open pressed-floral card",
    blessing: "Surrounded by hills & warm blessings",
    accent: "#4e6146",
    surface: "linear-gradient(165deg, #fcfaf4 0%, #ece8dc 100%)",
    ink: "#2d3529",
    gold: "#a78b5b",
    image: "",
    note: "An intimate mountain garden gathering.",
    events: [
      { id: "haldi", name: "Morning Haldi Brunch", time: "08 Jan · 11:30 AM", place: "Pine Courtyard", dress: "Warm Neutrals" },
      { id: "pheras", name: "Daylight Anand Karaj", time: "09 Jan · 11:30 AM", place: "Garden Pavilion", dress: "Ivory & Sage" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "पहाड़ों की वादियों में एक आत्मीय विवाह समारोह।",
      ritualLabel: "कार्ड खोलने के लिए टैप करें",
      events: [
        { id: "haldi", name: "हल्दी ब्रंच", time: "08 जनवरी · सुबह 11:30", place: "पाइन कोर्टयार्ड", dress: "क्रीम व पीला" },
        { id: "pheras", name: "आनंद कारज", time: "09 जनवरी · सुबह 11:30", place: "गार्डन पैवेलियन", dress: "आइवरी" }
      ]
    }
  },
  {
    slug: "saffron-vows",
    name: "Saffron Vows",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "TRADITIONAL · VEDIC · VARANASI",
    eyebrow: "VEDIC VIVAH",
    couple: "Arjun & Rhea",
    date: "24 JAN 2027",
    isoDate: "2027-01-24T19:00:00",
    venue: "BrijRama Palace, Varanasi",
    ritual: "bell",
    ritualLabel: "Tap to ring the sacred temple bell",
    blessing: "|| ॐ नमः शिवाय ||",
    accent: "#9c341d",
    surface: "linear-gradient(165deg, #fff5eb 0%, #f5d8bf 100%)",
    ink: "#4b1b12",
    gold: "#c2843a",
    image: "",
    note: "Ancient rituals, warm brass, and quiet devotion.",
    events: [
      { id: "haldi", name: "Ganga Aarti & Tilak", time: "23 Jan · 6:00 PM", place: "Darbhanga Ghat", dress: "Saffron & Silk" },
      { id: "pheras", name: "Vedic Saptapadi", time: "24 Jan · 7:00 PM", place: "Palace Mandap", dress: "Banarasi Heritage" }
    ],
    hi: {
      eyebrow: "वैदिक विवाह",
      note: "गंगा तट की पावन परंपरा और सप्तपदी के वचन।",
      ritualLabel: "शुभ घंटी बजाने के लिए टैप करें",
      events: [
        { id: "haldi", name: "गंगा आरती एवं तिलक", time: "23 जनवरी · शाम 6:00", place: "दरभंगा घाट", dress: "केसरिया रेशम" },
        { id: "pheras", name: "वैदिक सप्तपदी", time: "24 जनवरी · शाम 7:00", place: "पैलेस मंडप", dress: "बनारसी परिधान" }
      ]
    }
  },
  {
    slug: "pearl-palace",
    name: "Pearl Palace",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "NIZAMI · CLASSIC · HYDERABAD",
    eyebrow: "ROYAL INVITATION",
    couple: "Vivaan & Ishita",
    date: "06 FEB 2027",
    isoDate: "2027-02-06T20:00:00",
    venue: "Falaknuma Palace, Hyderabad",
    ritual: "doors",
    ritualLabel: "Tap to enter the palace archway",
    blessing: "Together with our parents",
    accent: "#70533f",
    surface: "linear-gradient(165deg, #fcfaf7 0%, #efe6db 100%)",
    ink: "#3a2920",
    gold: "#b89563",
    image: "",
    note: "Lustrous ivory stationery for a grand evening.",
    events: [
      { id: "sangeet", name: "Mehfil-e-Sangeet", time: "05 Feb · 8:00 PM", place: "Marble Terrace", dress: "Pearl & Champagne" },
      { id: "reception", name: "Grand Reception", time: "06 Feb · 8:00 PM", place: "Durbar Hall", dress: "Black Tie / Sherwani" }
    ],
    hi: {
      eyebrow: "शाही निमंत्रण",
      note: "मोतियों सी चमक और भव्य संध्या का आमंत्रण।",
      ritualLabel: "द्वार खोलने के लिए टैप करें",
      events: [
        { id: "sangeet", name: "महफ़िल-ए-संगीत", time: "05 फरवरी · रात 8:00", place: "मार्बल टेरेस", dress: "शैम्पेन और मोती" },
        { id: "reception", name: "भव्य रिसेप्शन", time: "06 फरवरी · रात 8:00", place: "दरबार हॉल", dress: "औपचारिक" }
      ]
    }
  },
  {
    slug: "lotus-letter",
    name: "Lotus Letter",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "MINIMAL · SERENE · KERALA",
    eyebrow: "SHUBH VIVAH",
    couple: "Pranav & Ira",
    date: "18 FEB 2027",
    isoDate: "2027-02-18T10:30:00",
    venue: "Kumarakom Lake, Kerala",
    ritual: "envelope",
    ritualLabel: "Tap to open cotton-paper letter",
    blessing: "With gratitude and joy",
    accent: "#8e405b",
    surface: "linear-gradient(165deg, #fdf6f8 0%, #f1dfe5 100%)",
    ink: "#411d2b",
    gold: "#ba8c65",
    image: "",
    note: "Quiet letterpress charm on warm cotton paper.",
    events: [
      { id: "pheras", name: "Morning Muhurtham", time: "18 Feb · 10:30 AM", place: "Backwater Mandap", dress: "Kasavu & Blush" },
      { id: "reception", name: "Traditional Sadhya", time: "18 Feb · 12:45 PM", place: "Heritage Courtyard", dress: "Traditional" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "शांत बैकवॉटर और पारंपरिक मंगल बेला।",
      ritualLabel: "पत्र खोलने के लिए टैप करें",
      events: [
        { id: "pheras", name: "प्रातः मुहूर्तम्", time: "18 फरवरी · सुबह 10:30", place: "लेक मंडप", dress: "कसावु एवं गुलाबी" },
        { id: "reception", name: "पारंपरिक प्रीतिभोज", time: "18 फरवरी · दोपहर 12:45", place: "आंगन", dress: "पारंपरिक" }
      ]
    }
  },
  {
    slug: "velvet-mehfil",
    name: "Velvet Mehfil",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "EVENING · RECEPTION · LUCKNOW",
    eyebrow: "NIKAH & WALIMA",
    couple: "Zayd & Noor",
    date: "27 FEB 2027",
    isoDate: "2027-02-27T19:30:00",
    venue: "Taj Mahal, Lucknow",
    ritual: "doors",
    ritualLabel: "Tap to open Nawabi jharokha",
    blessing: "In the name of love & grace",
    accent: "#dfb978",
    surface: "linear-gradient(165deg, #1b362d 0%, #10211c 100%)",
    ink: "#f7eedf",
    gold: "#dfb978",
    image: "",
    note: "Candlelit music, poetry, and midnight florals.",
    events: [
      { id: "sangeet", name: "Mehendi & Qawwali", time: "26 Feb · 7:30 PM", place: "Bagh Courtyard", dress: "Emerald & Gold" },
      { id: "reception", name: "Nikah & Dawat-e-Walima", time: "27 Feb · 7:30 PM", place: "Grand Ballroom", dress: "Nawabi Silk" }
    ],
    hi: {
      eyebrow: "निकाह एवं वलीमा",
      note: "लखनऊ की तहज़ीब, कव्वाली और रोशनी की शाम।",
      ritualLabel: "झरोखा खोलने के लिए टैप करें",
      events: [
        { id: "sangeet", name: "मेहंदी और कव्वाली", time: "26 फरवरी · शाम 7:30", place: "बाग़ आंगन", dress: "हरा और सुनहरा" },
        { id: "reception", name: "निकाह एवं दावत-ए-वलीमा", time: "27 फरवरी · शाम 7:30", place: "ग्रैंड बॉलरूम", dress: "लखनवी रेशम" }
      ]
    }
  },
  {
    slug: "shagun-sagai",
    name: "Shagun Roka Lifafa",
    occasion: "sagai",
    occasionLabel: "Sagai & Roka",
    category: "SAGAI · ROKA · NEW DELHI",
    eyebrow: "RING CEREMONY",
    couple: "Ishaan & Tara",
    date: "18 OCT 2026",
    isoDate: "2026-10-18T18:00:00",
    venue: "The Lodhi, New Delhi",
    ritual: "envelope",
    ritualLabel: "Tap to unseal the shagun lifafa",
    blessing: "Two families begin a joyful bond",
    accent: "#9e2e53",
    surface: "linear-gradient(165deg, #fff5f7 0%, #f5d8e0 100%)",
    ink: "#451828",
    gold: "#bf8c56",
    image: "",
    note: "A warm engagement announcement with shagun details.",
    events: [
      { id: "sagai", name: "Shagun & Tilak", time: "18 Oct · 5:30 PM", place: "Garden Salon", dress: "Blush & Champagne" },
      { id: "reception", name: "Ring Exchange & Dinner", time: "18 Oct · 7:30 PM", place: "Courtyard Poolside", dress: "Festive Cocktail" }
    ],
    hi: {
      eyebrow: "शुभ सगाई एवं रोका",
      note: "शगुन, अंगूठी और नए रिश्ते की मंगल शुरुआत।",
      ritualLabel: "शगुन लिफाफा खोलने के लिए टैप करें",
      events: [
        { id: "sagai", name: "शगुन एवं तिलक", time: "18 अक्टूबर · शाम 5:30", place: "गार्डन सैलून", dress: "गुलाबी व सुनहरा" },
        { id: "reception", name: "रिंग सेरेमनी एवं रात्रिभोज", time: "18 अक्टूबर · शाम 7:30", place: "पूलसाइड लॉन", dress: "उत्सवी" }
      ]
    }
  },
  {
    slug: "griha-pravesh-diya",
    name: "Shubh Griha Pravesh",
    occasion: "griha-pravesh",
    occasionLabel: "Griha Pravesh",
    category: "GRIHA PRAVESH · PUJA · PUNE",
    eyebrow: "NEW HOME BLESSING",
    couple: "Mishra Niwas",
    date: "29 NOV 2026",
    isoDate: "2026-11-29T09:30:00",
    venue: "Koregaon Park, Pune",
    ritual: "bell",
    ritualLabel: "Tap to light the welcome diya",
    blessing: "|| ॐ श्री गणेशाय नमः ||",
    accent: "#a84422",
    surface: "linear-gradient(165deg, #fff8ee 0%, #f7dec2 100%)",
    ink: "#4b2011",
    gold: "#c48436",
    image: "",
    note: "Sacred havan timings, home address pin, and preeti bhoj.",
    events: [
      { id: "puja", name: "Vastu Puja & Havan", time: "29 Nov · 9:30 AM", place: "402, Lotus Villa", dress: "Traditional" },
      { id: "bhoj", name: "Preeti Bhoj (Lunch)", time: "29 Nov · 12:30 PM", place: "Terrace Courtyard", dress: "Comfort Festive" }
    ],
    hi: {
      eyebrow: "शुभ गृह प्रवेश",
      note: "नये घर में हवन, पूजन एवं स्नेह भोज का आमंत्रण।",
      ritualLabel: "शुभ दीप प्रज्वलित करने के लिए टैप करें",
      events: [
        { id: "puja", name: "वास्तु पूजा एवं हवन", time: "29 नवम्बर · सुबह 9:30", place: "402, लोटस विला", dress: "पारंपरिक" },
        { id: "bhoj", name: "प्रीतिभोज", time: "29 नवम्बर · दोपहर 12:30", place: "छत आंगन", dress: "सुविधाजनक" }
      ]
    }
  },
  {
    slug: "nanhi-pari-namkaran",
    name: "Nanhi Pari Namkaran",
    occasion: "celebrations",
    occasionLabel: "Namkaran & Janamdin",
    category: "NAMKARAN · CRADLE · CHANDIGARH",
    eyebrow: "NAMING CEREMONY",
    couple: "Baby Aarohi",
    date: "14 DEC 2026",
    isoDate: "2026-12-14T11:00:00",
    venue: "Sector 9 Residence, Chandigarh",
    ritual: "envelope",
    ritualLabel: "Tap to rock & reveal the baby's name",
    blessing: "A little miracle joins our family",
    accent: "#b04769",
    surface: "linear-gradient(165deg, #fff5f8 0%, #f9dce6 100%)",
    ink: "#4a1e2e",
    gold: "#c79663",
    image: "",
    note: "Sweet cradle-reveal theme with grandparents' blessings.",
    events: [
      { id: "puja", name: "Namkaran & Cradle Puja", time: "14 Dec · 11:00 AM", place: "Family Residence", dress: "Pastel Blush" },
      { id: "lunch", name: "Celebration Lunch", time: "14 Dec · 1:00 PM", place: "Garden Lawn", dress: "Day Festive" }
    ],
    hi: {
      eyebrow: "नामकरण संस्कार",
      note: "नन्हीं परी के नामकरण और दादा-दादी के आशीर्वाद का दिन।",
      ritualLabel: "पालना झुलाकर नाम जानने के लिए टैप करें",
      events: [
        { id: "puja", name: "नामकरण पूजा", time: "14 दिसम्बर · सुबह 11:00", place: "निवास स्थान", dress: "हल्का गुलाबी" },
        { id: "lunch", name: "स्नेह भोज", time: "14 दिसम्बर · दोपहर 1:00", place: "गार्डन लॉन", dress: "सुविधाजनक" }
      ]
    }
  },
  {
    slug: "first-kite-janamdin",
    name: "Sunlit First Birthday",
    occasion: "celebrations",
    occasionLabel: "Namkaran & Janamdin",
    category: "JANAMDIN · FIRST BIRTHDAY · BENGALURU",
    eyebrow: "TURNING ONE",
    couple: "Reyansh Turns One",
    date: "10 JAN 2027",
    isoDate: "2027-01-10T16:30:00",
    venue: "Indiranagar Club, Bengaluru",
    ritual: "envelope",
    ritualLabel: "Tap to open the birthday keepsake",
    blessing: "Twelve sweet months of smiles",
    accent: "#b56926",
    surface: "linear-gradient(165deg, #fffaf0 0%, #f7e6c4 100%)",
    ink: "#452915",
    gold: "#c78c3a",
    image: "",
    note: "Playful keepsake invite with cake-cutting & return gift notes.",
    events: [
      { id: "games", name: "Magic Show & Tea", time: "10 Jan · 4:30 PM", place: "Garden Verandah", dress: "Bright Pastels" },
      { id: "cake", name: "Cake Cutting & Dinner", time: "10 Jan · 6:30 PM", place: "Club Lawn", dress: "Casual Chic" }
    ],
    hi: {
      eyebrow: "प्रथम जन्मदिन",
      note: "रेयांश के पहले जन्मदिन और खुशियों भरी शाम का निमंत्रण।",
      ritualLabel: "जन्मदिन कार्ड खोलने के लिए टैप करें",
      events: [
        { id: "games", name: "खेल और चाय", time: "10 जनवरी · शाम 4:30", place: "बरामदा लॉन", dress: "रंगीन" },
        { id: "cake", name: "केक एवं रात्रिभोज", time: "10 जनवरी · शाम 6:30", place: "क्लब लॉन", dress: "आरामदायक" }
      ]
    }
  },
  {
    slug: "silver-jubilee-25",
    name: "Silver Saalgirah",
    occasion: "milestones",
    occasionLabel: "Saalgirah & Milestones",
    category: "SAALGIRAH · 25TH ANNIVERSARY · DEHRADUN",
    eyebrow: "25 YEARS TOGETHER",
    couple: "Suresh & Sunita",
    date: "14 FEB 2027",
    isoDate: "2027-02-14T19:00:00",
    venue: "Rajpur Heritage, Dehradun",
    ritual: "silver",
    ritualLabel: "Tap to unveil the silver jubilee seal",
    blessing: "Hosted with love by their children",
    accent: "#6e4e5c",
    surface: "linear-gradient(165deg, #fbf9fb 0%, #e7dfe6 100%)",
    ink: "#36252d",
    gold: "#9e8872",
    image: "",
    note: "A silver-trimmed tribute with family milestones & dinner.",
    events: [
      { id: "toast", name: "Family Memories & Music", time: "14 Feb · 6:30 PM", place: "Heritage Hall", dress: "Ivory & Silver" },
      { id: "dinner", name: "Jubilee Dinner", time: "14 Feb · 8:00 PM", place: "Orchard Lawn", dress: "Classic Formal" }
    ],
    hi: {
      eyebrow: "रजत जयंती सालगिरह",
      note: "25 वर्षों के साथ का परिवार संग मधुर उत्सव।",
      ritualLabel: "सिल्वर मोहर खोलने के लिए टैप करें",
      events: [
        { id: "toast", name: "परिवार संग स्मृति संध्या", time: "14 फरवरी · शाम 6:30", place: "हेरिटेज हॉल", dress: "सिल्वर व आइवरी" },
        { id: "dinner", name: "सालगिरह प्रीतिभोज", time: "14 फरवरी · रात 8:00", place: "बगीचा लॉन", dress: "औपचारिक" }
      ]
    }
  },
  {
    slug: "chowki-jyot-sethi",
    name: "Mata ki Chowki & Katha",
    occasion: "devotional",
    occasionLabel: "Puja & Tyohaar",
    category: "CHOWKI · SUNDARKAND · BHOPAL",
    eyebrow: "PAWAN CHOWKI",
    couple: "Sethi Parivar",
    date: "21 MAR 2027",
    isoDate: "2027-03-21T17:00:00",
    venue: "Arera Colony, Bhopal",
    ritual: "bell",
    ritualLabel: "Tap to light the sacred jyot",
    blessing: "|| जय माता दी ||",
    accent: "#a12c3c",
    surface: "linear-gradient(165deg, #fff6ea 0%, #f5d3bc 100%)",
    ink: "#4a1721",
    gold: "#c88635",
    image: "",
    note: "Jyoti prachand, bhajan sandhya, aarti, and bhandara timings.",
    events: [
      { id: "jyot", name: "Jyoti Prachand & Bhajan", time: "21 Mar · 5:00 PM", place: "Sethi Niwas Courtyard", dress: "Traditional Red/Yellow" },
      { id: "prasad", name: "Maha Aarti & Bhandara", time: "21 Mar · 8:30 PM", place: "Community Mandap", dress: "Traditional" }
    ],
    hi: {
      eyebrow: "पावन माता की चौकी",
      note: "ज्योति प्रचंड, भजन संध्या, आरती एवं भंडारा प्रसाद का निमंत्रण।",
      ritualLabel: "पावन ज्योति प्रज्वलित करें",
      events: [
        { id: "jyot", name: "ज्योति प्रचंड एवं भजन", time: "21 मार्च · शाम 5:00", place: "सेठी निवास", dress: "लाल या पीला" },
        { id: "prasad", name: "महाआरती एवं भंडारा", time: "21 मार्च · रात 8:30", place: "सामुदायिक मंडप", dress: "पारंपरिक" }
      ]
    }
  },
  {
    slug: "udghatan-aarambh",
    name: "Aarambh Launch Invite",
    occasion: "milestones",
    occasionLabel: "Saalgirah & Milestones",
    category: "UDGHATAN · LAUNCH · AHMEDABAD",
    eyebrow: "GRAND OPENING",
    couple: "Aarambh Jewels",
    date: "04 APR 2027",
    isoDate: "2027-04-04T10:15:00",
    venue: "CG Road, Ahmedabad",
    ritual: "doors",
    ritualLabel: "Tap to unveil the showroom opening",
    blessing: "|| शुभारंभ ||",
    accent: "#7a233f",
    surface: "linear-gradient(165deg, #fdfaf5 0%, #efe1d1 100%)",
    ink: "#3c1a27",
    gold: "#bd8d4b",
    image: "",
    note: "Showroom or office inauguration with muhurat puja & map.",
    events: [
      { id: "puja", name: "Shubh Muhurat & Ribbon", time: "04 Apr · 10:15 AM", place: "CG Road Flagship", dress: "Festive Formal" },
      { id: "tea", name: "High Tea & Preview", time: "04 Apr · 11:30 AM", place: "Showroom Lounge", dress: "Smart Formal" }
    ],
    hi: {
      eyebrow: "भव्य शुभारंभ",
      note: "नये प्रतिष्ठान के शुभ मुहूर्त पूजन एवं उद्घाटन का आमंत्रण।",
      ritualLabel: "उद्घाटन अनावरण के लिए टैप करें",
      events: [
        { id: "puja", name: "शुभ मुहूर्त एवं पूजन", time: "04 अप्रैल · सुबह 10:15", place: "सीजी रोड शोरूम", dress: "औपचारिक" },
        { id: "tea", name: "स्नेह मिलन", time: "04 अप्रैल · सुबह 11:30", place: "शोरूम लाउंज", dress: "औपचारिक" }
      ]
    }
  },
  {
    slug: "shanti-smriti",
    name: "Shanti Smriti",
    occasion: "milestones",
    occasionLabel: "Saalgirah & Milestones",
    category: "SHRADHANJALI · PRARTHANA SABHA · QUIET",
    eyebrow: "IN LOVING MEMORY",
    couple: "Shri Hariom Gupta",
    date: "16 NOV 2026",
    isoDate: "2026-11-16T16:00:00",
    venue: "Shanti Bhawan, Agra",
    ritual: "quiet",
    ritualLabel: "Quiet, respectful page · Tap to view details",
    blessing: "|| ॐ शांति ||",
    accent: "#5d4e52",
    surface: "linear-gradient(165deg, #fbfaf8 0%, #efece6 100%)",
    ink: "#2d2628",
    gold: "#a39179",
    image: "",
    note: "Quiet, zero-music, zero-animation remembrance & prarthana sabha card.",
    events: [
      { id: "sabha", name: "Prarthana Sabha", time: "16 Nov · 4:00 PM – 5:00 PM", place: "Shanti Bhawan", dress: "Simple White" }
    ],
    hi: {
      eyebrow: "भावपूर्ण श्रद्धांजलि",
      note: "शांतिपूर्ण प्रार्थना सभा एवं उठावनी की सूचना। (बिना संगीत व एनीमेशन)",
      ritualLabel: "प्रार्थना सभा विवरण देखें",
      events: [
        { id: "sabha", name: "प्रार्थना सभा", time: "16 नवम्बर · शाम 4:00 – 5:00", place: "शांति भवन, आगरा", dress: "श्वेत वस्त्र" }
      ]
    }
  }
];

// Shared DOM and WhatsApp helpers.
const whatsappNumber = "917248592132";
const whatsappIconPath = "M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.58 0 .24 5.34.24 11.9c0 2.1.55 4.15 1.6 5.96L.14 24l6.3-1.65a11.85 11.85 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.34 11.88-11.9 0-3.17-1.23-6.15-3.49-8.42ZM12.13 21.8h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z";

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function svgNode(tag, className) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  if (className) element.setAttribute("class", className);
  return element;
}

function createWhatsAppIcon() {
  const icon = svgNode("svg", "wa-icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = svgNode("path");
  path.setAttribute("d", whatsappIconPath);
  icon.appendChild(path);
  return icon;
}

function waUrl(template) {
  const message = "Hi Bandhan Blooms! I would like to book the " + template.name + " (" + template.occasionLabel + ") invitation design.";
  return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
}

function createMarigoldToranSvg() {
  const svg = svgNode("svg", "toran-svg");
  svg.setAttribute("viewBox", "0 0 240 44");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<path d="M0 6 Q40 28 80 8 Q120 28 160 8 Q200 28 240 6" fill="none" stroke="#1e5c38" stroke-width="2.5"/>' +
    '<g fill="#f59e0b" stroke="#b45309" stroke-width="0.9">' +
    '<circle cx="18" cy="14" r="4.8"/><circle cx="34" cy="18" r="5.2"/><circle cx="50" cy="17" r="5"/><circle cx="66" cy="13" r="4.6"/>' +
    '<circle cx="96" cy="14" r="4.8"/><circle cx="112" cy="18" r="5.4"/><circle cx="128" cy="18" r="5.4"/><circle cx="144" cy="13" r="4.6"/>' +
    '<circle cx="174" cy="14" r="4.8"/><circle cx="190" cy="18" r="5.2"/><circle cx="206" cy="17" r="5"/><circle cx="222" cy="13" r="4.6"/>' +
    '</g>' +
    '<g fill="#fbbf24">' +
    '<circle cx="40" cy="24" r="3.4"/><circle cx="120" cy="26" r="3.8"/><circle cx="200" cy="24" r="3.4"/>' +
    '</g>' +
    '<path d="M40 27 L40 36 M120 29 L120 39 M200 27 L200 36" stroke="#b91c1c" stroke-width="1.6"/>' +
    '<circle cx="40" cy="38" r="2.6" fill="#be123c"/><circle cx="120" cy="41" r="3" fill="#be123c"/><circle cx="200" cy="38" r="2.6" fill="#be123c"/>';
  return svg;
}

function createTempleBellSvg() {
  const svg = svgNode("svg", "bell-svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<path fill="currentColor" d="M12 2a1.5 1.5 0 0 0-1.5 1.5v.68A6.5 6.5 0 0 0 5.5 10.5V15l-1.7 2.13a.75.75 0 0 0 .58 1.22h15.24a.75.75 0 0 0 .58-1.22L18.5 15v-4.5a6.5 6.5 0 0 0-5-6.32V3.5A1.5 1.5 0 0 0 12 2Zm0 20a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Z"/>';
  return svg;
}

function createGathbandhanSvg() {
  const svg = svgNode("svg", "gathbandhan-svg");
  svg.setAttribute("viewBox", "0 0 160 44");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<path d="M6 22 C44 10, 62 32, 80 22 C98 12, 116 34, 154 22" fill="none" stroke="#b88339" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M6 22 C44 34, 62 12, 80 22 C98 32, 116 10, 154 22" fill="none" stroke="#9b1c3b" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>' +
    '<circle cx="80" cy="22" r="10" fill="#8f1d38" stroke="#e4be7b" stroke-width="2"/>' +
    '<circle cx="80" cy="22" r="3.6" fill="#f7dca4"/>';
  return svg;
}

function createDiyaSvg() {
  const svg = svgNode("svg", "diya-svg");
  svg.setAttribute("viewBox", "0 0 96 76");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<ellipse class="diya-halo" cx="48" cy="22" rx="22" ry="18" fill="rgba(251, 191, 36, 0.32)"/>' +
    '<path class="diya-flame-outer" d="M48 6 C57 18, 57 30, 48 34 C39 30, 39 18, 48 6 Z" fill="#f59e0b"/>' +
    '<path class="diya-flame-inner" d="M48 14 C53 22, 52 29, 48 32 C44 29, 43 22, 48 14 Z" fill="#fef3c7"/>' +
    '<path d="M18 42 C24 58, 72 58, 78 42 L68 38 L28 38 Z" fill="#9a6427" stroke="#e3be78" stroke-width="1.6"/>' +
    '<ellipse cx="48" cy="40" rx="28" ry="6" fill="#5c211f" stroke="#e3be78" stroke-width="1.4"/>' +
    '<rect x="34" y="56" width="28" height="6" rx="3" fill="#7c4e1c"/>';
  return svg;
}

function playTempleBell() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [528, 792, 1056].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.08 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    });
  } catch (e) {
    // Audio playback optional if blocked by browser autoplay rules.
  }
}

// Phone invitation preview and reusable design card.
function createPhonePreview(template) {
  const frame = node("div", "phone-frame");
  const screen = node("div", "phone-screen");

  if (template.image) {
    const photo = node("img", "template-photo");
    photo.alt = template.name + " invitation preview";
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.src = template.image;
    screen.appendChild(photo);
  } else if (template.slug === "temple-archway") {
    const mock = node("div", "tpl-preview tpl-temple");
    mock.style.setProperty("--tpl-surface", template.surface);
    mock.style.setProperty("--tpl-ink", template.ink);
    mock.style.setProperty("--tpl-accent", template.accent);
    mock.style.setProperty("--tpl-gold", template.gold);

    mock.appendChild(createMarigoldToranSvg());

    const arch = node("div", "tpl-arch tpl-temple-arch");
    arch.append(
      node("span", "tpl-temple-badge", "SIGNATURE EDITION"),
      node("span", "tpl-temple-mantra", "|| श्री गणेशाय नमः ||")
    );
    const crestWrap = node("div", "tpl-temple-halo");
    const crest = node("img", "tpl-crest");
    crest.src = "assets/mandir-crest.png";
    crest.alt = "";
    crest.loading = "lazy";
    crestWrap.appendChild(crest);
    arch.appendChild(crestWrap);

    arch.append(
      node("span", "tpl-eyebrow", template.eyebrow || "SHUBH VIVAH"),
      node("strong", "tpl-couple", template.couple),
      node("span", "tpl-rule"),
      node("span", "tpl-date", template.date),
      node("span", "tpl-venue", template.venue),
      node("span", "tpl-rsvp", "ENTER SANCTUM · RSVP")
    );
    mock.appendChild(arch);
    screen.appendChild(mock);
  } else {
    const mock = node("div", "tpl-preview");
    mock.style.setProperty("--tpl-surface", template.surface);
    mock.style.setProperty("--tpl-ink", template.ink);
    mock.style.setProperty("--tpl-accent", template.accent);
    mock.style.setProperty("--tpl-gold", template.gold);

    const arch = node("div", "tpl-arch");
    const parts = template.couple.split("&");
    const initials = parts.length > 1
      ? parts.map((part) => part.trim()[0]).join(" & ")
      : template.couple.split(" ").slice(0, 2).map((w) => w[0]).join("");

    arch.appendChild(node("span", "tpl-eyebrow", template.eyebrow || "INVITATION"));
    arch.appendChild(node("span", "tpl-monogram", initials));
    arch.append(
      node("strong", "tpl-couple", template.couple),
      node("span", "tpl-rule"),
      node("span", "tpl-date", template.date),
      node("span", "tpl-venue", template.venue),
      node("span", "tpl-rsvp", "INVITATION · RSVP")
    );
    mock.appendChild(arch);
    screen.appendChild(mock);
  }

  frame.appendChild(node("span", "phone-notch"));
  frame.appendChild(screen);
  return frame;
}

function createTemplateCard(template) {
  const card = node("article", "template-card");
  card.dataset.slug = template.slug;
  card.dataset.occasion = template.occasion;

  const preview = node("div", "template-preview");
  preview.appendChild(createPhonePreview(template));

  const play = node("button", "play-button");
  play.type = "button";
  play.setAttribute("aria-label", "Show options for " + template.name);
  const playIcon = svgNode("svg");
  playIcon.setAttribute("viewBox", "0 0 24 24");
  playIcon.setAttribute("aria-hidden", "true");
  const playPath = svgNode("path");
  playPath.setAttribute("d", "M8 5.5v13l10-6.5z");
  playIcon.appendChild(playPath);
  play.appendChild(playIcon);
  play.addEventListener("click", () => card.classList.toggle("actions-open"));
  preview.appendChild(play);

  const actions = node("div", "template-actions");
  const demo = node("a", "demo-action", "LIVE DEMO");
  demo.href = "demo.html?design=" + encodeURIComponent(template.slug);

  const book = node("a", "book-action");
  book.href = waUrl(template);
  book.append(createWhatsAppIcon(), node("span", "", "BOOK NOW"));

  actions.append(demo, book);
  preview.appendChild(actions);
  card.appendChild(preview);

  const meta = node("div", "template-meta");
  meta.appendChild(node("p", "template-category", template.category));
  meta.appendChild(node("h3", "template-title", template.name));
  meta.appendChild(node("p", "template-subtitle", template.occasionLabel.toUpperCase() + " · PERSONALIZABLE"));
  card.appendChild(meta);
  return card;
}

// Header, mobile navigation, and active section links.
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

const menu = document.querySelector("#menu");
const sidebar = document.querySelector("#sidebar");
const scrim = document.querySelector("#scrim");
const navLinks = [...document.querySelectorAll(".nav, .top-nav-link")];

if (menu && sidebar && scrim) {
  function setMenu(open) {
    sidebar.classList.toggle("open", open);
    scrim.classList.toggle("visible", open);
    document.body.classList.toggle("menu-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  scrim.addEventListener("click", () => setMenu(false));
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

const sections = [...document.querySelectorAll("main section[id]")];
if (navLinks.length && sections.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
}

// Ambient rose petals.
const petalLayer = document.querySelector(".petal-layer");
if (petalLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let index = 0; index < 10; index += 1) {
    const petal = node("span", "rose-petal");
    petal.style.left = ((index * 37 + 8) % 94) + "%";
    petal.style.setProperty("--petal-size", (11 + (index % 4) * 2) + "px");
    petal.style.setProperty("--petal-tall", (17 + (index % 4) * 2) + "px");
    petal.style.setProperty("--petal-time", (22 + (index % 5) * 4) + "s");
    petal.style.setProperty("--petal-delay", -((index * 2.9) % 24) + "s");
    petalLayer.appendChild(petal);
  }
}

// Shared horizontal carousel controls.
function bindSlider(viewportSelector, prevSelector, nextSelector) {
  const viewport = document.querySelector(viewportSelector);
  const previous = document.querySelector(prevSelector);
  const next = document.querySelector(nextSelector);
  if (!viewport || !previous || !next) return;

  const refreshControls = () => {
    previous.disabled = viewport.scrollLeft <= 8;
    next.disabled = viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 8;
  };

  previous.addEventListener("click", () => viewport.scrollBy({ left: -viewport.clientWidth, behavior: "smooth" }));
  next.addEventListener("click", () => viewport.scrollBy({ left: viewport.clientWidth, behavior: "smooth" }));
  viewport.addEventListener("scroll", refreshControls, { passive: true });
  window.addEventListener("resize", refreshControls);
  refreshControls();
}

// Home carousel controls: curate 7 designs showcasing all celebration types (all 18 live on designs.html).
const designTrack = document.querySelector("#designTrack");
if (designTrack) {
  const featuredSlugs = [
    "temple-archway",
    "shagun-sagai",
    "griha-pravesh-diya",
    "nanhi-pari-namkaran",
    "marigold-arch",
    "silver-jubilee-25",
    "chowki-jyot-sethi"
  ];
  const showcaseOrder = featuredSlugs
    .map((slug) => templates.find((t) => t.slug === slug))
    .filter(Boolean);
  showcaseOrder.forEach((template) => designTrack.appendChild(createTemplateCard(template)));
  bindSlider("#designViewport", "#designPrev", "#designNext");
}

// Continuous full-width testimonial auto-scroll with pause on hover/focus/touch.
(function initReviewAutoScroll() {
  const viewport = document.querySelector("#reviewViewport");
  const track = document.querySelector("#reviewTrack");
  if (!viewport || !track) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const originals = [...track.children];
  if (!originals.length) return;

  let firstClone = null;
  originals.forEach((card, index) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    if (index === 0) firstClone = clone;
    track.appendChild(clone);
  });

  viewport.classList.add("is-auto");

  let paused = false;
  let manualUntil = 0;
  let scrollPos = viewport.scrollLeft;
  let lastTime = performance.now();

  const getLoopWidth = () => (firstClone ? firstClone.offsetLeft - track.offsetLeft : track.scrollWidth / 2);

  const pause = () => {
    paused = true;
  };
  const resume = () => {
    scrollPos = viewport.scrollLeft;
    lastTime = performance.now();
    paused = false;
  };

  viewport.addEventListener("mouseenter", pause);
  viewport.addEventListener("mouseleave", resume);
  viewport.addEventListener("focusin", pause);
  viewport.addEventListener("focusout", resume);
  viewport.addEventListener("touchstart", pause, { passive: true });
  viewport.addEventListener("touchend", () => {
    manualUntil = performance.now() + 1800;
    resume();
  }, { passive: true });

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!paused && now >= manualUntil && !document.hidden) {
      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        scrollPos += 40 * dt;
        if (scrollPos >= loopWidth) scrollPos -= loopWidth;
        viewport.scrollLeft = scrollPos;
      }
    } else if (now < manualUntil) {
      scrollPos = viewport.scrollLeft;
    }
    window.requestAnimationFrame(tick);
  };

  window.requestAnimationFrame(tick);
})();

// Homepage interactive feature showcase ("Inside Every Invitation").
(function initFeatureBento() {
  const langSample = document.querySelector("#bentoLangSample");
  const langButtons = [...document.querySelectorAll("[data-bento-lang]")];
  if (langSample && langButtons.length) {
    const copy = {
      en: "With the blessings of Smt. & Shri Sharma, your family is warmly invited to our auspicious celebration at Rambagh Palace.",
      hi: "श्रीमती एवं श्री शर्मा के स्नेहपूर्ण आशीर्वाद से, हमारे पावन पारिवारिक उत्सव में आपका सपरिवार स्वागत है।"
    };
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.bentoLang;
        langButtons.forEach((b) => b.classList.toggle("active", b === btn));
        langSample.textContent = copy[lang] || copy.en;
        langSample.setAttribute("lang", lang === "hi" ? "hi" : "en");
      });
    });
  }

  const venueStatus = document.querySelector("#bentoVenueStatus");
  const venueToggle = document.querySelector("#bentoVenueToggle");
  if (venueStatus && venueToggle) {
    let updated = false;
    venueToggle.addEventListener("click", () => {
      updated = !updated;
      venueStatus.textContent = updated
        ? "Updated live: Courtyard Lawn 2 · 7:30 PM (Valet at Gate 4)"
        : "Darbar Hall · 7:00 PM (Valet parking at Gate 2)";
      venueToggle.textContent = updated ? "Reset to original time" : "Simulate instant update";
      venueStatus.classList.toggle("is-updated", updated);
    });
  }

  const elderSample = document.querySelector("#bentoElderSample");
  const elderToggle = document.querySelector("#bentoElderToggle");
  if (elderSample && elderToggle) {
    let large = false;
    elderToggle.addEventListener("click", () => {
      large = !large;
      elderSample.classList.toggle("is-large", large);
      elderToggle.textContent = large ? "Standard text (Aa)" : "Bigger text for elders (Aa+)";
    });
  }

  const bentoCountdown = document.querySelector("#bentoCountdown");
  if (bentoCountdown) {
    const target = new Date("2026-11-14T19:00:00").getTime();
    const updateTimer = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      bentoCountdown.textContent = d + "d · " + String(h).padStart(2, "0") + "h · " + String(m).padStart(2, "0") + "m";
    };
    updateTimer();
    window.setInterval(updateTimer, 30000);
  }
})();

// Full design library page with occasion filters.
const gallery = document.querySelector("#allDesignsGrid");
if (gallery) {
  const filterButtons = [...document.querySelectorAll("[data-occasion-filter]")];
  const params = new URLSearchParams(window.location.search);
  let activeFilter = params.get("occasion") || "all";

  const renderGallery = (occasion) => {
    gallery.innerHTML = "";
    const filtered = occasion === "all"
      ? templates
      : templates.filter((t) => t.occasion === occasion);
    filtered.forEach((template) => gallery.appendChild(createTemplateCard(template)));
    filterButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.occasionFilter === occasion));
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.occasionFilter;
      renderGallery(activeFilter);
    });
  });

  renderGallery(activeFilter);
}

// Interactive Live Invitation Demo page (demo.html).
const demoScreenHost = document.querySelector("#demoInteractiveScreen");
if (demoScreenHost) {
  const params = new URLSearchParams(window.location.search);
  const selected = templates.find((t) => t.slug === params.get("design")) || templates[0];
  const allowedEvents = params.get("events") ? params.get("events").split(",").filter(Boolean) : null;

  const state = {
    opened: selected.ritual === "quiet",
    lang: params.get("lang") === "hi" ? "hi" : "en",
    largeText: false,
    sound: true,
    diyaLit: false,
    attending: true,
    couple: params.get("couple") || selected.couple,
    date: params.get("date") || selected.date,
    venue: params.get("venue") || selected.venue,
    guest: params.get("to") || "Sharma Parivar"
  };

  let countdownInterval = null;
  const demoFrameEl = demoScreenHost.closest(".demo-phone-frame");
  if (demoFrameEl) {
    demoFrameEl.classList.toggle("is-temple-frame", selected.slug === "temple-archway");
  }

  const titleEl = document.querySelector("#demoTitle");
  const categoryEl = document.querySelector("#demoCategory");
  const noteEl = document.querySelector("#demoNote");
  const bookEl = document.querySelector("#demoBook");
  const shareLinkEl = document.querySelector("#demoMakeGuestLink");

  if (titleEl) titleEl.textContent = selected.name;
  if (categoryEl) categoryEl.textContent = selected.occasionLabel.toUpperCase() + " · " + selected.category;
  if (noteEl) noteEl.textContent = selected.note;
  if (bookEl) bookEl.href = waUrl(selected);
  if (shareLinkEl) shareLinkEl.href = "share.html?design=" + encodeURIComponent(selected.slug);

  const coupleInput = document.querySelector("#tryCouple");
  const dateInput = document.querySelector("#tryDate");
  const venueInput = document.querySelector("#tryVenue");
  const guestInput = document.querySelector("#tryGuest");

  if (coupleInput) coupleInput.value = state.couple;
  if (dateInput) dateInput.value = state.date;
  if (venueInput) venueInput.value = state.venue;
  if (guestInput) guestInput.value = state.guest;

  const renderTempleArchwayDemo = () => {
    const hiData = selected.hi || {};
    const isHi = state.lang === "hi";
    const eyebrow = isHi && hiData.eyebrow ? hiData.eyebrow : selected.eyebrow;
    const noteText = isHi && hiData.note ? hiData.note : selected.note;
    const ritualPrompt = isHi && hiData.ritualLabel ? hiData.ritualLabel : selected.ritualLabel;
    const eventPool = isHi && hiData.events ? hiData.events : selected.events;
    const visibleEvents = allowedEvents
      ? eventPool.filter((ev) => allowedEvents.includes(ev.id))
      : eventPool;

    if (!state.opened) {
      const cover = node("div", "live-cover temple-doors-cover");
      cover.appendChild(createMarigoldToranSvg());

      const leftDoor = node("div", "temple-door temple-door-left");
      leftDoor.appendChild(node("span", "temple-door-knocker"));
      const rightDoor = node("div", "temple-door temple-door-right");
      rightDoor.appendChild(node("span", "temple-door-knocker"));
      cover.append(leftDoor, rightDoor);

      const sealCard = node("div", "temple-seal-card");
      const guestLine = isHi
        ? "समस्त " + state.guest + " सादर आमंत्रित"
        : "Dear " + state.guest + ",";
      sealCard.appendChild(node("span", "live-cover-guest temple-guest-tag", guestLine));

      const halo = node("div", "temple-crest-halo");
      const crest = node("img", "live-crest");
      crest.src = "assets/mandir-crest.png";
      crest.alt = "";
      halo.appendChild(crest);
      sealCard.appendChild(halo);

      sealCard.append(
        node("span", "live-cover-eyebrow", eyebrow + " · HERITAGE"),
        node("strong", "live-cover-title", state.couple),
        node("span", "live-cover-meta", state.date + " · " + state.venue)
      );

      const openBtn = node("button", "live-open-btn temple-bell-btn");
      openBtn.type = "button";
      openBtn.append(createTempleBellSvg(), node("span", "", ritualPrompt));
      openBtn.addEventListener("click", () => {
        if (state.sound) playTempleBell();
        cover.classList.add("is-opening");
        window.setTimeout(() => {
          state.opened = true;
          renderDemo();
        }, 520);
      });
      sealCard.appendChild(openBtn);
      cover.appendChild(sealCard);
      demoScreenHost.appendChild(cover);
      return;
    }

    const toolbar = node("div", "live-toolbar temple-toolbar");
    toolbar.appendChild(node("span", "temple-toolbar-badge", "SIGNATURE"));

    const toolsRight = node("div", "temple-tools-group");
    const langBtn = node("button", "live-chip", isHi ? "EN" : "हिंदी");
    langBtn.type = "button";
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "hi" : "en";
      renderDemo();
    });

    const elderBtn = node("button", "live-chip" + (state.largeText ? " active" : ""), state.largeText ? "Aa" : "Aa+");
    elderBtn.type = "button";
    elderBtn.title = "Bigger text for elders";
    elderBtn.addEventListener("click", () => {
      state.largeText = !state.largeText;
      renderDemo();
    });

    const chimeBtn = node("button", "live-chip" + (state.sound ? " active" : ""), state.sound ? "Bell ♪" : "Muted");
    chimeBtn.type = "button";
    chimeBtn.addEventListener("click", () => {
      state.sound = !state.sound;
      if (state.sound) playTempleBell();
      renderDemo();
    });

    const expandBtn = node("button", "live-chip", document.body.classList.contains("is-fullscreen-demo") ? "Phone View" : "Full View");
    expandBtn.type = "button";
    expandBtn.addEventListener("click", () => {
      document.body.classList.toggle("is-fullscreen-demo");
      expandBtn.textContent = document.body.classList.contains("is-fullscreen-demo") ? "Phone View" : "Full View";
    });

    const replayBtn = node("button", "live-chip", isHi ? "पुनः" : "Replay");
    replayBtn.type = "button";
    replayBtn.addEventListener("click", () => {
      state.opened = false;
      renderDemo();
    });

    toolsRight.append(langBtn, elderBtn, chimeBtn, expandBtn, replayBtn);
    toolbar.appendChild(toolsRight);

    const scrollBody = node("div", "live-scroll temple-scroll");

    const petalStage = node("div", "temple-petal-stage");
    for (let i = 0; i < 6; i++) {
      const p = node("span", "temple-petal-dot");
      p.style.left = (10 + i * 16) + "%";
      p.style.animationDelay = (i * 0.7) + "s";
      petalStage.appendChild(p);
    }
    scrollBody.appendChild(petalStage);

    // 1. Sanctum Hero Block
    const heroBlock = node("div", "live-hero-block temple-hero-card");
    heroBlock.id = "templeSecHero";
    heroBlock.appendChild(createMarigoldToranSvg());

    const dearText = isHi ? "समस्त " + state.guest + " सादर आमंत्रित" : "With warm regards to " + state.guest + ",";
    const elderLine = isHi
      ? "दादा-दादी श्रीमती कमला देवी एवं स्व. श्री रघुवीर शर्मा के शुभाशीर्वाद से"
      : "With the divine blessings of Smt. Kamla Devi & Late Shri Raghuveer Sharma";
    heroBlock.append(
      node("p", "live-blessing temple-shloka", "|| वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ||"),
      node("p", "temple-elders", elderLine),
      node("p", "live-dear", dearText)
    );

    const halo = node("div", "temple-crest-halo");
    const crest = node("img", "live-crest");
    crest.src = "assets/mandir-crest.png";
    crest.alt = "";
    halo.appendChild(crest);
    heroBlock.appendChild(halo);

    heroBlock.append(
      node("span", "live-eyebrow", eyebrow),
      node("h2", "live-couple temple-couple", state.couple),
      node("p", "live-note", noteText),
      node("p", "live-date-city", state.date + " · " + state.venue)
    );

    const countdownWrap = node("div", "temple-countdown-grid");
    const targetTime = new Date(selected.isoDate || "2026-11-14T19:00:00").getTime();
    const units = isHi
      ? [["d", "दिन"], ["h", "घंटे"], ["m", "मिनट"], ["s", "सेकंड"]]
      : [["d", "Days"], ["h", "Hrs"], ["m", "Min"], ["s", "Sec"]];
    const unitEls = {};
    units.forEach(([key, label]) => {
      const box = node("div", "temple-cd-box");
      const val = node("strong", "", "00");
      box.append(val, node("span", "", label));
      countdownWrap.appendChild(box);
      unitEls[key] = val;
    });
    const syncCountdown = () => {
      const diff = Math.max(0, targetTime - Date.now());
      unitEls.d.textContent = String(Math.floor(diff / 86400000));
      unitEls.h.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      unitEls.m.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      unitEls.s.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    };
    syncCountdown();
    countdownInterval = window.setInterval(syncCountdown, 1000);
    heroBlock.appendChild(countdownWrap);
    scrollBody.appendChild(heroBlock);

    // 2. Interactive Shubh Diya Ritual
    const diyaCard = node("div", "temple-diya-box" + (state.diyaLit ? " is-lit" : ""));
    diyaCard.appendChild(createDiyaSvg());
    const diyaTitle = node("h3", "live-subhead", isHi ? "शुभ दीप प्रज्वलन" : "Light a Shubh Diya");
    const diyaCopy = node("p", "temple-diya-copy", state.diyaLit
      ? (isHi
          ? "शुभकामनाएं प्रज्वलित हुईं — भगवान श्री गणेश " + state.couple + " के नए जीवन को आलोकित करें।"
          : "Your blessing diya glows brightly for " + state.couple + "!")
      : (isHi
          ? "वर-वधू के सुखद दांपत्य जीवन के लिए शुभ दीपक जलाने हेतु टैप करें।"
          : "Tap below to light an auspicious brass lamp and send your blessings."));
    const diyaBtn = node("button", "temple-diya-btn", state.diyaLit
      ? (isHi ? "दीप प्रज्वलित हुआ ✨" : "Shubh Diya Lit ✨")
      : (isHi ? "दीपक प्रज्वलित करें" : "Tap to Light Shubh Diya"));
    diyaBtn.type = "button";
    diyaBtn.addEventListener("click", () => {
      state.diyaLit = !state.diyaLit;
      if (state.diyaLit && state.sound) playTempleBell();
      renderDemo();
    });
    diyaCard.append(diyaTitle, diyaCopy, diyaBtn);
    scrollBody.appendChild(diyaCard);

    // 3. Story Milestones ("How It Began")
    const storyCard = node("div", "temple-section-card");
    storyCard.appendChild(node("h3", "live-subhead", isHi ? "हमारी कहानी के तीन पड़ाव" : "How It Began"));
    const storySteps = isHi
      ? [
          ["01 · पहली मुलाकात", "उदयपुर के फतेहसागर पर एक कप कॉफ़ी से शुरू हुई अनकही बातें।"],
          ["02 · रोका एवं शगुन", "जयपुर में दोनों परिवारों की मुस्कान और बड़ों के आशीर्वाद।"],
          ["03 · शुभ सप्तपदी", "रामबाग की विरासत के बीच सात फेरों का पावन संगम।"]
        ]
      : [
          ["01 · First Coffee", "One unhurried evening by Fateh Sagar in Udaipur turned into hours of stories."],
          ["02 · Jaipur Roka", "Two families, sweets, marigold garlands, and one effortless yes."],
          ["03 · Saat Phere", "Now we gather beneath Rambagh's sandstone arches with you."]
        ];
    storySteps.forEach(([heading, copy]) => {
      const row = node("div", "temple-story-item");
      row.append(node("strong", "", heading), node("p", "", copy));
      storyCard.appendChild(row);
    });
    scrollBody.appendChild(storyCard);

    // 4. Ceremonies Showcase
    const eventsWrap = node("div", "live-events temple-section-card");
    eventsWrap.id = "templeSecDates";
    eventsWrap.appendChild(node("h3", "live-subhead", isHi ? "मांगलिक कार्यक्रम" : "Ceremonies & Venues"));
    (visibleEvents.length ? visibleEvents : eventPool).forEach((ev, idx) => {
      const item = node("div", "live-event-item temple-event-card");
      const meta = node("div", "temple-event-body");
      meta.append(
        node("span", "temple-event-day", "0" + (idx + 1)),
        node("strong", "", ev.name),
        node("span", "", ev.time + " · " + ev.place),
        node("p", "temple-event-desc", ev.desc || ""),
        node("small", "", (isHi ? "परिधान: " : "Attire: ") + ev.dress)
      );
      const mapLink = node("a", "live-map-link", isHi ? "दिशा देखें" : "Map");
      mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(state.venue);
      item.append(meta, mapLink);
      eventsWrap.appendChild(item);
    });
    scrollBody.appendChild(eventsWrap);

    // 5. Two Families & Gathbandhan + Traditional Printed Card Honours
    const familyCard = node("div", "temple-section-card");
    familyCard.id = "templeSecFamily";
    familyCard.appendChild(node("h3", "live-subhead", isHi ? "दो परिवार, एक पावन आंगन" : "Two Families, One Aangan"));
    const famGrid = node("div", "temple-families-grid");
    const groomCard = node("div", "temple-family-box");
    groomCard.append(
      node("span", "temple-fam-side", isHi ? "वर पक्ष" : "GROOM'S SIDE"),
      node("strong", "", isHi ? "शर्मा परिवार" : "Sharma Family"),
      node("small", "", isHi ? "श्रीमती मीना एवं श्री राजेश शर्मा (जयपुर)" : "Smt. Meena & Shri Rajesh Sharma · Jaipur")
    );
    const brideCard = node("div", "temple-family-box");
    brideCard.append(
      node("span", "temple-fam-side", isHi ? "वधू पक्ष" : "BRIDE'S SIDE"),
      node("strong", "", isHi ? "खंडेलवाल परिवार" : "Khandelwal Family"),
      node("small", "", isHi ? "श्रीमती अलका एवं श्री सुधीर खंडेलवाल (जोधपुर)" : "Smt. Alka & Shri Sudhir Khandelwal · Jodhpur")
    );
    famGrid.append(groomCard, createGathbandhanSvg(), brideCard);
    familyCard.appendChild(famGrid);

    const honorsList = node("div", "temple-honors");
    honorsList.append(
      node("p", "", isHi
        ? "दर्शनाभिलाषी: समस्त शर्मा एवं खंडेलवाल परिवार"
        : "Darshanabhilashi: Entire Sharma & Khandelwal Parivar"),
      node("p", "", isHi
        ? "ननिहाल पक्ष एवं स्वागतोत्सुक: श्री गोपाल अग्रवाल व बंधु"
        : "Nanihal Paksh & Swagatotsuk: Shri Gopal Agarwal & Family")
    );
    const balNote = node("div", "temple-bal-manuhar");
    balNote.append(
      node("span", "", isHi ? "बाल मनुहार" : "BAL MANUHAR"),
      node("strong", "", isHi
        ? "\"मेरे चाचू की शादी में जुलूल-जुलूल आना!\" — चीकू व पीहू"
        : "\"Don't forget to come dance at Chachu's wedding!\" — Chiku & Pihu")
    );
    familyCard.append(honorsList, balNote);
    scrollBody.appendChild(familyCard);

    // 6. Travel & Hospitality Guide
    const travelCard = node("div", "temple-section-card temple-travel-card");
    travelCard.append(
      node("h3", "live-subhead", isHi ? "आगमन एवं ठहराव" : "Getting There & Stay"),
      node("p", "", isHi
        ? "रामबाग गेट नं. 2 पर वैलेट पार्किंग उपलब्ध रहेगी। नवम्बर की शाम सुखद व हल्की ठंडी रहेगी — शॉल साथ रखें।"
        : "Complimentary valet awaits at Rambagh Gate 2. Jaipur November evenings carry a crisp breeze — bring a light shawl.")
    );
    scrollBody.appendChild(travelCard);

    // 7. Interactive RSVP Card
    const rsvpBox = node("div", "live-rsvp temple-rsvp-card");
    rsvpBox.id = "templeSecRsvp";
    rsvpBox.appendChild(node("h3", "live-subhead", isHi ? "कृपया उत्तर दें (RSVP)" : "Will You Join Us?"));

    const attendToggle = node("div", "temple-rsvp-pills");
    const yesPill = node("button", "temple-rsvp-pill" + (state.attending ? " active" : ""), isHi ? "सहर्ष उपस्थित होंगे" : "Joyfully Yes");
    yesPill.type = "button";
    const noPill = node("button", "temple-rsvp-pill" + (!state.attending ? " active" : ""), isHi ? "असमर्थ (शुभकामनाएं)" : "Send Blessings");
    noPill.type = "button";
    attendToggle.append(yesPill, noPill);

    const rsvpName = node("input", "live-rsvp-input");
    rsvpName.type = "text";
    rsvpName.placeholder = isHi ? "आपका नाम" : "Your family name";
    rsvpName.value = state.guest;

    const rsvpBtn = node("a", "live-rsvp-btn", isHi ? "व्हाट्सऐप पर भेजें" : "Send Reply on WhatsApp");
    const syncRsvp = () => {
      const who = rsvpName.value.trim() || state.guest;
      const msg = isHi
        ? (state.attending
            ? "नमस्ते! " + who + " की तरफ़ से " + state.couple + " के शुभ विवाह (" + state.date + ") में सहर्ष शामिल होने की पुष्टि।"
            : "नमस्ते! " + who + " की तरफ़ से " + state.couple + " को हार्दिक शुभकामनाएं (हम इस बार उपस्थित नहीं हो सकेंगे)।")
        : (state.attending
            ? "Hi! " + who + " joyfully confirming attendance for " + state.couple + " (" + state.date + ", " + state.venue + ")."
            : "Hi! " + who + " sending warm blessings to " + state.couple + " (regretfully unable to attend in person).");
      rsvpBtn.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(msg);
    };
    yesPill.addEventListener("click", () => {
      state.attending = true;
      yesPill.classList.add("active");
      noPill.classList.remove("active");
      syncRsvp();
    });
    noPill.addEventListener("click", () => {
      state.attending = false;
      noPill.classList.add("active");
      yesPill.classList.remove("active");
      syncRsvp();
    });
    rsvpName.addEventListener("input", syncRsvp);
    syncRsvp();

    rsvpBox.append(attendToggle, rsvpName, rsvpBtn);
    scrollBody.appendChild(rsvpBox);

    // Sticky Bottom Quick-Jump Dock
    const dock = node("div", "temple-dock");
    const dockTargets = [
      ["templeSecHero", isHi ? "मुख्य" : "Top"],
      ["templeSecDates", isHi ? "तिथि" : "Dates"],
      ["templeSecFamily", isHi ? "परिवार" : "Family"],
      ["templeSecRsvp", "RSVP"]
    ];
    dockTargets.forEach(([targetId, label]) => {
      const btn = node("button", "temple-dock-btn", label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        const el = scrollBody.querySelector("#" + targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      dock.appendChild(btn);
    });

    demoScreenHost.append(toolbar, scrollBody, dock);
  };

  const renderDemo = () => {
    if (countdownInterval) {
      window.clearInterval(countdownInterval);
      countdownInterval = null;
    }
    demoScreenHost.innerHTML = "";
    demoScreenHost.style.setProperty("--tpl-surface", selected.surface);
    demoScreenHost.style.setProperty("--tpl-ink", selected.ink);
    demoScreenHost.style.setProperty("--tpl-accent", selected.accent);
    demoScreenHost.style.setProperty("--tpl-gold", selected.gold);
    demoScreenHost.classList.toggle("is-elder-text", state.largeText);
    demoScreenHost.classList.toggle("is-quiet", selected.ritual === "quiet");
    demoScreenHost.classList.toggle("is-temple-archway", selected.slug === "temple-archway");

    if (selected.slug === "temple-archway") {
      renderTempleArchwayDemo();
      return;
    }

    const hiData = selected.hi || {};
    const isHi = state.lang === "hi";
    const eyebrow = isHi && hiData.eyebrow ? hiData.eyebrow : selected.eyebrow;
    const noteText = isHi && hiData.note ? hiData.note : selected.note;
    const ritualPrompt = isHi && hiData.ritualLabel ? hiData.ritualLabel : selected.ritualLabel;
    const eventPool = isHi && hiData.events ? hiData.events : selected.events;
    const visibleEvents = allowedEvents
      ? eventPool.filter((ev) => allowedEvents.includes(ev.id))
      : eventPool;

    if (!state.opened) {
      const cover = node("div", "live-cover");
      const guestLine = isHi
        ? "समस्त " + state.guest + " सादर आमंत्रित"
        : "Dear " + state.guest + ",";
      cover.appendChild(node("span", "live-cover-guest", guestLine));
      cover.appendChild(node("span", "live-cover-seal", selected.ritual === "bell" ? "ॐ" : "BB"));
      cover.append(
        node("span", "live-cover-eyebrow", eyebrow),
        node("strong", "live-cover-title", state.couple),
        node("span", "live-cover-meta", state.date + " · " + state.venue)
      );
      const openBtn = node("button", "live-open-btn", ritualPrompt || "Tap to open invitation");
      openBtn.type = "button";
      openBtn.addEventListener("click", () => {
        state.opened = true;
        renderDemo();
      });
      cover.appendChild(openBtn);
      demoScreenHost.appendChild(cover);
      return;
    }

    const toolbar = node("div", "live-toolbar");
    const langBtn = node("button", "live-chip", isHi ? "English" : "हिंदी");
    langBtn.type = "button";
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "hi" : "en";
      renderDemo();
    });

    const elderBtn = node("button", "live-chip" + (state.largeText ? " active" : ""), state.largeText ? "Aa" : "Aa+");
    elderBtn.type = "button";
    elderBtn.title = "Bigger text for elders";
    elderBtn.addEventListener("click", () => {
      state.largeText = !state.largeText;
      renderDemo();
    });

    toolbar.append(langBtn, elderBtn);
    if (selected.ritual !== "quiet") {
      const replayBtn = node("button", "live-chip", isHi ? "फिर से खोलें" : "Replay");
      replayBtn.type = "button";
      replayBtn.addEventListener("click", () => {
        state.opened = false;
        renderDemo();
      });
      toolbar.appendChild(replayBtn);
    }

    const scrollBody = node("div", "live-scroll");

    const heroBlock = node("div", "live-hero-block");
    const dearText = isHi ? "प्रिय " + state.guest + "," : "Dear " + state.guest + ",";
    heroBlock.append(
      node("p", "live-dear", dearText),
      node("p", "live-blessing", selected.blessing)
    );
    heroBlock.append(
      node("span", "live-eyebrow", eyebrow),
      node("h2", "live-couple", state.couple),
      node("p", "live-note", noteText),
      node("p", "live-date-city", state.date + " · " + state.venue)
    );

    const targetTime = new Date(selected.isoDate || "2026-12-12T19:00:00").getTime();
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const countdownBox = node("div", "live-countdown", (isHi ? "शेष समय: " : "Countdown: ") + days + "d · " + hrs + "h");
    heroBlock.appendChild(countdownBox);
    scrollBody.appendChild(heroBlock);

    const eventsWrap = node("div", "live-events");
    eventsWrap.appendChild(node("h3", "live-subhead", isHi ? "कार्यक्रम विवरण" : "Schedule & Venues"));
    (visibleEvents.length ? visibleEvents : eventPool).forEach((ev) => {
      const item = node("div", "live-event-item");
      item.append(
        node("strong", "", ev.name),
        node("span", "", ev.time + " · " + ev.place),
        node("small", "", (isHi ? "परिधान: " : "Attire: ") + ev.dress)
      );
      const mapLink = node("a", "live-map-link", isHi ? "दिशा देखें" : "Google Maps");
      mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(state.venue);
      item.appendChild(mapLink);
      eventsWrap.appendChild(item);
    });
    scrollBody.appendChild(eventsWrap);

    const rsvpBox = node("div", "live-rsvp");
    rsvpBox.appendChild(node("h3", "live-subhead", isHi ? "कृपया उत्तर दें (RSVP)" : "RSVP on WhatsApp"));
    const rsvpName = node("input", "live-rsvp-input");
    rsvpName.type = "text";
    rsvpName.placeholder = isHi ? "आपका नाम" : "Your name";
    rsvpName.value = state.guest;

    const rsvpBtn = node("a", "live-rsvp-btn", isHi ? "व्हाट्सऐप पर भेजें" : "Confirm Attendance");
    const syncRsvp = () => {
      const who = rsvpName.value.trim() || state.guest;
      const msg = isHi
        ? "नमस्ते! " + who + " की तरफ़ से " + state.couple + " के समारोह (" + state.date + ") में शामिल होने की पुष्टि।"
        : "Hi! " + who + " confirming attendance for " + state.couple + " (" + state.date + ", " + state.venue + ").";
      rsvpBtn.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(msg);
    };
    rsvpName.addEventListener("input", syncRsvp);
    syncRsvp();

    rsvpBox.append(rsvpName, rsvpBtn);
    scrollBody.appendChild(rsvpBox);

    demoScreenHost.append(toolbar, scrollBody);
  };

  [coupleInput, dateInput, venueInput, guestInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      state.couple = (coupleInput && coupleInput.value.trim()) || selected.couple;
      state.date = (dateInput && dateInput.value.trim()) || selected.date;
      state.venue = (venueInput && venueInput.value.trim()) || selected.venue;
      state.guest = (guestInput && guestInput.value.trim()) || "Sharma Parivar";
      renderDemo();
    });
  });

  renderDemo();
}

// Personalized Bulk Guest Link Maker (share.html).
const shareForm = document.querySelector("#guestLinkMaker");
if (shareForm) {
  const params = new URLSearchParams(window.location.search);
  const designSelect = document.querySelector("#shareDesign");
  const coupleInput = document.querySelector("#shareCouple");
  const dateInput = document.querySelector("#shareDate");
  const venueInput = document.querySelector("#shareVenue");
  const langSelect = document.querySelector("#shareLang");
  const guestTextarea = document.querySelector("#shareGuests");
  const eventsBox = document.querySelector("#shareEvents");
  const outputList = document.querySelector("#shareOutput");
  const generateBtn = document.querySelector("#shareGenerate");

  templates.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.slug;
    opt.textContent = t.name + " (" + t.occasionLabel + ")";
    designSelect.appendChild(opt);
  });

  const initialDesign = params.get("design");
  if (initialDesign && templates.some((t) => t.slug === initialDesign)) {
    designSelect.value = initialDesign;
  }

  const syncTemplateDefaults = () => {
    const t = templates.find((item) => item.slug === designSelect.value) || templates[0];
    coupleInput.value = t.couple;
    dateInput.value = t.date;
    venueInput.value = t.venue;
    eventsBox.innerHTML = "";
    t.events.forEach((ev) => {
      const label = node("label", "share-event-pill");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = ev.id;
      cb.checked = true;
      label.append(cb, document.createTextNode(" " + ev.name));
      eventsBox.appendChild(label);
    });
  };

  designSelect.addEventListener("change", () => {
    syncTemplateDefaults();
    renderLinks();
  });

  document.querySelectorAll("[data-sample-guests]").forEach((btn) => {
    btn.addEventListener("click", () => {
      guestTextarea.value = btn.dataset.sampleGuests.replace(/\|/g, "\n");
      renderLinks();
    });
  });

  const renderLinks = () => {
    outputList.innerHTML = "";
    const guests = guestTextarea.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const checkedEvents = [...eventsBox.querySelectorAll("input:checked")].map((cb) => cb.value);
    const lang = langSelect.value;

    if (!guests.length) {
      outputList.appendChild(node("p", "share-empty", "Add at least one guest or family name above to generate personalized links."));
      return;
    }

    guests.forEach((guest) => {
      const q = new URLSearchParams({
        design: designSelect.value,
        to: guest,
        couple: coupleInput.value.trim(),
        date: dateInput.value.trim(),
        venue: venueInput.value.trim(),
        lang
      });
      if (checkedEvents.length) q.set("events", checkedEvents.join(","));

      const url = new URL("demo.html?" + q.toString(), window.location.href).href;
      const row = node("div", "share-row");
      const info = node("div", "share-row-info");
      info.append(node("strong", "", guest), node("small", "", url));

      const btns = node("div", "share-row-actions");
      const openBtn = node("a", "share-mini-btn", "Preview");
      openBtn.href = url;

      const copyBtn = node("button", "share-mini-btn", "Copy Link");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => { copyBtn.textContent = "Copy Link"; }, 1400);
      });

      const waBtn = node("a", "share-mini-btn wa", "WhatsApp");
      const waMsg = lang === "hi"
        ? "नमस्ते " + guest + " जी! " + coupleInput.value.trim() + " के समारोह का व्यक्तिगत निमंत्रण: " + url
        : "Namaste " + guest + "! Here is your personal invitation for " + coupleInput.value.trim() + ": " + url;
      waBtn.href = "https://wa.me/?text=" + encodeURIComponent(waMsg);

      btns.append(openBtn, copyBtn, waBtn);
      row.append(info, btns);
      outputList.appendChild(row);
    });
  };

  [coupleInput, dateInput, venueInput, langSelect, guestTextarea].forEach((el) => {
    el.addEventListener("input", renderLinks);
  });
  eventsBox.addEventListener("change", renderLinks);
  generateBtn.addEventListener("click", renderLinks);

  syncTemplateDefaults();
  renderLinks();
}

// Smooth exclusive FAQ accordion transitions (opening one smoothly closes the previous).
(function initFaqAccordion() {
  const faqItems = [...document.querySelectorAll("#faq .questions details")];
  if (!faqItems.length) return;

  const timers = new WeakMap();

  const closeDetails = (details) => {
    if (!details.classList.contains("is-open") && !details.open) return;
    const prev = timers.get(details);
    if (prev) window.clearTimeout(prev);

    details.classList.remove("is-open");
    const timer = window.setTimeout(() => {
      if (!details.classList.contains("is-open")) details.open = false;
      timers.delete(details);
    }, 360);
    timers.set(details, timer);
  };

  const openDetails = (details) => {
    const prev = timers.get(details);
    if (prev) {
      window.clearTimeout(prev);
      timers.delete(details);
    }
    details.open = true;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => details.classList.add("is-open"));
    });
  };

  faqItems.forEach((details) => {
    const summary = details.querySelector("summary");
    if (!summary) return;

    if (details.open) details.classList.add("is-open");

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.classList.contains("is-open")) {
        closeDetails(details);
      } else {
        faqItems.forEach((other) => {
          if (other !== details) closeDetails(other);
        });
        openDetails(details);
      }
    });
  });
})();

// Multi-step Invitation Order Builder (start.html).
(function initOrderBuilder() {
  const builderRoot = document.querySelector("#orderBuilder");
  if (!builderRoot) return;

  const params = new URLSearchParams(window.location.search);
  const plans = [
    { id: "shagun", name: "Shagun", hi: "शगुन", price: "₹999", desc: "Single-day function · Ready in 1 day" },
    { id: "parivar", name: "Parivar", hi: "परिवार", price: "₹1,999", desc: "Multi-function · Bilingual + stories", badge: "POPULAR" },
    { id: "bespoke", name: "Bespoke", hi: "बीस्पोक", price: "Custom", desc: "Blank canvas · Custom art & domain" }
  ];

  const occasionOptions = [
    { label: "Shaadi & Vivah", hi: "शादी / विवाह", filter: "shaadi" },
    { label: "Sagai & Roka", hi: "सगाई / रोका", filter: "sagai" },
    { label: "Griha Pravesh", hi: "गृह प्रवेश", filter: "griha-pravesh" },
    { label: "Namkaran", hi: "नामकरण", filter: "celebrations" },
    { label: "Janamdin (Birthday)", hi: "जन्मदिन", filter: "celebrations" },
    { label: "Saalgirah (Anniversary)", hi: "सालगिरह", filter: "milestones" },
    { label: "Mata ki Chowki / Katha", hi: "चौकी / कथा", filter: "devotional" },
    { label: "Udghatan / Opening", hi: "उद्घाटन", filter: "milestones" },
    { label: "Shraddhanjali (No Music)", hi: "श्रद्धांजलि", filter: "milestones" },
    { label: "Other Family Function", hi: "अन्य उत्सव", filter: "all" }
  ];

  const initialPlan = params.get("plan");
  const initialDesign = params.get("design");

  const state = {
    step: 1,
    planId: plans.some((p) => p.id === initialPlan) ? initialPlan : "shagun",
    occasion: "",
    occasionFilter: "all",
    firstName: "",
    lastName: "",
    date: "",
    dateNotFixed: false,
    designSlug: templates.some((t) => t.slug === initialDesign) ? initialDesign : "",
    designFilter: "recommended",
    language: "",
    otherLanguage: "",
    guestCount: "",
    city: "",
    otherCity: ""
  };

  const planBadgeEl = document.querySelector("#builderActivePlanBadge");
  const stepCountEl = document.querySelector("#builderStepCount");
  const dots = [...document.querySelectorAll("[data-step-dot]")];
  const panels = [...document.querySelectorAll("[data-step-panel]")];
  const occasionsBox = document.querySelector("#builderOccasions");
  const firstInput = document.querySelector("#builderFirstName");
  const lastInput = document.querySelector("#builderLastName");
  const dateInput = document.querySelector("#builderDate");
  const dateNotFixedEl = document.querySelector("#builderDateNotFixed");
  const dateReqMark = document.querySelector("#builderDateReqMark");
  const designsGrid = document.querySelector("#builderDesignsGrid");
  const designFilterBtns = [...document.querySelectorAll("[data-builder-filter]")];
  const langBtns = [...document.querySelectorAll("[data-lang-choice]")];
  const otherLangWrap = document.querySelector("#builderOtherLangWrap");
  const otherLangInput = document.querySelector("#builderOtherLangInput");
  const guestBtns = [...document.querySelectorAll("[data-guests-choice]")];
  const planGrid = document.querySelector("#builderPlanGrid");
  const autoNameEl = document.querySelector("#builderAutoFullName");
  const citySelect = document.querySelector("#builderCitySelect");
  const otherCityWrap = document.querySelector("#builderOtherCityWrap");
  const otherCityInput = document.querySelector("#builderOtherCityInput");
  const summaryGridEl = document.querySelector("#builderSummaryGrid");
  const msgPreviewEl = document.querySelector("#builderMessagePreview");
  const copyMsgBtn = document.querySelector("#builderCopyMsg");
  const sendWaBtn = document.querySelector("#builderSendWa");
  const errorEl = document.querySelector("#builderError");
  const prevBtn = document.querySelector("#builderPrevBtn");
  const nextBtn = document.querySelector("#builderNextBtn");

  const getPlan = () => plans.find((p) => p.id === state.planId) || plans[0];

  const showError = (msg) => {
    if (!errorEl) return;
    if (!msg) {
      errorEl.textContent = "";
      errorEl.classList.add("is-hidden");
    } else {
      errorEl.textContent = msg;
      errorEl.classList.remove("is-hidden");
    }
  };

  const syncHeaderBar = () => {
    const p = getPlan();
    if (planBadgeEl) planBadgeEl.textContent = "Plan: " + p.name + " (" + p.hi + ") · " + p.price;
    if (stepCountEl) stepCountEl.textContent = "Step " + state.step + " of 6";
    dots.forEach((dot) => {
      const n = Number(dot.dataset.stepDot);
      dot.classList.toggle("is-active", n === state.step);
      dot.classList.toggle("is-done", n < state.step);
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", Number(panel.dataset.stepPanel) === state.step);
    });
    if (prevBtn) prevBtn.disabled = state.step === 1;
    if (nextBtn) nextBtn.style.display = state.step === 6 ? "none" : "inline-flex";
  };

  const formatReadableDate = (raw) => {
    if (state.dateNotFixed || !raw) return "Not fixed yet";
    const parsed = new Date(raw + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return raw;
    return parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  };

  const getFinalCity = () => {
    if (state.city === "Other") return state.otherCity.trim();
    return state.city;
  };

  const getFinalLanguage = () => {
    if (state.language === "Other") return state.otherLanguage.trim();
    return state.language;
  };

  const syncStep6Summary = () => {
    const fullName = [state.firstName.trim(), state.lastName.trim()].filter(Boolean).join(" ");
    if (autoNameEl) autoNameEl.value = fullName;

    const chosenDesign = templates.find((t) => t.slug === state.designSlug);
    const designName = chosenDesign ? chosenDesign.name : "Not selected";
    const plan = getPlan();
    const cityLabel = getFinalCity() || "(Please select your city above)";
    const langLabel = getFinalLanguage() || "English";
    const guestLabel = state.guestCount || "Not specified";
    const dateLabel = formatReadableDate(state.date);

    const summaryText = [
      "Namaste Bandhan Blooms!",
      "Main aapse ek digital invitation banwana chahta/chahti hoon.",
      "",
      "- Mera Naam: " + (fullName || "Not provided"),
      "- Occasion: " + (state.occasion || "Not selected"),
      "- Occasion Date: " + dateLabel,
      "- City: " + cityLabel,
      "- Design Selected: " + designName,
      "- Language & Guests: " + langLabel + " · " + guestLabel,
      "- Plan Selected: " + plan.name + " (" + plan.hi + ") — " + plan.price
    ].join("\n");

    if (summaryGridEl) {
      summaryGridEl.innerHTML = "";
      const summaryPairs = [
        ["Occasion", state.occasion || "—"],
        ["Date", dateLabel],
        ["City", getFinalCity() || "Pending selection"],
        ["Design", designName],
        ["Language & Guests", langLabel + " · " + guestLabel],
        ["Plan", plan.name + " (" + plan.hi + ") · " + plan.price]
      ];
      summaryPairs.forEach(([k, v]) => {
        const chip = node("div", "builder-summary-item");
        chip.append(node("span", "", k), node("strong", "", v));
        summaryGridEl.appendChild(chip);
      });
    }

    if (msgPreviewEl) msgPreviewEl.textContent = summaryText;
    if (sendWaBtn) {
      sendWaBtn.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(summaryText);
    }
  };

  // Step 1: Occasion tiles
  if (occasionsBox) {
    occasionOptions.forEach((opt) => {
      const btn = node("button", "builder-choice-card");
      btn.type = "button";
      btn.append(
        node("span", "builder-choice-en", opt.label),
        node("span", "builder-choice-hi", opt.hi)
      );
      btn.addEventListener("click", () => {
        state.occasion = opt.label;
        state.occasionFilter = opt.filter;
        [...occasionsBox.children].forEach((el) => el.classList.toggle("is-selected", el === btn));
        showError("");
        renderDesignsStep();
      });
      occasionsBox.appendChild(btn);
    });
  }

  // Step 2: Mandatory First & Last name + optional unfixed date
  if (firstInput) {
    firstInput.addEventListener("input", () => {
      state.firstName = firstInput.value;
      showError("");
    });
  }
  if (lastInput) {
    lastInput.addEventListener("input", () => {
      state.lastName = lastInput.value;
      showError("");
    });
  }
  if (dateInput && dateNotFixedEl) {
    dateInput.addEventListener("input", () => {
      state.date = dateInput.value;
      if (state.date && dateNotFixedEl.checked) {
        dateNotFixedEl.checked = false;
        state.dateNotFixed = false;
        dateInput.disabled = false;
        if (dateReqMark) dateReqMark.style.display = "inline";
      }
      showError("");
    });
    dateNotFixedEl.addEventListener("change", () => {
      state.dateNotFixed = dateNotFixedEl.checked;
      dateInput.disabled = state.dateNotFixed;
      if (state.dateNotFixed) {
        state.date = "";
        dateInput.value = "";
      }
      if (dateReqMark) dateReqMark.style.display = state.dateNotFixed ? "none" : "inline";
      showError("");
    });
  }

  // Step 3: Design grid
  const renderDesignsStep = () => {
    if (!designsGrid) return;
    designsGrid.innerHTML = "";
    let pool = templates;
    if (state.designFilter === "recommended" && state.occasionFilter && state.occasionFilter !== "all") {
      const matched = templates.filter((t) => t.occasion === state.occasionFilter);
      if (matched.length) pool = matched;
    }

    pool.forEach((tpl) => {
      const card = node("div", "builder-design-card" + (state.designSlug === tpl.slug ? " is-selected" : ""));
      const thumbWrap = node("div", "builder-design-thumb");
      thumbWrap.appendChild(createPhonePreview(tpl));

      const meta = node("div", "builder-design-meta");
      meta.append(
        node("span", "builder-design-cat", tpl.occasionLabel.toUpperCase()),
        node("strong", "", tpl.name)
      );

      const btnRow = node("div", "builder-design-actions");
      const pickBtn = node("button", "builder-pick-btn", state.designSlug === tpl.slug ? "Selected ✓" : "Select Design");
      pickBtn.type = "button";
      pickBtn.addEventListener("click", () => {
        state.designSlug = tpl.slug;
        showError("");
        renderDesignsStep();
      });

      const demoLink = node("a", "builder-demo-mini", "Live Demo");
      demoLink.href = "demo.html?design=" + encodeURIComponent(tpl.slug);

      btnRow.append(pickBtn, demoLink);
      card.append(thumbWrap, meta, btnRow);
      designsGrid.appendChild(card);
    });
  };

  designFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.designFilter = btn.dataset.builderFilter;
      designFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderDesignsStep();
    });
  });

  // Step 4: Language & Guest Count
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.language = btn.dataset.langChoice;
      langBtns.forEach((b) => b.classList.toggle("is-selected", b === btn));
      if (otherLangWrap) otherLangWrap.classList.toggle("is-hidden", state.language !== "Other");
      showError("");
    });
  });
  if (otherLangInput) {
    otherLangInput.addEventListener("input", () => {
      state.otherLanguage = otherLangInput.value;
      showError("");
    });
  }
  guestBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.guestCount = btn.dataset.guestsChoice;
      guestBtns.forEach((b) => b.classList.toggle("is-selected", b === btn));
      showError("");
    });
  });

  // Step 5: Plan Confirmation Grid
  const renderPlanStep = () => {
    if (!planGrid) return;
    planGrid.innerHTML = "";
    plans.forEach((p) => {
      const card = node("button", "builder-plan-card" + (state.planId === p.id ? " is-selected" : ""));
      card.type = "button";
      const top = node("div", "package-tier-row");
      top.append(node("span", "package-tier", p.name.toUpperCase()), node("span", "package-tier-hi", p.hi));
      card.append(
        top,
        node("strong", "builder-plan-price", p.price),
        node("p", "builder-plan-desc", p.desc),
        node("span", "builder-plan-state", state.planId === p.id ? "Selected ✓" : "Switch to " + p.name)
      );
      card.addEventListener("click", () => {
        state.planId = p.id;
        syncHeaderBar();
        renderPlanStep();
        syncStep6Summary();
      });
      planGrid.appendChild(card);
    });
  };

  // Step 6: City selector + Send validation
  if (citySelect) {
    citySelect.addEventListener("change", () => {
      state.city = citySelect.value;
      if (otherCityWrap) otherCityWrap.classList.toggle("is-hidden", state.city !== "Other");
      showError("");
      syncStep6Summary();
    });
  }
  if (otherCityInput) {
    otherCityInput.addEventListener("input", () => {
      state.otherCity = otherCityInput.value;
      showError("");
      syncStep6Summary();
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", () => {
      if (!getFinalCity()) {
        showError("Please select or enter your city before copying the message.");
        return;
      }
      if (navigator.clipboard && msgPreviewEl) {
        navigator.clipboard.writeText(msgPreviewEl.textContent);
      }
      copyMsgBtn.textContent = "Copied!";
      window.setTimeout(() => { copyMsgBtn.textContent = "Copy Message"; }, 1400);
    });
  }

  if (sendWaBtn) {
    sendWaBtn.addEventListener("click", (event) => {
      if (!getFinalCity()) {
        event.preventDefault();
        showError("Please select your city to complete your message before sending on WhatsApp.");
        if (citySelect) citySelect.focus();
      }
    });
  }

  const validateCurrentStep = () => {
    if (state.step === 1 && !state.occasion) {
      showError("Please choose the celebration occasion to continue.");
      return false;
    }
    if (state.step === 2) {
      if (!state.firstName.trim()) {
        showError("Please enter your First Name.");
        if (firstInput) firstInput.focus();
        return false;
      }
      if (!state.lastName.trim()) {
        showError("Please enter your Last Name.");
        if (lastInput) lastInput.focus();
        return false;
      }
      if (!state.dateNotFixed && !state.date) {
        showError("Please choose an Occasion Date, or tick 'Date is not fixed yet'.");
        if (dateInput) dateInput.focus();
        return false;
      }
    }
    if (state.step === 3 && !state.designSlug) {
      showError("Please select a design template to continue.");
      return false;
    }
    if (state.step === 4) {
      if (!state.language) {
        showError("Please select your preferred invitation language.");
        return false;
      }
      if (state.language === "Other" && !state.otherLanguage.trim()) {
        showError("Please type which regional language you need.");
        if (otherLangInput) otherLangInput.focus();
        return false;
      }
      if (!state.guestCount) {
        showError("Please select your approximate guest count.");
        return false;
      }
    }
    showError("");
    return true;
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.step > 1) {
        state.step -= 1;
        showError("");
        syncHeaderBar();
        builderRoot.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (!validateCurrentStep()) return;
      if (state.step < 6) {
        state.step += 1;
        if (state.step === 5) renderPlanStep();
        if (state.step === 6) syncStep6Summary();
        syncHeaderBar();
        builderRoot.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  renderDesignsStep();
  renderPlanStep();
  syncHeaderBar();
})();

// Unified bespoke footer across all pages (Bandhan Blooms luxury theme).
(function initSiteFooter() {
  const footerHosts = [...document.querySelectorAll("footer.bb-footer")];
  if (!footerHosts.length) return;

  const toranMarkup =
    '<svg class="bb-footer-toran" viewBox="0 0 1200 136" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
    '<defs>' +
    '<radialGradient id="bbMarigoldOuter" cx="42%" cy="38%" r="62%"><stop offset="0%" stop-color="#fdba74"/><stop offset="48%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/></radialGradient>' +
    '<radialGradient id="bbMarigoldMid" cx="42%" cy="38%" r="60%"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#c2410c"/></radialGradient>' +
    '<radialGradient id="bbMarigoldCenter" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="65%" stop-color="#facc15"/><stop offset="100%" stop-color="#9a3412"/></radialGradient>' +
    '<linearGradient id="bbLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3a9159"/><stop offset="55%" stop-color="#1e5c35"/><stop offset="100%" stop-color="#0d301a"/></linearGradient>' +
    '<linearGradient id="bbGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>' +
    '<linearGradient id="bbMograGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fffdf8"/><stop offset="65%" stop-color="#f5e6cf"/><stop offset="100%" stop-color="#c29c68"/></linearGradient>' +
    '<linearGradient id="bbTasselGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e11d48"/><stop offset="60%" stop-color="#881337"/><stop offset="100%" stop-color="#4c0519"/></linearGradient>' +
    '<g id="bbFlower">' +
    '<path d="M0-14 C2.8-11 5.8-13.5 8-10.5 C11-9.8 10.8-6 13.8-4 C11.8-1.2 13.8 2.8 10.8 5.8 C11.8 9 7.8 10.8 5 12.8 C2.2 10.8 -2.2 10.8 -5 12.8 C-7.8 10.8 -11.8 9 -10.8 5.8 C-13.8 2.8 -11.8-1.2 -13.8-4 C-10.8-6 -11-9.8 -8-10.5 C-5.8-13.5 -2.8-11 0-14Z" fill="url(#bbMarigoldOuter)" stroke="#7c2d12" stroke-width=".6"/>' +
    '<path d="M0-8.6 L2.4-6.2 L5.8-6.4 L6.1-3 L8.8-1 L6.4 1.9 L6.4 5.4 L3 5.9 L0.8 8.6 L-1.9 6.2 L-5.4 6.1 L-5.8 2.7 L-8.6 0.6 L-6.2-2.2 L-6.1-5.8 L-2.7-6.1Z" fill="url(#bbMarigoldMid)" stroke="#b45309" stroke-width=".45"/>' +
    '<path d="M0-3.8 L1.8-1.8 L3.8 0 L1.8 1.8 L0 3.8 L-1.8 1.8 L-3.8 0 L-1.8-1.8Z" fill="url(#bbMarigoldCenter)"/>' +
    '</g>' +
    '<g id="bbMangoLeaf">' +
    '<path d="M0 0 C5.5 5 6.5 15.5 0 24 C-6.5 15.5 -5.5 5 0 0Z" fill="url(#bbLeafGrad)" stroke="#0f361e" stroke-width=".65"/>' +
    '<path d="M0 2 L0 21 M0 9 L2.6 12 M0 13 L-2.6 16" stroke="#86efac" stroke-width=".55" opacity=".55" fill="none"/>' +
    '</g>' +
    '<g id="bbMograBud">' +
    '<path d="M-2.3-4.6 L0-2.1 L2.3-4.6 L1.4-6.2 L-1.4-6.2Z" fill="#2d7a47"/>' +
    '<path d="M0-4.2 C2.7-1.6 3.1 2.2 0 5.4 C-3.1 2.2 -2.7-1.6 0-4.2Z" fill="url(#bbMograGrad)" stroke="#b6915e" stroke-width=".45"/>' +
    '</g>' +
    '<g id="bbTasselDrop">' +
    '<line x1="0" y1="0" x2="0" y2="34" stroke="#d9a44e" stroke-width="1.35"/>' +
    '<use href="#bbMograBud" transform="translate(0 8) scale(.85)"/>' +
    '<use href="#bbFlower" transform="translate(0 19) scale(.54)"/>' +
    '<use href="#bbMograBud" transform="translate(0 28) scale(.78)"/>' +
    '<path d="M-4.2 32 Q0 28.5 4.2 32 L5.2 36.5 L-5.2 36.5 Z" fill="url(#bbGoldGrad)" stroke="#78350f" stroke-width=".45"/>' +
    '<path d="M-4.6 36.5 L4.6 36.5 L7 55 Q0 58 -7 55 Z" fill="url(#bbTasselGrad)"/>' +
    '<path d="M-2.2 36.5 L-3 54.5 M0 36.5 L0 56 M2.2 36.5 L3 54.5" stroke="#fda4af" stroke-width=".55" opacity=".52"/>' +
    '</g>' +
    '<g id="bbToranLoop">' +
    '<path d="M0 4 Q100 66 200 4" fill="none" stroke="#184d2c" stroke-width="4.4"/>' +
    '<path d="M0 4 Q100 66 200 4" fill="none" stroke="#d4a44d" stroke-width="1.1" stroke-dasharray="6 4" opacity=".65"/>' +
    '<use href="#bbMangoLeaf" transform="translate(22 14) rotate(22)"/>' +
    '<use href="#bbMangoLeaf" transform="translate(66 36) rotate(12)"/>' +
    '<use href="#bbMangoLeaf" transform="translate(134 36) rotate(-12)"/>' +
    '<use href="#bbMangoLeaf" transform="translate(178 14) rotate(-22)"/>' +
    '<use href="#bbMangoLeaf" transform="translate(100 41) scale(1.08)"/>' +
    '<use href="#bbTasselDrop" transform="translate(0 12)"/>' +
    '<use href="#bbTasselDrop" transform="translate(100 48) scale(1.06)"/>' +
    '<use href="#bbMograBud" transform="translate(28 24) rotate(16)"/>' +
    '<use href="#bbMograBud" transform="translate(52 36) rotate(8)"/>' +
    '<use href="#bbMograBud" transform="translate(76 44) rotate(4)"/>' +
    '<use href="#bbMograBud" transform="translate(124 44) rotate(-4)"/>' +
    '<use href="#bbMograBud" transform="translate(148 36) rotate(-8)"/>' +
    '<use href="#bbMograBud" transform="translate(172 24) rotate(-16)"/>' +
    '<use href="#bbFlower" transform="translate(16 14) scale(.78)"/>' +
    '<use href="#bbFlower" transform="translate(40 28) scale(.86)"/>' +
    '<use href="#bbFlower" transform="translate(64 38) scale(.9)"/>' +
    '<use href="#bbFlower" transform="translate(86 43) scale(.82)"/>' +
    '<use href="#bbFlower" transform="translate(114 43) scale(.82)"/>' +
    '<use href="#bbFlower" transform="translate(136 38) scale(.9)"/>' +
    '<use href="#bbFlower" transform="translate(160 28) scale(.86)"/>' +
    '<use href="#bbFlower" transform="translate(184 14) scale(.78)"/>' +
    '<use href="#bbFlower" transform="translate(100 44) scale(1.02)"/>' +
    '<use href="#bbFlower" transform="translate(0 7) scale(1.05)"/>' +
    '<use href="#bbFlower" transform="translate(200 7) scale(1.05)"/>' +
    '</g>' +
    '</defs>' +
    '<use href="#bbToranLoop" x="0"/><use href="#bbToranLoop" x="200"/><use href="#bbToranLoop" x="400"/>' +
    '<use href="#bbToranLoop" x="600"/><use href="#bbToranLoop" x="800"/><use href="#bbToranLoop" x="1000"/>' +
    '</svg>';

  const waSvg = '<svg class="bb-footer-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + whatsappIconPath + '"/></svg>';
  const phoneSvg = '<svg class="bb-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L9.1 10.9a16 16 0 0 0 4 4l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';
  const mailSvg = '<svg class="bb-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const instagramSvg = '<svg class="bb-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4Z"/><path d="M17.5 6.5h.01" stroke-linecap="round" stroke-width="2.2"/></svg>';
  const facebookSvg = '<svg class="bb-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 3h3v4h-3c-1.1 0-1 .9-1 2v2h4l-.6 4H14v7h-4v-7H7v-4h3V8.5C10 5.4 11.9 3 15 3Z" stroke-linejoin="round"/></svg>';

  // Placeholder social profile links — update Instagram and Facebook URLs once your pages are live.
  const instagramProfileUrl = "https://www.instagram.com/";
  const facebookProfileUrl = "https://www.facebook.com/";

  const footerHtml =
    toranMarkup +
    '<div class="bb-footer-inner">' +
    '<div class="bb-footer-main">' +
    '<div class="bb-footer-brand">' +
    '<div class="bb-footer-lockup">' +
    '<svg class="bb-footer-crown-svg" viewBox="0 0 260 54" aria-hidden="true">' +
    '<path d="M16 48 C48 34, 82 22, 130 14 C178 22, 212 34, 244 48" fill="none" stroke="currentColor" stroke-width="1.25" opacity=".82"/>' +
    '<path d="M44 48 C72 38, 98 28, 130 22 C162 28, 188 38, 216 48" fill="none" stroke="currentColor" stroke-width=".85" opacity=".5"/>' +
    '<path d="M130 2 C133 8, 136 12, 130 18 C124 12, 127 8, 130 2 Z" fill="currentColor"/>' +
    '<path d="M130 18 C122 10, 114 10, 110 17 C118 19, 125 19, 130 18 Z" fill="currentColor" opacity=".82"/>' +
    '<path d="M130 18 C138 10, 146 10, 150 17 C142 19, 135 19, 130 18 Z" fill="currentColor" opacity=".82"/>' +
    '<path d="M76 34 C72 28, 66 28, 62 34 C68 35, 73 35, 76 34 Z M184 34 C188 28, 194 28, 198 34 C192 35, 187 35, 184 34 Z" fill="currentColor" opacity=".68"/>' +
    '<path d="M16 45 L20 48 L16 51 L12 48 Z M244 45 L248 48 L244 51 L240 48 Z" fill="currentColor" opacity=".78"/>' +
    '</svg>' +
    '<div class="bb-footer-plaque-wrap">' +
    '<svg class="bb-footer-wing-svg" viewBox="0 0 28 32" aria-hidden="true"><path d="M26 16 C18 8, 8 10, 4 16 C8 22, 18 24, 26 16 Z M20 16 C16 12, 11 13, 8 16 C11 19, 16 20, 20 16 Z" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M2 16 L6 13 L10 16 L6 19 Z" fill="currentColor"/></svg>' +
    '<span class="bb-footer-brand-pill">' +
    '<img class="bb-footer-crest-pill" src="assets/bandhan-blooms-icon.png" alt="">' +
    '<img class="bb-footer-wordmark-img" src="assets/bandhan-blooms-wordmark.png" alt="Bandhan Blooms">' +
    '</span>' +
    '<svg class="bb-footer-wing-svg bb-footer-wing-right" viewBox="0 0 28 32" aria-hidden="true"><path d="M26 16 C18 8, 8 10, 4 16 C8 22, 18 24, 26 16 Z M20 16 C16 12, 11 13, 8 16 C11 19, 16 20, 20 16 Z" fill="none" stroke="currentColor" stroke-width="1.15"/><path d="M2 16 L6 13 L10 16 L6 19 Z" fill="currentColor"/></svg>' +
    '</div>' +
    '</div>' +
    '<svg class="bb-footer-divider-svg" viewBox="0 0 240 24" aria-hidden="true">' +
    '<path d="M10 12 L94 12 M146 12 L230 12" stroke="currentColor" stroke-width="1" opacity=".68"/>' +
    '<path d="M120 3 L125 9 L134 12 L125 15 L120 21 L115 15 L106 12 L115 9 Z" fill="currentColor"/>' +
    '<path d="M98 12 L103 9 L106 12 L103 15 Z M142 12 L137 9 L134 12 L137 15 Z" fill="currentColor" opacity=".78"/>' +
    '<path d="M10 12 L15 10 L18 12 L15 14 Z M230 12 L225 10 L222 12 L225 14 Z" fill="currentColor" opacity=".65"/>' +
    '</svg>' +
    '<p class="bb-footer-tagline-hi" lang="hi">हर उत्सव का <span class="bb-footer-foil">आत्मीय</span> डिजिटल निमंत्रण</p>' +
    '<p class="bb-footer-tagline-en">Personalized invitations crafted for every celebration.</p>' +
    '</div>' +

    '<div class="bb-footer-cols">' +
    '<div>' +
    '<h3 class="bb-footer-col-title">STUDIO</h3>' +
    '<ul class="bb-footer-list">' +
    '<li><a href="index.html">Back to Home</a></li>' +
    '<li><a href="designs.html">All Designs</a></li>' +
    '<li><a href="index.html#occasions">Occasions</a></li>' +
    '<li><a href="index.html#packages">Packages</a></li>' +
    '<li><a href="share.html">Guest Link Maker</a></li>' +
    '<li><a href="blog.html">Blog &amp; Stories</a></li>' +
    '</ul>' +
    '</div>' +

    '<div>' +
    '<h3 class="bb-footer-col-title">OCCASIONS</h3>' +
    '<ul class="bb-footer-list">' +
    '<li><a href="designs.html?occasion=shaadi">Shaadi &amp; Vivah</a></li>' +
    '<li><a href="designs.html?occasion=sagai">Sagai &amp; Roka</a></li>' +
    '<li><a href="designs.html?occasion=griha-pravesh">Griha Pravesh</a></li>' +
    '<li><a href="designs.html?occasion=celebrations">Namkaran &amp; Janamdin</a></li>' +
    '<li><a href="designs.html?occasion=milestones">Saalgirah &amp; Milestones</a></li>' +
    '<li><a href="designs.html?occasion=devotional">Mata ki Chowki &amp; Katha</a></li>' +
    '<li><a href="demo.html?design=temple-archway">Signature Temple Demo</a></li>' +
    '</ul>' +
    '</div>' +

    '<div class="bb-footer-col-contact">' +
    '<h3 class="bb-footer-col-title">SAY NAMASTE</h3>' +
    '<ul class="bb-footer-list bb-footer-contact-list">' +
    '<li><a class="bb-footer-contact-link bb-footer-wa-link" href="https://wa.me/' + whatsappNumber + '?text=Hi%20Bandhan%20Blooms!" aria-label="WhatsApp Bandhan Blooms" title="WhatsApp Us">' + waSvg + '<span class="bb-footer-link-text">WhatsApp Us</span></a></li>' +
    '<li><a class="bb-footer-contact-link" href="tel:+917248592132" aria-label="Call +91 72485 92132" title="+91 72485 92132">' + phoneSvg + '<span class="bb-footer-link-text">+91 72485 92132</span></a></li>' +
    '<li><a class="bb-footer-contact-link" href="mailto:hello@bandhanblooms.in" aria-label="Email hello@bandhanblooms.in" title="hello@bandhanblooms.in">' + mailSvg + '<span class="bb-footer-link-text">hello@bandhanblooms.in</span></a></li>' +
    '<li><a class="bb-footer-contact-link" href="' + instagramProfileUrl + '" aria-label="Instagram" title="Instagram">' + instagramSvg + '<span class="bb-footer-link-text">Instagram</span></a></li>' +
    '<li><a class="bb-footer-contact-link" href="' + facebookProfileUrl + '" aria-label="Facebook" title="Facebook">' + facebookSvg + '<span class="bb-footer-link-text">Facebook</span></a></li>' +
    '<li class="bb-footer-order-item"><a class="bb-footer-order-cta" href="start.html"><svg class="bb-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10h8M8 14h5"/></svg>Order Builder</a></li>' +
    '</ul>' +
    '</div>' +
    '</div>' +
    '</div>' +

    '<div class="bb-footer-bottom">' +
    '<span>© 2026 Bandhan Blooms · Crafted with care in India</span>' +
    '<div class="bb-footer-legal">' +
    '<a href="privacy.html">Privacy Policy</a>' +
    '<a href="terms.html">Terms &amp; Conditions</a>' +
    '</div>' +
    '</div>' +
    '</div>';

  footerHosts.forEach((footer) => {
    footer.innerHTML = footerHtml;
  });
})();

// Blog journal index, category filters, and single-article reader on blog.html.
(function initBlogPage() {
  const sectionsRoot = document.getElementById("blogSectionsRoot");
  if (!sectionsRoot) return;

  const indexView = document.getElementById("blogIndexView");
  const articleView = document.getElementById("blogArticleView");
  const filterBtns = [...document.querySelectorAll("[data-blog-filter]")];
  const backAllBtns = [document.getElementById("blogBackAllBtn"), document.getElementById("blogBottomBackBtn")].filter(Boolean);

  const blogCategories = [
    {
      id: "e-invites",
      titleEn: "E-invites",
      titleHi: "ई-निमंत्रण",
      desc: "Formats, costs, interactive links, and why Indian families prefer modern web invitations."
    },
    {
      id: "wording",
      titleEn: "Wording",
      titleHi: "शब्द",
      desc: "Ready-to-adapt Hindi and English text templates for Griha Pravesh, Namkaran, Sagai & Shaadi."
    },
    {
      id: "etiquette",
      titleEn: "Etiquette",
      titleHi: "रीति",
      desc: "Sending elder-respectful messages on WhatsApp, naming elders properly, and timing reminders."
    },
    {
      id: "planning",
      titleEn: "Planning",
      titleHi: "तैयारी",
      desc: "Organizing multi-function schedules, venue map pins, and function-wise guest filtering."
    }
  ];

  const blogPosts = [
    {
      slug: "digital-invitation-cost-india",
      category: "e-invites",
      categoryLabel: "E-INVITES",
      hindiLabel: "निमंत्रण का ख़र्च",
      readTime: "6 min read",
      date: "December 2026",
      title: "Digital Invitation Cost in India: Printed Card vs. Interactive Web Suite",
      excerpt: "Compare the real household cost of traditional boxed print cards and courier postage against animated interactive e-invites across Indian celebrations.",
      sections: [
        {
          heading: "The hidden costs behind printed boxes",
          paragraphs: [
            "Once you factor in bespoke offset printing, gold foiling, sweet boxes, hand-delivery fuel, and Speed Post for outstation relatives, traditional stationery easily crosses ₹40,000–₹85,000 for 250 households.",
            "Digital invitations eliminate printing waste and postage delays while letting guests tap Google Maps directions, switch seamlessly between Hindi and English, and confirm attendance in one tap."
          ]
        },
        {
          heading: "Choosing the right Bandhan Blooms tier",
          paragraphs: [
            "Our Shagun suite suits single-day celebrations such as Griha Pravesh, Namkaran, Sagai, or Mata ki Chowki. Parivar adds multi-ceremony timelines and personalized guest-name URLs, while Bespoke includes custom couple or family illustrations."
          ]
        }
      ],
      sampleHi: "सप्रेम नमस्कार! हमारे परिवार के शुभ अवसर पर आपकी स्नेहभरी उपस्थिति हमारे लिए अमूल्य है। समय, स्थान और दिशानिर्देश के लिए नीचे दिए लिंक को खोलें।",
      sampleEn: "With warm regards, our family joyfully invites yours to celebrate together. Open your personalized invitation link for ceremony timings and live venue directions."
    },
    {
      slug: "why-links-beat-pdfs",
      category: "e-invites",
      categoryLabel: "E-INVITES",
      hindiLabel: "स्मार्ट लिंक निमंत्रण",
      readTime: "4 min read",
      date: "December 2026",
      title: "Why Interactive Invitation Links Outshine Heavy PDF Files on WhatsApp",
      excerpt: "Guests rarely pinch-to-zoom a 12 MB PDF on mobile. Discover why fast browser-ready links increase opens, map clicks, and timely RSVPs.",
      sections: [
        {
          heading: "Built for every phone screen",
          paragraphs: [
            "Multi-page PDF files force older relatives to download large attachments and squint at tiny dates. A crafted web link opens instantly on WhatsApp in large, readable serif and Devanagari typography."
          ]
        },
        {
          heading: "Instant date or venue updates without resending",
          paragraphs: [
            "Need to adjust Haldi timing by thirty minutes or update valet parking details? With an interactive web suite, you edit once and every guest sees the latest timing automatically."
          ]
        }
      ],
      sampleHi: "कृपया बिना किसी बड़ी फ़ाइल डाउनलोड किए सीधे अपने फ़ोन पर निमंत्रण खोलें — हिंदी या अंग्रेज़ी अपनी पसंद की भाषा चुनें।",
      sampleEn: "No heavy attachments needed — tap to open on any smartphone, toggle Hindi or English, and launch Google Maps directly to the mandap."
    },
    {
      slug: "griha-pravesh-wording-guide",
      category: "wording",
      categoryLabel: "WORDING",
      hindiLabel: "गृह प्रवेश शब्द",
      readTime: "5 min read",
      date: "December 2026",
      title: "Warm Griha Pravesh & Vastu Shanti Wording in Hindi and English",
      excerpt: "Blessing invocations, morning havan timings, and graceful lunch invitation lines you can tailor for your new home celebration.",
      sections: [
        {
          heading: "Opening with gratitude and elders’ blessings",
          paragraphs: [
            "Begin Griha Pravesh cards with a brief Ganesh Vandana or family elders’ blessings, followed cleanly by Vastu Puja hour, Kalash Sthapana, and Priti Bhoj details so guests plan their morning commute comfortably."
          ]
        }
      ],
      sampleHi: "श्री गणेशाय नमः। ईश्वरीय कृपा एवं बड़ों के आशीर्वाद से हमारे नव-निर्मित गृह में पावन गृह प्रवेश एवं वास्तु शांति पूजा का आयोजन किया गया है। सपरिवार पधारकर स्नेह प्रदान करें।",
      sampleEn: "By the grace of the Almighty and the blessings of our elders, we warmly welcome you to our Griha Pravesh & Vastu Puja, followed by lunch with family and friends."
    },
    {
      slug: "namkaran-and-birthday-drafts",
      category: "wording",
      categoryLabel: "WORDING",
      hindiLabel: "नामकरण व जन्मदिन",
      readTime: "4 min read",
      date: "November 2026",
      title: "Namkaran, Mundan & Milestone Birthday Invitation Drafts",
      excerpt: "Playful yet respectful wording templates when announcing a newborn’s sacred naming ceremony, first birthday, or 50th wedding anniversary.",
      sections: [
        {
          heading: "Balancing joy with clarity",
          paragraphs: [
            "For baby celebrations and grandparents’ milestone anniversaries alike, keeping parent/grandparent names visible alongside exact lunch or cake-cutting hours makes every invite feel intimate and organized."
          ]
        }
      ],
      sampleHi: "नन्हे कदमों की किलकारी और अपनों के आशीर्वाद संग हमारे परिवार में पावन नामकरण संस्कार एवं प्रीतिभोज का मधुर आमंत्रण स्वीकार करें।",
      sampleEn: "Two tiny feet, endless blessings — join our family as we celebrate our little one’s sacred Namkaran ceremony and festive afternoon feast."
    },
    {
      slug: "sagai-and-shaadi-blessing-lines",
      category: "wording",
      categoryLabel: "WORDING",
      hindiLabel: "सगाई व विवाह भाषा",
      readTime: "5 min read",
      date: "November 2026",
      title: "How to Phrase Sagai, Roka & Vivah Invitations Across Generations",
      excerpt: "Structuring grandparents’ names, Manglik/Chakri notes, and bilingual English-Devanagari phrasing without cluttering mobile screens.",
      sections: [
        {
          heading: "Hierarchy that honors elders gracefully",
          paragraphs: [
            "Placing Dada-Dadi and Nana-Nani blessings above parent host names preserves traditional warmth while keeping ceremony cards scannable on compact mobile screens."
          ]
        }
      ],
      sampleHi: "शुभ लग्न एवं मांगलिक बेला पर स्नेहीजनों को सपरिवार सादर आमंत्रण — आइए, दो परिवारों के इस पावन बंधन को अपनी शुभकामनाओं से सजाएँ।",
      sampleEn: "Together with their families, we joyfully invite you to witness an evening of blessings, music, and timeless celebration."
    },
    {
      slug: "whatsapp-etiquette-elders",
      category: "etiquette",
      categoryLabel: "ETIQUETTE",
      hindiLabel: "व्हाट्सएप शिष्टाचार",
      readTime: "5 min read",
      date: "November 2026",
      title: "Sending Digital Invitations on WhatsApp Without Feeling Impersonal",
      excerpt: "Pair personalized guest-name URLs with a thoughtful two-line family note—and why voice notes make elders feel truly honoured.",
      sections: [
        {
          heading: "Personalize every family’s link before hitting Send",
          paragraphs: [
            "Using Bandhan Blooms’ Guest Link Maker, each household sees their own surname and honorific at the top of the card—like ‘Sharma Pariwar’ or ‘Bua Ji & Fufaji’—turning a digital share into a deeply personal welcome.",
            "For senior relatives, following the invitation link with a brief 15-second phone call or voice note bridges tradition and modern convenience effortlessly."
          ]
        }
      ],
      sampleHi: "सादर प्रणाम आदरणीय शर्मा परिवार, आपको हमारे घर के शुभ उत्सव का विशेष निमंत्रण भेज रहे हैं — ऊपर दिए लिंक में आपके परिवार का नाम और कार्यक्रम विवरण शामिल है।",
      sampleEn: "Warm namaste — sending your family’s personal invitation link ahead of our celebration. Looking forward to welcoming everyone home."
    },
    {
      slug: "ceremony-filtering-guest-links",
      category: "planning",
      categoryLabel: "PLANNING",
      hindiLabel: "समारोह विभाजन",
      readTime: "4 min read",
      date: "October 2026",
      title: "Showing the Right Ceremonies to Each Guest Without Separate Printing",
      excerpt: "Keep intimate Haldi, Sagai, or Puja rituals private while sharing Reception, Bhandara, or Main Celebration links smoothly.",
      sections: [
        {
          heading: "One unified studio design, custom views per guest",
          paragraphs: [
            "Previously families printed two or three separate card inserts for close relatives vs. office colleagues. Smart query-based links display only the ceremonies meant for that guest, keeping privacy seamless."
          ]
        }
      ],
      sampleHi: "एक ही सुंदर डिज़ाइन, पर हर अतिथि के लिए वही कार्यक्रम और समय दिखाएँ जिनमें वे सादर आमंत्रित हैं।",
      sampleEn: "One cohesive invitation suite that neatly tailors visible ceremonies for intimate family rituals and wider evening receptions alike."
    },
    {
      slug: "indian-invitation-checklist",
      category: "planning",
      categoryLabel: "PLANNING",
      hindiLabel: "निमंत्रण चेकलिस्ट",
      readTime: "6 min read",
      date: "October 2026",
      title: "The 10-Point Checklist Before Publishing Your Invitation Suite",
      excerpt: "Verify Hindi spellings, auspicious tithi dates, exact venue map pins, dress codes, and host phone numbers in one calm review.",
      sections: [
        {
          heading: "Double-check map pins and timing labels",
          paragraphs: [
            "Always tap your embedded Google Maps link on a phone outside your neighborhood to ensure it lands at the banquet gate rather than a central market road. Confirm AM/PM hours and Hindi numerals clearly before sharing broadly."
          ]
        }
      ],
      sampleHi: "तिथि, समय (प्रातः/सायं), गूगल मैप पिन और संपर्क नंबर जांचने के बाद ही परिवार समूहों में लिंक साझा करें।",
      sampleEn: "Verify host spellings in both scripts, test venue navigation pins, and preview every screen on mobile before sending across family groups."
    }
  ];

  function renderSections(filter) {
    sectionsRoot.innerHTML = "";
    const filteredCategories = filter === "all"
      ? blogCategories
      : blogCategories.filter((cat) => cat.id === filter);

    filteredCategories.forEach((cat) => {
      const catPosts = blogPosts.filter((post) => post.category === cat.id);
      if (!catPosts.length) return;

      const section = node("section", "blog-section");
      section.id = cat.id;

      const head = node("div", "blog-section-head");
      const titleWrap = node("h2", "blog-section-title");
      titleWrap.appendChild(document.createTextNode(cat.titleEn + " "));
      const hiSpan = node("span", "blog-section-hi", cat.titleHi);
      hiSpan.setAttribute("lang", "hi");
      titleWrap.appendChild(hiSpan);
      head.appendChild(titleWrap);
      head.appendChild(node("p", "blog-section-desc", cat.desc));
      section.appendChild(head);

      const grid = node("div", "blog-grid");
      catPosts.forEach((post) => {
        const card = node("article", "blog-card");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "Read article: " + post.title);

        const top = node("div", "blog-card-top");
        top.appendChild(node("span", "blog-card-tag", post.categoryLabel + " · " + post.readTime.toUpperCase()));
        grid.appendChild(card);

        card.appendChild(top);
        card.appendChild(node("h3", "blog-card-title", post.title));
        card.appendChild(node("p", "blog-card-excerpt", post.excerpt));

        const foot = node("div", "blog-card-foot");
        foot.appendChild(node("span", "blog-card-date", post.date));
        foot.appendChild(node("span", "blog-card-read", "Read Guide"));
        card.appendChild(foot);

        const openPost = () => openArticle(post.slug, true);
        card.addEventListener("click", openPost);
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPost();
          }
        });
      });

      section.appendChild(grid);
      sectionsRoot.appendChild(section);
    });
  }

  function openArticle(slug, pushUrl) {
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) return;

    document.getElementById("blogArticleCrumbCat").textContent = post.categoryLabel;
    const eyebrow = document.getElementById("blogArticleEyebrow");
    eyebrow.innerHTML = "";
    const hiTag = node("span", "", post.hindiLabel);
    hiTag.setAttribute("lang", "hi");
    eyebrow.appendChild(hiTag);
    eyebrow.appendChild(document.createTextNode(" · " + post.categoryLabel));

    document.getElementById("blogArticleTitle").textContent = post.title;
    document.getElementById("blogArticleLead").textContent = post.excerpt;
    document.getElementById("blogArticleMeta").textContent = "By Bandhan Blooms Studio · " + post.date + " · " + post.readTime;

    const body = document.getElementById("blogArticleBody");
    body.innerHTML = "";
    post.sections.forEach((sec) => {
      const block = node("section", "blog-prose-block");
      block.appendChild(node("h2", "", sec.heading));
      sec.paragraphs.forEach((text) => block.appendChild(node("p", "", text)));
      body.appendChild(block);
    });

    const sampleCard = node("aside", "blog-sample-box");
    sampleCard.appendChild(node("p", "blog-sample-label", "READY WORDING SAMPLE (HINDI & ENGLISH)"));
    const hiQuote = node("p", "blog-sample-hi", post.sampleHi);
    hiQuote.setAttribute("lang", "hi");
    sampleCard.appendChild(hiQuote);
    sampleCard.appendChild(node("p", "blog-sample-en", post.sampleEn));
    body.appendChild(sampleCard);

    indexView.hidden = true;
    articleView.hidden = false;

    if (pushUrl) {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("post", slug);
      window.history.pushState({ post: slug }, "", nextUrl.toString());
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showIndex(pushUrl) {
    articleView.hidden = true;
    indexView.hidden = false;
    if (pushUrl) {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.delete("post");
      window.history.pushState({}, "", nextUrl.toString());
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      renderSections(btn.dataset.blogFilter || "all");
    });
  });

  backAllBtns.forEach((btn) => btn.addEventListener("click", () => showIndex(true)));

  window.addEventListener("popstate", () => {
    const postSlug = new URLSearchParams(window.location.search).get("post");
    if (postSlug) openArticle(postSlug, false);
    else showIndex(false);
  });

  renderSections("all");
  const initialPost = new URLSearchParams(window.location.search).get("post");
  if (initialPost) openArticle(initialPost, false);
})();
