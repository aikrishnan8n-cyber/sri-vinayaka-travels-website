export type DestinationCategory = "Temples" | "Hill Stations" | "Heritage" | "Beaches" | "Nature";

export type Destination = {
  id: string;
  name: string;
  region: string;
  category: DestinationCategory;
  image: string;
  fallbackImage: string;
};

const pexels = (photoId: string) =>
  `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=1280`;

const tirumala = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Tirumala_Anand_nilayam_978.jpg/1280px-Tirumala_Anand_nilayam_978.jpg";
const srikalahasti = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Kalahasthi_Temple_Raja_Gopuram.jpg/1280px-Kalahasthi_Temple_Raja_Gopuram.jpg";
const kanipakam = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Galipgopuram_of_Kanipakam_temple_%28May_2019%29_1.jpg/1280px-Galipgopuram_of_Kanipakam_temple_%28May_2019%29_1.jpg";
const vellore = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lakshmi_Narayani_temple%2C_Sripuram_%283976671366%29.jpg/1280px-Lakshmi_Narayani_temple%2C_Sripuram_%283976671366%29.jpg";
const tiruchanur = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Tiruchanuru_City_Holy_Place.jpg/1280px-Tiruchanuru_City_Holy_Place.jpg";
const srinivasaMangapuram = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Srinivasamangapuram.jpg/1280px-Srinivasamangapuram.jpg";
const govindaraja = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Main_gopuram_at_govindarajaswami_temple_at_tirupati.JPG/1280px-Main_gopuram_at_govindarajaswami_temple_at_tirupati.JPG";
const chandragiri = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Chandragiri_fort.jpg/1024px-Chandragiri_fort.jpg";

