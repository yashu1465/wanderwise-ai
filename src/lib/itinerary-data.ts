// Local, offline itinerary generator.
// No API key, no network call.
// Generates destination-specific itineraries for 30 destinations.

export type LocalDay = {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  hotel: string;
  travel: string;
  cost: number;
};

type CityData = {
  attractions: string[];
  dayTitles: string[];
  food: string[];
  gettingAround: string;
  hotelByTier: Record<"budget" | "standard" | "luxury", string>;
};

const TIERS = ["budget", "standard", "luxury"] as const;

function tierOf(pref: string): (typeof TIERS)[number] {
  const p = pref.toLowerCase();

  if (p.includes("lux")) return "luxury";
  if (p.includes("budget")) return "budget";

  return "standard";
}

const CITY_DATA: Record<string, CityData> = {
  // ============================================================
  // INDIA - 15 DESTINATIONS
  // ============================================================

  delhi: {
    attractions: [
      "India Gate",
      "Rashtrapati Bhavan",
      "National Museum",
      "Connaught Place",
      "Red Fort",
      "Jama Masjid",
      "Chandni Chowk",
      "Raj Ghat",
      "Qutub Minar",
      "Humayun's Tomb",
      "Lotus Temple",
      "Akshardham Temple",
      "Lodhi Garden",
      "Hauz Khas Village",
      "Dilli Haat",
    ],
    dayTitles: [
      "New Delhi Landmarks",
      "Old Delhi Heritage",
      "Mughal Monuments",
      "Markets & Culture",
      "Temples & Gardens",
      "Museums & Boulevards",
      "Local Bazaars",
    ],
    food: [
      "butter chicken and kebabs in Karol Bagh",
      "chaat and parathas in Chandni Chowk",
      "Mughlai dinner near Jama Masjid",
      "chole bhature near Connaught Place",
      "kebabs and biryani in Nizamuddin",
    ],
    gettingAround:
      "Delhi Metro for most journeys, with autos or cabs for last-mile connections",
    hotelByTier: {
      budget: "a budget hotel or hostel around Paharganj or Karol Bagh",
      standard: "a mid-range hotel near Connaught Place",
      luxury: "a 5-star hotel around Chanakyapuri or Aerocity",
    },
  },

  mumbai: {
    attractions: [
      "Gateway of India",
      "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
      "Marine Drive",
      "Colaba Causeway",
      "Elephanta Caves",
      "Juhu Beach",
      "Siddhivinayak Temple",
      "Bandra-Worli Sea Link",
      "Haji Ali Dargah",
      "Chowpatty Beach",
      "Crawford Market",
      "Bandra Bandstand",
      "Carter Road",
      "Powai Lake",
      "Sanjay Gandhi National Park",
    ],
    dayTitles: [
      "South Mumbai Icons",
      "Island & Coastal Views",
      "Bandra & the Sea Link",
      "Markets & Old Bombay",
      "Temples & Local Life",
      "Beaches & Sunset",
      "Museums & Heritage",
    ],
    food: [
      "vada pav and seafood thali in Colaba",
      "Bombay pav bhaji near Juhu Beach",
      "kebabs and rolls in Bandra",
      "Malvani seafood near Marine Drive",
      "street food around Mohammed Ali Road",
    ],
    gettingAround:
      "Mumbai local trains for longer journeys and cabs or autos for shorter trips",
    hotelByTier: {
      budget: "a budget hotel near Colaba or Andheri",
      standard: "a mid-range hotel in Bandra or Colaba",
      luxury: "a 5-star hotel near Marine Drive or the Colaba waterfront",
    },
  },

  bengaluru: {
    attractions: [
      "Lalbagh Botanical Garden",
      "Bangalore Palace",
      "Cubbon Park",
      "MG Road",
      "Brigade Road",
      "ISKCON Temple Bangalore",
      "Vidhana Soudha",
      "Commercial Street",
      "Nandi Hills",
      "UB City",
      "Tipu Sultan's Summer Palace",
      "Bannerghatta National Park",
      "Wonderla Amusement Park",
      "Church Street",
      "Bangalore Fort",
    ],
    dayTitles: [
      "Gardens & Palaces",
      "Colonial Bengaluru",
      "Markets & Boulevards",
      "Hill Escape",
      "Temples & Heritage",
      "Wildlife & Nature",
      "Leisure & Shopping",
    ],
    food: [
      "masala dosa and filter coffee in Malleswaram",
      "South Indian breakfast near Basavanagudi",
      "biryani and kebabs on Church Street",
      "Andhra-style thali around Brigade Road",
      "local cuisine and desserts in Indiranagar",
    ],
    gettingAround:
      "app-based cabs and autos, with metro services for major routes",
    hotelByTier: {
      budget: "a budget stay near Majestic or Koramangala",
      standard: "a mid-range hotel in Indiranagar or MG Road",
      luxury: "a 5-star hotel near UB City or Vittal Mallya Road",
    },
  },

  chennai: {
    attractions: [
      "Marina Beach",
      "Kapaleeshwarar Temple",
      "Fort St. George",
      "San Thome Basilica",
      "Government Museum Egmore",
      "Mahabalipuram Shore Temple",
      "Elliot's Beach",
      "Vivekananda House",
      "DakshinaChitra Heritage Museum",
      "Guindy National Park",
      "Mylapore",
      "Semmozhi Poonga",
      "Cholamandal Artists' Village",
    ],
    dayTitles: [
      "Coastal Chennai",
      "Temples & Heritage",
      "Colonial Fort District",
      "Mahabalipuram Day Trip",
      "Museums & Art",
      "Local Neighbourhoods",
      "Beaches & Sunset",
    ],
    food: [
      "filter coffee and dosa in Mylapore",
      "Chettinad chicken in T. Nagar",
      "seafood near Besant Nagar",
      "biryani in Triplicane",
      "traditional South Indian thali near Marina Beach",
    ],
    gettingAround:
      "Chennai Metro and suburban trains, with autos and cabs for shorter trips",
    hotelByTier: {
      budget: "a budget hotel near Egmore or T. Nagar",
      standard: "a mid-range hotel around Anna Salai",
      luxury: "a luxury hotel around central Chennai or the ECR coastline",
    },
  },

  hyderabad: {
    attractions: [
      "Charminar",
      "Golconda Fort",
      "Hussain Sagar Lake",
      "Buddha Statue",
      "Ramoji Film City",
      "Salar Jung Museum",
      "Chowmahalla Palace",
      "Birla Mandir",
      "Laad Bazaar",
      "Qutb Shahi Tombs",
      "Necklace Road",
      "Mecca Masjid",
      "NTR Gardens",
    ],
    dayTitles: [
      "Old City Heritage",
      "Forts & Fortresses",
      "Lakes & Skyline",
      "Ramoji Film City",
      "Museums & Palaces",
      "Bazaars & Local Life",
      "Temples & Viewpoints",
    ],
    food: [
      "Hyderabadi biryani near Charminar",
      "Irani chai and Osmania biscuits",
      "haleem in the Old City",
      "kebabs around Banjara Hills",
      "local thali near Abids",
    ],
    gettingAround:
      "Hyderabad Metro for major routes and autos or cabs for the Old City",
    hotelByTier: {
      budget: "a budget hotel near Abids or Nampally",
      standard: "a mid-range hotel in Banjara Hills",
      luxury: "a 5-star hotel near Hitech City or Banjara Hills",
    },
  },

  goa: {
    attractions: [
      "Baga Beach",
      "Calangute Beach",
      "Fort Aguada",
      "Basilica of Bom Jesus",
      "Se Cathedral",
      "Anjuna Flea Market",
      "Dudhsagar Falls",
      "Chapora Fort",
      "Candolim Beach",
      "Fontainhas",
      "Palolem Beach",
      "Shri Manguesh Temple",
      "Vagator Beach",
    ],
    dayTitles: [
      "North Goa Beaches",
      "Old Goa Heritage",
      "Forts & Viewpoints",
      "Waterfall Day Trip",
      "Markets & Coastal Life",
      "South Goa Beaches",
      "Temples & Villages",
    ],
    food: [
      "Goan fish curry rice near Baga",
      "prawn dishes around Candolim",
      "pork vindaloo in Panjim",
      "seafood platter at Calangute",
      "Goan vegetarian thali near Palolem",
    ],
    gettingAround:
      "rented scooter or bike, with taxis for longer journeys",
    hotelByTier: {
      budget: "a budget beach hostel near Baga or Calangute",
      standard: "a mid-range resort in Candolim",
      luxury: "a luxury beach resort around Candolim or Sinquerim",
    },
  },

  jaipur: {
    attractions: [
      "Amber Fort",
      "City Palace",
      "Hawa Mahal",
      "Jantar Mantar",
      "Nahargarh Fort",
      "Jal Mahal",
      "Albert Hall Museum",
      "Johari Bazaar",
      "Chokhi Dhani",
      "Jaigarh Fort",
      "Galtaji Temple",
      "Patrika Gate",
    ],
    dayTitles: [
      "Forts of Jaipur",
      "Palaces & Royal Jaipur",
      "Markets & Bazaars",
      "Hilltop Viewpoints",
      "Museums & Observatories",
      "Cultural Evening",
      "Heritage Walk",
    ],
    food: [
      "dal baati churma at a Rajasthani thali restaurant",
      "kachori at Johari Bazaar",
      "Rajasthani dinner at Chokhi Dhani",
      "lassi and ghewar near Hawa Mahal",
      "laal maas in the Pink City",
    ],
    gettingAround:
      "autos and cabs, with app-based taxis available for longer routes",
    hotelByTier: {
      budget: "a budget haveli-style guesthouse near the Old City",
      standard: "a mid-range heritage hotel near MI Road",
      luxury: "a luxury heritage hotel around the Jaipur outskirts",
    },
  },

  agra: {
    attractions: [
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Mehtab Bagh",
      "Itmad-ud-Daulah",
      "Jama Masjid Agra",
      "Sadar Bazaar",
      "Agra Marble Emporiums",
    ],
    dayTitles: [
      "Taj Mahal & Riverside",
      "Mughal Forts",
      "Fatehpur Sikri Day Trip",
      "Markets & Local Crafts",
      "Hidden Gems of Agra",
    ],
    food: [
      "Mughlai dinner near Sadar Bazaar",
      "petha shopping near the Taj",
      "kebabs around Agra Fort",
      "Agra-style chaat",
      "traditional North Indian thali",
    ],
    gettingAround:
      "autos and cabs, with central Agra being relatively compact around the Taj",
    hotelByTier: {
      budget: "a budget hotel near Taj East Gate",
      standard: "a mid-range hotel near Taj Ganj",
      luxury: "a luxury hotel overlooking the Taj Mahal",
    },
  },

  kolkata: {
    attractions: [
      "Victoria Memorial",
      "Howrah Bridge",
      "Dakshineswar Kali Temple",
      "Indian Museum",
      "Park Street",
      "Kalighat Temple",
      "Eden Gardens",
      "St. Paul's Cathedral",
      "Marble Palace",
      "College Street",
      "Prinsep Ghat",
      "Belur Math",
      "Science City",
    ],
    dayTitles: [
      "Colonial Kolkata",
      "Temples & the Hooghly",
      "Museums & Boulevards",
      "Markets & College Street",
      "Riverside Evenings",
      "Heritage Mansions",
      "Local Neighbourhoods",
    ],
    food: [
      "kathi rolls and mishti doi on Park Street",
      "Bengali thali near Kalighat",
      "street food around College Street",
      "fish curry near Gariahat",
      "phuchka and jhalmuri near Victoria Memorial",
    ],
    gettingAround:
      "Kolkata Metro, buses and yellow taxis for longer journeys",
    hotelByTier: {
      budget: "a budget hotel near Sudder Street",
      standard: "a mid-range hotel near Park Street",
      luxury: "a luxury hotel around Chowringhee or the Maidan",
    },
  },

  kochi: {
    attractions: [
      "Fort Kochi",
      "Chinese Fishing Nets",
      "Mattancherry Palace",
      "Jewish Synagogue",
      "Jew Town",
      "St. Francis Church",
      "Marine Drive",
      "Kerala Folklore Museum",
      "Bolgatty Palace",
      "Hill Palace Museum",
      "Cherai Beach",
      "Santa Cruz Basilica",
    ],
    dayTitles: [
      "Fort Kochi Heritage",
      "Colonial Streets & Markets",
      "Backwaters & Waterfront",
      "Museums & Palaces",
      "Beaches & Coastal Life",
      "Jew Town & Mattancherry",
    ],
    food: [
      "Kerala fish curry near Fort Kochi",
      "appam and stew",
      "Malabar seafood",
      "Kerala sadya",
      "puttu and kadala curry",
    ],
    gettingAround:
      "metro, buses, ferries, autos and cabs depending on the area",
    hotelByTier: {
      budget: "a budget guesthouse around Fort Kochi",
      standard: "a mid-range hotel around Ernakulam or Fort Kochi",
      luxury: "a luxury waterfront hotel or resort",
    },
  },

  varanasi: {
    attractions: [
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Kashi Vishwanath Temple",
      "Sarnath",
      "Manikarnika Ghat",
      "Banaras Hindu University",
      "Ramnagar Fort",
      "Sankat Mochan Temple",
      "Tulsi Ghat",
      "Man Mandir Ghat",
      "Ganga River Boat Ride",
    ],
    dayTitles: [
      "Sacred Ghats",
      "Temples & Spiritual Heritage",
      "Sarnath Day Trip",
      "Ganga Sunrise & Sunset",
      "Old City Lanes",
      "Banaras Culture",
    ],
    food: [
      "Banarasi kachori sabzi",
      "Banarasi lassi",
      "chaat in the Old City",
      "Banarasi thandai",
      "traditional sweets and jalebi",
    ],
    gettingAround:
      "walking through the Old City, boats on the Ganges, autos and cabs elsewhere",
    hotelByTier: {
      budget: "a budget guesthouse near Assi Ghat",
      standard: "a mid-range hotel near the ghats",
      luxury: "a luxury riverside hotel overlooking the Ganges",
    },
  },

  udaipur: {
    attractions: [
      "City Palace",
      "Lake Pichola",
      "Jag Mandir",
      "Jagdish Temple",
      "Saheliyon-ki-Bari",
      "Bagore Ki Haveli",
      "Monsoon Palace",
      "Fateh Sagar Lake",
      "Sajjangarh Wildlife Sanctuary",
      "Vintage and Classic Car Museum",
    ],
    dayTitles: [
      "Royal Udaipur",
      "Lakes & Palaces",
      "Old City Heritage",
      "Hilltop Sunset",
      "Markets & Local Culture",
      "Romantic Lake Views",
    ],
    food: [
      "Rajasthani thali in the Old City",
      "dal baati churma",
      "gatte ki sabzi",
      "kachori and chai",
      "traditional sweets near the markets",
    ],
    gettingAround:
      "autos, cabs and walking around the Old City and lake areas",
    hotelByTier: {
      budget: "a budget guesthouse near the Old City",
      standard: "a mid-range hotel around Lake Pichola",
      luxury: "a luxury heritage hotel overlooking Lake Pichola",
    },
  },

  rishikesh: {
    attractions: [
      "Laxman Jhula area",
      "Ram Jhula",
      "Triveni Ghat",
      "Parmarth Niketan",
      "Beatles Ashram",
      "Neer Garh Waterfall",
      "Rajaji National Park",
      "Ganga River Rafting",
      "Neelkanth Mahadev Temple",
      "Ganga Aarti",
    ],
    dayTitles: [
      "Ganges & Ghats",
      "Yoga & Ashrams",
      "Adventure Day",
      "Waterfalls & Nature",
      "Spiritual Rishikesh",
      "Rajaji Wildlife",
    ],
    food: [
      "vegetarian North Indian meals near Laxman Jhula",
      "fresh fruit and smoothies",
      "local aloo puri breakfast",
      "chai and snacks near the ghats",
      "traditional vegetarian thali",
    ],
    gettingAround:
      "walking, autos and taxis, with local transport for nearby attractions",
    hotelByTier: {
      budget: "a hostel or guesthouse near Tapovan",
      standard: "a mid-range hotel around Swarg Ashram or Tapovan",
      luxury: "a luxury riverside resort near the Ganges",
    },
  },

  manali: {
    attractions: [
      "Solang Valley",
      "Rohtang Pass",
      "Hadimba Temple",
      "Old Manali",
      "Manu Temple",
      "Vashisht Hot Springs",
      "Mall Road",
      "Jogini Waterfall",
      "Beas River",
      "Naggar Castle",
      "Sissu",
    ],
    dayTitles: [
      "Old Manali & Temples",
      "Mountain Adventure",
      "Solang Valley",
      "Rohtang & High Mountains",
      "Waterfalls & Villages",
      "Naggar Heritage",
    ],
    food: [
      "Himachali thali",
      "siddu and local breads",
      "Tibetan momos",
      "thukpa in Old Manali",
      "local mountain-style meals",
    ],
    gettingAround:
      "taxis and local buses, with walking around central Manali",
    hotelByTier: {
      budget: "a budget hostel or guesthouse in Old Manali",
      standard: "a mid-range hotel near Mall Road",
      luxury: "a luxury mountain resort near the Beas River",
    },
  },

  srinagar: {
    attractions: [
      "Dal Lake",
      "Mughal Gardens",
      "Shalimar Bagh",
      "Nishat Bagh",
      "Hazratbal Shrine",
      "Pari Mahal",
      "Shankaracharya Temple",
      "Old Srinagar",
      "Houseboat Stay",
      "Gulmarg Day Trip",
      "Pahalgam Day Trip",
    ],
    dayTitles: [
      "Dal Lake & Houseboats",
      "Mughal Gardens",
      "Old Srinagar Heritage",
      "Mountain Day Trip",
      "Lakes & Viewpoints",
      "Kashmiri Culture",
    ],
    food: [
      "Kashmiri wazwan",
      "rogan josh",
      "yakhni",
      "Kashmiri kahwa",
      "local bakery treats",
    ],
    gettingAround:
      "taxis and shikaras, with local transport for nearby sightseeing",
    hotelByTier: {
      budget: "a budget guesthouse around central Srinagar",
      standard: "a mid-range hotel near Dal Lake",
      luxury: "a luxury houseboat or lakeside hotel",
    },
  },

  // ============================================================
  // INTERNATIONAL - 15 DESTINATIONS
  // ============================================================

  dubai: {
    attractions: [
      "Burj Khalifa",
      "Dubai Mall",
      "Dubai Marina",
      "Palm Jumeirah",
      "Burj Al Arab",
      "Jumeirah Beach",
      "Dubai Frame",
      "Museum of the Future",
      "Dubai Creek",
      "Al Fahidi Historical District",
      "Gold Souk",
      "Desert Safari",
      "Ain Dubai",
    ],
    dayTitles: [
      "Downtown Dubai",
      "Modern Dubai",
      "Palm & Marina",
      "Old Dubai",
      "Desert Adventure",
      "Beaches & Luxury",
      "Shopping & Skyline",
    ],
    food: [
      "shawarma and Arabic street food",
      "Emirati cuisine",
      "Middle Eastern mezze",
      "Arabic breakfast",
      "international dining in Dubai Marina",
    ],
    gettingAround:
      "Dubai Metro, taxis and ride-hailing services, with walking around major districts",
    hotelByTier: {
      budget: "a budget hotel around Deira or Bur Dubai",
      standard: "a mid-range hotel around Downtown or Al Barsha",
      luxury: "a luxury hotel around Palm Jumeirah or Downtown Dubai",
    },
  },

  singapore: {
    attractions: [
      "Marina Bay Sands",
      "Gardens by the Bay",
      "Merlion Park",
      "Sentosa Island",
      "Universal Studios Singapore",
      "Singapore Flyer",
      "Chinatown",
      "Little India",
      "Kampong Glam",
      "Singapore Zoo",
      "Orchard Road",
      "Clarke Quay",
    ],
    dayTitles: [
      "Marina Bay",
      "Gardens & Skyline",
      "Sentosa Adventure",
      "Cultural Singapore",
      "Wildlife & Nature",
      "Shopping & Food",
    ],
    food: [
      "Hainanese chicken rice",
      "laksa",
      "chilli crab",
      "hawker centre dishes",
      "roti prata and teh tarik",
    ],
    gettingAround:
      "Singapore MRT and buses, with taxis and walking for shorter routes",
    hotelByTier: {
      budget: "a budget hotel or hostel around Little India",
      standard: "a mid-range hotel around Bugis or Orchard",
      luxury: "a luxury hotel around Marina Bay",
    },
  },

  paris: {
    attractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Notre-Dame Cathedral",
      "Arc de Triomphe",
      "Champs-Élysées",
      "Montmartre",
      "Sacré-Cœur",
      "Seine River",
      "Musée d'Orsay",
      "Palace of Versailles",
      "Luxembourg Gardens",
      "Tuileries Garden",
    ],
    dayTitles: [
      "Paris Landmarks",
      "Art & Museums",
      "Montmartre & Culture",
      "Seine & Historic Paris",
      "Versailles Day Trip",
      "Cafés & Boulevards",
    ],
    food: [
      "fresh croissants and café au lait",
      "French crêpes",
      "classic French pastries",
      "French bistro dishes",
      "cheese and bakery specialties",
    ],
    gettingAround:
      "Paris Metro, buses and walking, with trains for nearby day trips",
    hotelByTier: {
      budget: "a budget hotel around Montmartre or the Latin Quarter",
      standard: "a mid-range hotel in central Paris",
      luxury: "a luxury hotel near Champs-Élysées or the Louvre",
    },
  },

  london: {
    attractions: [
      "Big Ben",
      "London Eye",
      "Tower of London",
      "Buckingham Palace",
      "Westminster Abbey",
      "Tower Bridge",
      "British Museum",
      "Hyde Park",
      "St Paul's Cathedral",
      "Trafalgar Square",
      "Covent Garden",
      "Windsor Castle",
    ],
    dayTitles: [
      "Central London",
      "Royal London",
      "Historic London",
      "Museums & Culture",
      "Markets & Parks",
      "Windsor Day Trip",
    ],
    food: [
      "fish and chips",
      "traditional English breakfast",
      "Sunday roast",
      "afternoon tea",
      "Indian cuisine in London",
    ],
    gettingAround:
      "London Underground, buses and walking, with trains for day trips",
    hotelByTier: {
      budget: "a budget hotel or hostel around King's Cross or Paddington",
      standard: "a mid-range hotel around central London",
      luxury: "a luxury hotel around Mayfair or Westminster",
    },
  },

  new_york: {
    attractions: [
      "Times Square",
      "Central Park",
      "Statue of Liberty",
      "Empire State Building",
      "Brooklyn Bridge",
      "Rockefeller Center",
      "9/11 Memorial",
      "Metropolitan Museum of Art",
      "Fifth Avenue",
      "Wall Street",
      "High Line",
      "One World Observatory",
    ],
    dayTitles: [
      "Manhattan Icons",
      "Central Park & Museums",
      "Downtown New York",
      "Brooklyn & Bridges",
      "Skyscrapers & Skyline",
      "Arts & Culture",
    ],
    food: [
      "New York-style pizza",
      "bagels and cream cheese",
      "classic deli sandwiches",
      "street food and hot dogs",
      "international food in Queens",
    ],
    gettingAround:
      "New York City subway, buses and walking, with taxis for convenience",
    hotelByTier: {
      budget: "a budget hotel or hostel around Queens or Lower Manhattan",
      standard: "a mid-range hotel around Midtown Manhattan",
      luxury: "a luxury hotel near Central Park or Fifth Avenue",
    },
  },

  tokyo: {
    attractions: [
      "Tokyo Tower",
      "Shibuya Crossing",
      "Senso-ji Temple",
      "Meiji Shrine",
      "Tokyo Skytree",
      "Shinjuku",
      "Akihabara",
      "Imperial Palace",
      "Tsukiji Outer Market",
      "Ueno Park",
      "Harajuku",
      "Odaiba",
    ],
    dayTitles: [
      "Modern Tokyo",
      "Traditional Tokyo",
      "Shibuya & Harajuku",
      "Temples & Gardens",
      "Food & Markets",
      "Tokyo Bay",
    ],
    food: [
      "sushi at a local restaurant",
      "ramen in Shinjuku",
      "tempura",
      "Japanese curry",
      "street food around Asakusa",
    ],
    gettingAround:
      "Tokyo Metro, JR trains and walking, with taxis for shorter journeys",
    hotelByTier: {
      budget: "a budget hotel or hostel around Asakusa",
      standard: "a mid-range hotel around Shinjuku or Ueno",
      luxury: "a luxury hotel around Ginza or Tokyo Station",
    },
  },

  bangkok: {
    attractions: [
      "Grand Palace",
      "Wat Arun",
      "Wat Pho",
      "Chatuchak Weekend Market",
      "Khao San Road",
      "Chao Phraya River",
      "Jim Thompson House",
      "Lumpini Park",
      "ICONSIAM",
      "Wat Saket",
      "Chinatown Bangkok",
    ],
    dayTitles: [
      "Grand Palace & Temples",
      "Riverside Bangkok",
      "Markets & Shopping",
      "Old Bangkok",
      "Modern Bangkok",
      "Food & Night Markets",
    ],
    food: [
      "pad thai",
      "Thai green curry",
      "tom yum",
      "mango sticky rice",
      "street food in Chinatown",
    ],
    gettingAround:
      "BTS Skytrain, MRT, river boats, taxis and tuk-tuks",
    hotelByTier: {
      budget: "a budget hotel around Khao San Road",
      standard: "a mid-range hotel around Sukhumvit",
      luxury: "a luxury riverside or Sukhumvit hotel",
    },
  },

  bali: {
    attractions: [
      "Ubud",
      "Tegallalang Rice Terraces",
      "Uluwatu Temple",
      "Tanah Lot",
      "Seminyak Beach",
      "Kuta Beach",
      "Nusa Dua",
      "Sacred Monkey Forest",
      "Mount Batur",
      "Tirta Empul Temple",
      "Nusa Penida",
    ],
    dayTitles: [
      "Ubud & Rice Terraces",
      "Temple & Culture",
      "Beach Day",
      "South Bali",
      "Mountain Adventure",
      "Island Escape",
    ],
    food: [
      "nasi goreng",
      "mie goreng",
      "nasi campur",
      "Balinese satay",
      "local tropical fruit and desserts",
    ],
    gettingAround:
      "private drivers, taxis and ride-hailing services, with scooters commonly used locally",
    hotelByTier: {
      budget: "a budget guesthouse around Kuta or Ubud",
      standard: "a mid-range hotel or villa around Seminyak or Ubud",
      luxury: "a luxury resort around Nusa Dua or Ubud",
    },
  },

  rome: {
    attractions: [
      "Colosseum",
      "Roman Forum",
      "Pantheon",
      "Trevi Fountain",
      "Spanish Steps",
      "Vatican Museums",
      "St Peter's Basilica",
      "Piazza Navona",
      "Castel Sant'Angelo",
      "Villa Borghese",
      "Trastevere",
    ],
    dayTitles: [
      "Ancient Rome",
      "Vatican City",
      "Historic Centre",
      "Fountains & Piazzas",
      "Trastevere & Local Life",
      "Art & Architecture",
    ],
    food: [
      "carbonara",
      "cacio e pepe",
      "Roman-style pizza",
      "gelato",
      "supplì and local street food",
    ],
    gettingAround:
      "Metro, buses and extensive walking, with taxis for longer routes",
    hotelByTier: {
      budget: "a budget hotel around Termini or Trastevere",
      standard: "a mid-range hotel near the historic centre",
      luxury: "a luxury hotel near Piazza di Spagna or Via Veneto",
    },
  },

  istanbul: {
    attractions: [
      "Hagia Sophia",
      "Blue Mosque",
      "Topkapi Palace",
      "Grand Bazaar",
      "Spice Bazaar",
      "Bosphorus Cruise",
      "Galata Tower",
      "Dolmabahce Palace",
      "Basilica Cistern",
      "Sultanahmet Square",
      "Ortakoy",
    ],
    dayTitles: [
      "Historic Istanbul",
      "Sultanahmet Heritage",
      "Bazaars & Markets",
      "Bosphorus Views",
      "European & Asian Istanbul",
      "Palaces & Culture",
    ],
    food: [
      "Turkish kebabs",
      "baklava",
      "Turkish breakfast",
      "simit and street snacks",
      "meze and grilled dishes",
    ],
    gettingAround:
      "metro, trams, ferries and buses, with taxis available throughout the city",
    hotelByTier: {
      budget: "a budget hotel around Sultanahmet",
      standard: "a mid-range hotel around Beyoglu",
      luxury: "a luxury hotel overlooking the Bosphorus",
    },
  },

  sydney: {
    attractions: [
      "Sydney Opera House",
      "Sydney Harbour Bridge",
      "Bondi Beach",
      "Royal Botanic Garden",
      "Darling Harbour",
      "The Rocks",
      "Taronga Zoo",
      "Manly Beach",
      "Queen Victoria Building",
      "Blue Mountains",
      "Circular Quay",
    ],
    dayTitles: [
      "Sydney Harbour",
      "Beaches & Coastal Walks",
      "The Rocks & Heritage",
      "Wildlife & Nature",
      "City & Shopping",
      "Blue Mountains Day Trip",
    ],
    food: [
      "Australian brunch",
      "seafood around the harbour",
      "meat pies",
      "modern Australian cuisine",
      "fresh coffee and café food",
    ],
    gettingAround:
      "trains, buses, ferries and light rail, with walking around central areas",
    hotelByTier: {
      budget: "a budget hotel or hostel around Central or Kings Cross",
      standard: "a mid-range hotel around Sydney CBD",
      luxury: "a luxury hotel near Circular Quay or the harbour",
    },
  },

  kuala_lumpur: {
    attractions: [
      "Petronas Twin Towers",
      "Batu Caves",
      "Merdeka Square",
      "KL Tower",
      "Bukit Bintang",
      "Central Market",
      "Jalan Alor",
      "Thean Hou Temple",
      "Perdana Botanical Gardens",
      "Aquaria KLCC",
      "Chinatown",
    ],
    dayTitles: [
      "KL City Icons",
      "Petronas & Downtown",
      "Batu Caves",
      "Markets & Street Food",
      "Temples & Gardens",
      "Shopping & Nightlife",
    ],
    food: [
      "nasi lemak",
      "char kway teow",
      "roti canai",
      "satay",
      "Malaysian hawker food",
    ],
    gettingAround:
      "MRT, LRT, monorail, buses and ride-hailing services",
    hotelByTier: {
      budget: "a budget hotel around Chinatown or Bukit Bintang",
      standard: "a mid-range hotel around Bukit Bintang or KLCC",
      luxury: "a luxury hotel near the Petronas Towers",
    },
  },

  barcelona: {
    attractions: [
      "Sagrada Familia",
      "Park Güell",
      "Gothic Quarter",
      "Casa Batlló",
      "La Rambla",
      "Casa Milà",
      "Barceloneta Beach",
      "Montjuïc",
      "Picasso Museum",
      "Magic Fountain",
      "Camp Nou area",
    ],
    dayTitles: [
      "Gaudí & Architecture",
      "Gothic Barcelona",
      "Markets & La Rambla",
      "Beach & Waterfront",
      "Montjuïc & Views",
      "Art & Culture",
    ],
    food: [
      "Spanish tapas",
      "paella",
      "patatas bravas",
      "crema catalana",
      "fresh seafood",
    ],
    gettingAround:
      "Barcelona Metro, buses and walking, with trains for nearby attractions",
    hotelByTier: {
      budget: "a budget hostel around Eixample or the Gothic Quarter",
      standard: "a mid-range hotel around Eixample",
      luxury: "a luxury hotel near Passeig de Gràcia",
    },
  },

  amsterdam: {
    attractions: [
      "Rijksmuseum",
      "Van Gogh Museum",
      "Anne Frank House",
      "Canal Ring",
      "Dam Square",
      "Jordaan",
      "Vondelpark",
      "Royal Palace Amsterdam",
      "Albert Cuyp Market",
      "NEMO Science Museum",
      "Heineken Experience",
    ],
    dayTitles: [
      "Amsterdam Canals",
      "Art & Museums",
      "Historic Amsterdam",
      "Jordaan & Markets",
      "Parks & Local Life",
      "Canal Evening",
    ],
    food: [
      "Dutch pancakes",
      "stroopwafels",
      "Dutch cheese",
      "herring",
      "bitterballen",
    ],
    gettingAround:
      "trams, metro, buses, bicycles and walking",
    hotelByTier: {
      budget: "a budget hostel around Amsterdam Noord or the city centre",
      standard: "a mid-range hotel around the Canal Ring",
      luxury: "a luxury canal-side hotel in central Amsterdam",
    },
  },

  maldives: {
    attractions: [
      "Malé",
      "Malé Fish Market",
      "Hukuru Miskiy",
      "Grand Friday Mosque",
      "Artificial Beach",
      "Banana Reef",
      "Hulhumalé",
      "Coral Reefs",
      "Local Island Experiences",
      "Snorkeling Lagoons",
      "Sunset Cruise",
    ],
    dayTitles: [
      "Malé & Local Culture",
      "Island Resort Escape",
      "Snorkeling & Coral Reefs",
      "Water Activities",
      "Beach & Sunset",
      "Island Life",
    ],
    food: [
      "Maldivian fish curry",
      "mas huni",
      "garudhiya",
      "fried reef fish",
      "coconut-based local dishes",
    ],
    gettingAround:
      "speedboats, domestic flights and seaplanes between islands, with walking on local islands",
    hotelByTier: {
      budget: "a guesthouse on a local island such as Hulhumalé",
      standard: "a mid-range island resort",
      luxury: "a luxury private-island resort with overwater villas",
    },
  },
};

