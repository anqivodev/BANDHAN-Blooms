// Invitation template catalog across weddings and family occasions.
const templates = [
  {
    slug: "temple-archway",
    name: "Temple Archway",
    occasion: "shaadi",
    occasionLabel: "Shaadi",
    category: "HINDU · HERITAGE · JAIPUR",
    eyebrow: "SHUBH VIVAH",
    couple: "Aarav & Meera",
    date: "14 NOV 2026",
    isoDate: "2026-11-14T19:00:00",
    venue: "Rambagh Palace, Jaipur",
    ritual: "doors",
    ritualLabel: "Tap to open temple doors",
    blessing: "|| श्री गणेशाय नमः ||",
    accent: "#8f2438",
    surface: "linear-gradient(165deg, #fff8eb 0%, #f5e2c2 100%)",
    ink: "#4a1726",
    gold: "#b9823a",
    image: "",
    note: "Two souls, one timeless journey.",
    events: [
      { id: "haldi", name: "Haldi & Choora", time: "13 Nov · 10:30 AM", place: "Courtyard Lawn", dress: "Marigold Yellow" },
      { id: "sangeet", name: "Sangeet Evening", time: "13 Nov · 7:30 PM", place: "Darbar Hall", dress: "Festive Indian" },
      { id: "pheras", name: "Baraat & Pheras", time: "14 Nov · 7:00 PM", place: "Rambagh Palace", dress: "Traditional Heritage" }
    ],
    hi: {
      eyebrow: "शुभ विवाह",
      note: "दो आत्माओं का एक पवित्र बंधन।",
      ritualLabel: "मंदिर के द्वार खोलने के लिए टैप करें",
      events: [
        { id: "haldi", name: "हल्दी एवं चूड़ा", time: "13 नवम्बर · सुबह 10:30", place: "आंगन लॉन", dress: "पीला परिधान" },
        { id: "sangeet", name: "संगीत संध्या", time: "13 नवम्बर · शाम 7:30", place: "दरबार हॉल", dress: "उत्सवी परिधान" },
        { id: "pheras", name: "बारात एवं शुभ फेरे", time: "14 नवम्बर · शाम 7:00", place: "रामबाग पैलेस", dress: "पारंपरिक" }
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
    if (template.slug === "temple-archway") {
      const crest = node("img", "tpl-crest");
      crest.src = "assets/mandir-crest.png";
      crest.alt = "";
      crest.loading = "lazy";
      arch.appendChild(crest);
    } else {
      arch.appendChild(node("span", "tpl-monogram", initials));
    }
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

// Home carousel controls.
const designTrack = document.querySelector("#designTrack");
if (designTrack) {
  templates.forEach((template) => designTrack.appendChild(createTemplateCard(template)));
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
      en: "With the blessings of Smt. & Shri Sharma, we warmly invite your family to celebrate the wedding of Aarav & Meera.",
      hi: "श्रीमती एवं श्री शर्मा के स्नेहपूर्ण आशीर्वाद से, आराध्य व मीरा के शुभ विवाह में आपका सपरिवार स्वागत है।"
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
    couple: params.get("couple") || selected.couple,
    date: params.get("date") || selected.date,
    venue: params.get("venue") || selected.venue,
    guest: params.get("to") || "Sharma Parivar"
  };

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

  const renderDemo = () => {
    demoScreenHost.innerHTML = "";
    demoScreenHost.style.setProperty("--tpl-surface", selected.surface);
    demoScreenHost.style.setProperty("--tpl-ink", selected.ink);
    demoScreenHost.style.setProperty("--tpl-accent", selected.accent);
    demoScreenHost.style.setProperty("--tpl-gold", selected.gold);
    demoScreenHost.classList.toggle("is-elder-text", state.largeText);
    demoScreenHost.classList.toggle("is-quiet", selected.ritual === "quiet");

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
      if (selected.slug === "temple-archway") {
        const crest = node("img", "live-crest");
        crest.src = "assets/mandir-crest.png";
        crest.alt = "";
        cover.appendChild(crest);
      } else {
        cover.appendChild(node("span", "live-cover-seal", selected.ritual === "bell" ? "ॐ" : "BB"));
      }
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
    if (selected.slug === "temple-archway") {
      const crest = node("img", "live-crest");
      crest.src = "assets/mandir-crest.png";
      crest.alt = "";
      heroBlock.appendChild(crest);
    }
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
      const mapLink = node("a", "live-map-link", isHi ? "दिशा देखें ↗" : "Google Maps ↗");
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