export const ROUTE_DESTINATIONS: Destination[] = [
  { id: "tirumala", name: "Tirumala", region: "Tirupati, Andhra Pradesh", category: "Temples", image: tirumala, fallbackImage: "/images/route-tirumala.webp" },
  { id: "srikalahasti", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", image: srikalahasti, fallbackImage: "/images/route-srikalahasti.webp" },
  { id: "kanipakam", name: "Kanipakam", region: "Chittoor, Andhra Pradesh", category: "Temples", image: kanipakam, fallbackImage: "/images/route-kanipakam.webp" },
  { id: "tiruchanur", name: "Tiruchanur", region: "Tirupati, Andhra Pradesh", category: "Temples", image: tiruchanur, fallbackImage: "/images/route-tirumala.webp" },
  { id: "srinivasa-mangapuram", name: "Srinivasa Mangapuram", region: "Tirupati, Andhra Pradesh", category: "Temples", image: srinivasaMangapuram, fallbackImage: "/images/gallery-tirupati.webp" },
  { id: "govindaraja", name: "Govindaraja Swamy Temple", region: "Tirupati, Andhra Pradesh", category: "Temples", image: govindaraja, fallbackImage: "/images/route-srikalahasti.webp" },
  { id: "chandragiri", name: "Chandragiri", region: "Tirupati district, Andhra Pradesh", category: "Heritage", image: chandragiri, fallbackImage: "/images/route-kanipakam.webp" },
  { id: "vellore", name: "Vellore Golden Temple", region: "Vellore, Tamil Nadu", category: "Temples", image: vellore, fallbackImage: "/images/route-vellore.webp" },
  { id: "chennai", name: "Chennai", region: "Tamil Nadu", category: "Heritage", image: pexels("8572308"), fallbackImage: "/images/route-chennai.webp" },
  { id: "bangalore", name: "Bangalore", region: "Karnataka", category: "Heritage", image: pexels("40535410"), fallbackImage: "/images/route-bangalore.webp" },
  { id: "kanchipuram", name: "Kanchipuram", region: "Tamil Nadu", category: "Temples", image: pexels("10329534"), fallbackImage: "/images/route-srikalahasti.webp" },
  { id: "mysore", name: "Mysore", region: "Karnataka", category: "Heritage", image: pexels("27680519"), fallbackImage: "/images/route-mysore.webp" },
  { id: "pondicherry", name: "Pondicherry", region: "Puducherry", category: "Beaches", image: pexels("40728866"), fallbackImage: "/images/gallery-goa.webp" },
  { id: "rameswaram", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", image: pexels("37359057"), fallbackImage: "/images/gallery-rameswaram.webp" },
  { id: "madurai", name: "Madurai", region: "Tamil Nadu", category: "Temples", image: pexels("41139407"), fallbackImage: "/images/gallery-kashi.webp" },
  { id: "ooty", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", image: pexels("37466016"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "kodaikanal", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", image: pexels("35761660"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "munnar", name: "Munnar", region: "Kerala", category: "Hill Stations", image: pexels("29023410"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "coorg", name: "Coorg", region: "Karnataka", category: "Nature", image: pexels("33046721"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "hampi", name: "Hampi", region: "Karnataka", category: "Heritage", image: pexels("37626166"), fallbackImage: "/images/gallery-hampi.webp" },
];

export const GALLERY_DESTINATIONS: Destination[] = [
  { id: "tirupati-balaji", name: "Tirupati Balaji", region: "Andhra Pradesh", category: "Temples", image: tirumala, fallbackImage: "/images/gallery-tirupati.webp" },
  { id: "rameswaram-gallery", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", image: pexels("37359057"), fallbackImage: "/images/gallery-rameswaram.webp" },
  { id: "kashi-vishwanath", name: "Kashi Vishwanath", region: "Uttar Pradesh", category: "Temples", image: pexels("32998754"), fallbackImage: "/images/gallery-kashi.webp" },
  { id: "ooty-gallery", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", image: pexels("37466016"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "munnar-gallery", name: "Munnar", region: "Kerala", category: "Hill Stations", image: pexels("29023410"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "goa-gallery", name: "Goa", region: "Goa", category: "Beaches", image: pexels("23630487"), fallbackImage: "/images/gallery-goa.webp" },
  { id: "jaipur-gallery", name: "Jaipur", region: "Rajasthan", category: "Heritage", image: pexels("38985966"), fallbackImage: "/images/gallery-jaipur.webp" },
  { id: "hampi-gallery", name: "Hampi", region: "Karnataka", category: "Heritage", image: pexels("37626166"), fallbackImage: "/images/gallery-hampi.webp" },
  { id: "tirumala-gallery", name: "Tirumala", region: "Andhra Pradesh", category: "Temples", image: tirumala, fallbackImage: "/images/route-tirumala.webp" },
  { id: "srikalahasti-gallery", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", image: srikalahasti, fallbackImage: "/images/route-srikalahasti.webp" },
  { id: "kanipakam-gallery", name: "Kanipakam", region: "Andhra Pradesh", category: "Temples", image: kanipakam, fallbackImage: "/images/route-kanipakam.webp" },
  { id: "vellore-gallery", name: "Vellore Golden Temple", region: "Tamil Nadu", category: "Temples", image: vellore, fallbackImage: "/images/route-vellore.webp" },
  { id: "meghalaya", name: "Shillong", region: "Meghalaya", category: "Nature", image: pexels("30123385"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "darjeeling", name: "Darjeeling", region: "West Bengal", category: "Hill Stations", image: pexels("33736751"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "shimla", name: "Shimla", region: "Himachal Pradesh", category: "Hill Stations", image: pexels("1147537"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "manali", name: "Manali", region: "Himachal Pradesh", category: "Hill Stations", image: pexels("37466126"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "kodaikanal-gallery", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", image: pexels("35761660"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "coorg-gallery", name: "Coorg", region: "Karnataka", category: "Nature", image: pexels("33046721"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "araku", name: "Araku Valley", region: "Andhra Pradesh", category: "Nature", image: pexels("14522408"), fallbackImage: "/images/gallery-ooty.webp" },
  { id: "kerala-backwaters", name: "Kerala Backwaters", region: "Kerala", category: "Nature", image: pexels("33249971"), fallbackImage: "/images/gallery-goa.webp" },
  { id: "pondicherry-gallery", name: "Pondicherry", region: "Puducherry", category: "Beaches", image: pexels("40728866"), fallbackImage: "/images/gallery-goa.webp" },
  { id: "mahabalipuram", name: "Mahabalipuram", region: "Tamil Nadu", category: "Heritage", image: pexels("37271212"), fallbackImage: "/images/route-chennai.webp" },
  { id: "mysore-palace", name: "Mysore Palace", region: "Karnataka", category: "Heritage", image: pexels("27680519"), fallbackImage: "/images/route-mysore.webp" },
  { id: "ajanta", name: "Ajanta Caves", region: "Maharashtra", category: "Heritage", image: pexels("31928521"), fallbackImage: "/images/gallery-hampi.webp" },
  { id: "madurai-gallery", name: "Madurai Meenakshi Temple", region: "Tamil Nadu", category: "Temples", image: pexels("41139407"), fallbackImage: "/images/gallery-kashi.webp" },
  { id: "golden-temple", name: "Golden Temple", region: "Punjab", category: "Temples", image: pexels("5927802"), fallbackImage: "/images/gallery-rameswaram.webp" },
  { id: "jagannath", name: "Jagannath Temple", region: "Odisha", category: "Temples", image: pexels("32594724"), fallbackImage: "/images/gallery-tirupati.webp" },
  { id: "rishikesh", name: "Rishikesh", region: "Uttarakhand", category: "Nature", image: pexels("37613726"), fallbackImage: "/images/gallery-munnar.webp" },
  { id: "andaman", name: "Andaman Islands", region: "Andaman & Nicobar", category: "Beaches", image: pexels("36512237"), fallbackImage: "/images/gallery-goa.webp" },
  { id: "konark", name: "Konark Sun Temple", region: "Odisha", category: "Heritage", image: pexels("36392913"), fallbackImage: "/images/gallery-hampi.webp" },
];
