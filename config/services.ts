import { Service } from "@/types/service";

export const servicesConfig: Service[] = [
  {
    id: "haircut",
    name: "Haircut",
    description: "Expert tailoring for your unique face shape and lifestyle.",
    duration: "60 min",
    price: "₹1,500+", 
    category: "Hair"
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    description: "Flawless finishes for special occasions and every day.",
    duration: "45 min",
    price: "₹1,000+",
    category: "Hair"
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    description: "Deep conditioning and revitalizing treatments for optimal hair health.",
    duration: "90 min",
    price: "₹2,500+",
    category: "Hair"
  },
  {
    id: "luxury-facial",
    name: "Luxury Facial",
    description: "Bespoke skincare treatments utilizing premium ingredients for a radiant glow.",
    duration: "75 min",
    price: "₹3,500+",
    category: "Skin"
  },
  {
    id: "skin-care",
    name: "Skin Care",
    description: "Advanced dermatological treatments for lasting skin vitality.",
    duration: "60 min",
    price: "₹2,000+",
    category: "Skin"
  },
  {
    id: "men-grooming",
    name: "Men Grooming",
    description: "Precision beard detailing and classic gentlemen's grooming packages.",
    duration: "45 min",
    price: "₹1,200+",
    category: "Grooming"
  }
];
