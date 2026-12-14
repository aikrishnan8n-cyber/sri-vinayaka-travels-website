export type Vehicle = {
  id: string;
  name: string;
  seating: string;
  ratePerKm: number;
  minimumKmPerDay: number;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  enquiryName: string;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    seating: "7 + 1",
    ratePerKm: 23,
    minimumKmPerDay: 300,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Toyota_Innova_Crysta.jpg/1280px-Toyota_Innova_Crysta.jpg",
    fallbackImage: "/images/vehicle-innova-crysta.webp",
    imageAlt: "Silver Toyota Innova Crysta, photographed from the front side",
    enquiryName: "Innova Crysta",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    seating: "7 + 1",
    ratePerKm: 20,
    minimumKmPerDay: 300,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Toyota_Innova_KUN40_FL1_2.5_G_White_Pearl.jpg/1280px-Toyota_Innova_KUN40_FL1_2.5_G_White_Pearl.jpg",
    fallbackImage: "/images/vehicle-innova.webp",
    imageAlt: "White standard Toyota Innova KUN40, not an Innova Crysta",
    enquiryName: "Innova",
  },
  {
    id: "etios",
    name: "Toyota Etios",
    seating: "4 + 1",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Toyota_Etios_top_left_front.jpg/1280px-Toyota_Etios_top_left_front.jpg",
    fallbackImage: "/images/vehicle-etios.webp",
    imageAlt: "Toyota Etios sedan, photographed from the front side",
    enquiryName: "Etios",
  },
  {
    id: "dzire",
    name: "Maruti Suzuki Dzire",
    seating: "To be confirmed",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Suzuki_Dzire_%28III%2C_Facelift%29_%E2%80%93_h_29112026.jpg/1280px-Suzuki_Dzire_%28III%2C_Facelift%29_%E2%80%93_h_29112026.jpg",
    fallbackImage: "/images/vehicle-dzire.webp",
    imageAlt: "White Maruti Suzuki Dzire sedan, photographed from the rear side",
    enquiryName: "Dzire",
  },
];
