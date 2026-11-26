import { MongoClient } from "mongodb";
import { readFileSync, unlinkSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const envPath = join(__dirname, "..", ".env");
let uri;
try {
  const envContent = readFileSync(envPath, "utf-8");
  const match = envContent.match(/MONGO(?:DB)?_URI=(.+)/);
  uri = match ? match[1].trim().replace(/\s+/g, "") : null;
} catch (error) {
  console.error("❌ Could not read .env file", error);
  process.exit(1);
}

const content = `# Nepal UNESCO Heritage Sites Tour: The Complete 2026/2027 Guide

Nepal is world-renowned for the soaring peaks of the Himalayas, but its ancient cultural heritage is equally awe-inspiring. Packed into the vibrant Kathmandu Valley and across the Terai lowlands are some of the most intricate temple complexes, holy Buddhist stupas, and royal palaces in Asia.

Whether you are embarking on your first trip to Nepal or combining a Himalayan trek with cultural sightseeing, this comprehensive guide covers the top UNESCO World Heritage Sites you must experience in 2026, complete with entry fees, etiquette tips, and transport recommendations.

## 1. Kathmandu Valley: The Living Royal Cities

The Kathmandu Valley contains seven distinct monument zones recognized by UNESCO, representing the zenith of Newari architectural mastery.

### Patan Durbar Square (Lalitpur)
Often hailed as the city of fine arts, Patan Durbar Square is the most refined of the royal squares. Here, traditional red-brick palaces and stone-carved pagoda temples stand in harmonious alignment. Highlights include the multi-tiered Krishna Mandir constructed entirely of stone, the gilded Golden Temple (Hiranya Varna Mahavihar), and the meticulously restored Sundari Chowk with its royal bath.

* Foreigner Entry Fee: NPR 1,000 (~$7.50 USD)
* SAARC Citizens: NPR 250
* Best Time to Visit: Late afternoon for warm golden sunlight reflecting off the temple wood carvings.

### Boudhanath Stupa
Standing as one of the largest spherical stupas in the world, Boudhanath is the beating spiritual heart of Tibetan Buddhism in Kathmandu. The massive white dome is crowned by the all-seeing eyes of Buddha, draped with thousands of fluttering prayer flags. Circling the stupa (always clockwise, kora) alongside chanting monks and spinning prayer wheels is a deeply peaceful experience.

* Foreigner Entry Fee: NPR 400
* SAARC Citizens: NPR 100
* Insider Tip: Visit during evening dusk when surrounding rooftop cafes illuminate butter lamps and Tibetan horns sound across the square.

### Bhaktapur Durbar Square & Pottery Square
Stepping into Bhaktapur feels like walking through an open-air medieval museum. Free of most vehicle traffic, its cobblestone streets lead to the 5-story Nyatapola Temple (the tallest pagoda in Nepal) and the 55-Window Palace. Just a short stroll away is Pottery Square, where master artisans spin traditional clay pots on wooden wheels and lay them across sunny courtyards to dry.

* Foreigner Entry Fee: NPR 1,800 (~$13.50 USD)
* SAARC Citizens: NPR 500

### Swayambhunath (The Sacred Monkey Temple)
Perched atop a forested hill west of Kathmandu, Swayambhunath commands panoramic 360-degree views of the entire valley bowl. The complex blends Hindu and Buddhist iconography, populated by holy rhesus macaques. Climb the 365 ancient stone steps flanked by painted Buddha statues for an invigorating morning pilgrimage.

* Foreigner Entry Fee: NPR 200
* SAARC Citizens: NPR 50

### Kathmandu Durbar Square (Basantapur)
The historic seat of the Malla and Shah kings, Kathmandu Durbar Square is home to the ornate Kumari Ghar, residence of the living goddess Kumari. Gaze at the towering Maju Dega temple and the dramatic Taleju Temple.

## 2. Beyond the Valley: Lumbini & Terai Heritage

### Lumbini: The Birthplace of Lord Buddha
Located in the southern plains of Rupandehi, Lumbini is one of the world's most sacred pilgrimage destinations. The UNESCO Sacred Garden houses the Maya Devi Temple, marking the exact marker stone of Siddhartha Gautama's birth in 623 BC, alongside the Ashoka Pillar erected by Emperor Ashoka in 249 BC and the ancient Pushkarani sacred pond.

Surrounding the Sacred Garden are international monasteries built by Buddhist communities from Japan, Thailand, Myanmar, Germany, and Sri Lanka.

* Foreigner Entry Fee: NPR 500
* Recommended Duration: 1 to 2 days

### Janakpur: The Majestic Janaki Mandir
While awaiting UNESCO nomination, Janaki Temple in Janakpur is an architectural marvel unlike anywhere else in Nepal. Built in 1910 by Queen Vrisha Bhanu of Tikamgarh in pure white stone, this 3-story palace blends Mughal and Rajput palace architecture with Hindu sanctity. It celebrates the birthplace of Goddess Sita and her marriage to Lord Rama.

## 3. Himalayan Spiritual Heritage: Tengboche Monastery

For trekkers heading toward Everest Base Camp, the Tengboche Monastery (Dawa Choling Gompa) at 3,867 meters is the spiritual epicenter of the Khumbu Sherpa community. Framed dramatically by the summit pyramids of Ama Dablam, Everest, and Lhotse, the monastery hosts the sacred Mani Rimdu festival each autumn.

## 4. Practical Travel Advice & Etiquette for 2026

* Dress Modestly: When entering stupas and temples, ensure shoulders and knees are covered. Remove leather items and footwear before entering sacred inner sanctums.
* Always Circle Clockwise: In Buddhist tradition, stupas and mani stone walls should always be circumnavigated clockwise (pradaksina).
* Hire Local Guides: The depth of Nepalese mythology and woodcarving symbolism comes alive when explained by a certified heritage guide.
* Photography Permissions: Always ask permission before photographing worshipers or sadhus. Drones are strictly prohibited inside all UNESCO monument zones without specialized federal ministry permits.

## 5. Getting Around: The Advantages of Private Scorpio Hire

Nepal's heritage sites are spread across hills, valleys, and regional highways. While tourist buses run between major cities, traveling to places like Bhaktapur, Janakpur, Chitwan's Tharu villages, or Bandipur on public transport can be slow and rigid.

Hiring a private 4WD Mahindra Scorpio or tourist vehicle with an experienced local driver from Hamro Yatra Adventure allows you to:
* Travel comfortably on your own schedule without rushing between monument zones.
* Avoid the hassle of negotiating local taxis or crowded transit hubs.
* Safely navigate highway stretches and mountain roads with a professional driver who knows road conditions intimately.
* Stop at scenic viewpoints, river gorges, and authentic village eateries along the journey.

Contact our team in Lakeside, Pokhara at +977 9856006671 or book directly online to tailor your custom Nepal Heritage Tour package.`;

const newBlog = {
  title: "Nepal UNESCO Heritage Sites Tour: The Complete 2026/2027 Guide",
  slug: "nepal-unesco-heritage-sites-complete-guide-2026",
  excerpt:
    "Explore Nepal's most magnificent UNESCO World Heritage Sites from Kathmandu Valley to Lumbini and Janakpur. Complete guide covering temple history, entry fees, photography tips, and private vehicle hire.",
  content: content,
  featuredImage:
    "https://upload.wikimedia.org/wikipedia/commons/3/37/Patan_Durbar_Square_entrance_2022.jpg",
  category: "Cultural Tours",
  tags: [
    "Nepal Heritage",
    "UNESCO World Heritage",
    "Kathmandu Valley",
    "Patan Durbar Square",
    "Boudhanath",
    "Lumbini Tour",
    "Scorpio Tour Nepal",
    "Cultural Travel",
  ],
  author: {
    name: "Hamro Yatra Team",
    avatar: "/hamro yatra.jpeg",
  },
  status: "published",
  featured: true,
  readTime: 8,
  views: 142,
  createdAt: new Date(),
  updatedAt: new Date(),
};

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  const blogsCollection = db.collection("blogs");

  const result = await blogsCollection.updateOne(
    { slug: newBlog.slug },
    { $set: newBlog },
    { upsert: true }
  );

  console.log("✅ Blog saved successfully:", result);
  await client.close();
}

run().catch((e) => {
  console.error("❌ Error saving blog:", e);
  process.exit(1);
});