// ============================================================
// COMMON CITY ALIASES
// ============================================================

const ALIASES: Record<string, string> = {
  // India
  bangalore: "bengaluru",
  bombay: "mumbai",
  madras: "chennai",
  calcutta: "kolkata",
  panaji: "goa",
  panjim: "goa",
  benaras: "varanasi",
  banaras: "varanasi",
  udaypur: "udaipur",

  // International
  "new york city": "new_york",
  nyc: "new_york",
  "kuala lumpur": "kuala_lumpur",
  bali: "bali",
  maldives: "maldives",
};

function matchCity(destination: string): CityData | null {
  const key = (destination.trim().toLowerCase().split(",")[0] ?? "").trim();

  const canonical = ALIASES[key] ?? key;

  return CITY_DATA[canonical] ?? null;
}

// ============================================================
// FALLBACK FOR DESTINATIONS NOT IN THE DATASET
// ============================================================

const FALLBACK_STOPS = (destination: string) => [
  `${destination} City Center`,
  `${destination} Old Quarter`,
  `${destination} Local Market`,
  `${destination} Riverside / Waterfront`,
  `${destination} Viewpoint`,
  `${destination} Museum`,
  `${destination} Cultural Center`,
  `${destination} Main Bazaar`,
  `${destination} Heritage Walk`,
  `${destination} Sunset Point`,
];

