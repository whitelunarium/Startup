export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  frontImage: string;
  backImage: string;
  layout: "standard" | "tall" | "wide" | "feature";
};

export const products: Product[] = [
  {
    id: 1,
    name: "Structured Wool Coat",
    category: "Outerwear",
    price: "$320",
    frontImage:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    layout: "feature",
  },
  {
    id: 2,
    name: "Pleated Column Dress",
    category: "Dresses",
    price: "$210",
    frontImage:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    layout: "tall",
  },
  {
    id: 3,
    name: "Leather Shoulder Bag",
    category: "Accessories",
    price: "$180",
    frontImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
    layout: "standard",
  },
  {
    id: 4,
    name: "Minimal Poplin Shirt",
    category: "Shirting",
    price: "$95",
    frontImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
    layout: "wide",
  },
  {
    id: 5,
    name: "Tailored Straight Trouser",
    category: "Trousers",
    price: "$140",
    frontImage:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    layout: "standard",
  },
  {
    id: 6,
    name: "Soft Frame Sunglasses",
    category: "Accessories",
    price: "$75",
    frontImage:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
    layout: "tall",
  },
  {
    id: 7,
    name: "Fine Knit Layer",
    category: "Knitwear",
    price: "$110",
    frontImage:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
    layout: "standard",
  },
  {
    id: 8,
    name: "Architectural Heel",
    category: "Shoes",
    price: "$260",
    frontImage:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80",
    backImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    layout: "wide",
  },
];