function pick<T>(arr: T[], index: number): T {
  const item = arr[index % arr.length];

  if (item === undefined) {
    throw new Error("pick() called on an empty array");
  }

  return item;
}

// ============================================================
// MAIN ITINERARY BUILDER
// ============================================================

export function buildLocalItinerary(
  trip: {
    destination: string;
    budget: number;
    hotelPreference: string;
  },
  days: number,
): { days: LocalDay[] } {
  const city = matchCity(trip.destination);

  const stops = city
    ? city.attractions
    : FALLBACK_STOPS(trip.destination);

  const titles = city?.dayTitles ?? [];

  const foods = city?.food ?? [
    `local ${trip.destination} cuisine`,
  ];

  const gettingAround =
    city?.gettingAround ??
    "local taxis, autos and walking";

  const tier = tierOf(trip.hotelPreference);

  const hotel = city
    ? city.hotelByTier[tier]
    : `a ${tier} stay near ${trip.destination} city center`;

  const dailyBudget = Math.max(
    800,
    Math.round(
      (trip.budget || days * 3000) /
        Math.max(1, days),
    ),
  );

  const result: LocalDay[] = [];

  for (let d = 1; d <= days; d++) {
    const base = (d - 1) * 3;

    const morningStop = pick(stops, base);
    const afternoonStop = pick(stops, base + 1);
    const eveningStop = pick(stops, base + 2);

    const foodLine = pick(foods, d - 1);

    const title = titles.length
      ? pick(titles, d - 1)
      : `Day ${d} in ${trip.destination}`;

    // Gentle day-to-day cost variance
    // so every card isn't identical.
    const variance =
      0.85 +
      (((d * 37) % 10) / 10) * 0.3;

    const cost =
      Math.round(
        (dailyBudget * variance) / 50,
      ) * 50;

    result.push({
      day: d,
      title,
      morning: `Visit ${morningStop}.`,
      afternoon: `Explore ${afternoonStop}.`,
      evening: `${eveningStop}. Dinner: ${foodLine}.`,
      hotel,
      travel: `Get around using ${gettingAround}.`,
      cost,
    });
  }

  return { days: result };
}