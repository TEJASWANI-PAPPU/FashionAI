export const categories = [
  "Shirts",
  "T-Shirts",
  "Dresses",
  "Sarees",
  "Kurtis",
  "Jeans",
  "Jackets",
  "Hoodies",
  "Shoes",
  "Bags",
  "Earrings",
  "Necklaces",
  "Watches",
  "Accessories"
];

export const colors = [
  "Emerald Green",
  "Royal Blue",
  "Burgundy",
  "Navy Blue",
  "Teal",
  "Ivory",
  "Charcoal",
  "Mustard",
  "Plum",
  "Forest Green",
  "Coral",
  "Black",
  "White",
  "Olive",
  "Rose Pink",
  "Lavender",
  "Maroon",
  "Copper",
  "Sky Blue",
  "Chocolate"
];

export const patterns = ["Solid", "Floral", "Striped", "Printed", "Embroidered", "Checked", "Geometric", "Denim"];
export const seasons = ["Summer", "Winter", "Rainy", "Spring", "All Season"];
export const occasions = ["Casual", "Office", "Party", "Festive", "Wedding", "Travel", "College", "Date Night"];
export const genders = ["Women", "Men", "Unisex"];

const imagePools = {
  Shirts: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
  "T-Shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  Dresses: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  Sarees: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
  Kurtis: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
  Jeans: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
  Jackets: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
  Hoodies: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  Shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  Bags: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
  Earrings: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  Necklaces: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
  Watches: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
  Accessories: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80"
};

export function generateProducts(count = 560) {
  return Array.from({ length: count }, (_, index) => {
    const category = categories[index % categories.length];
    const color = colors[(index * 3) % colors.length];
    const pattern = patterns[(index * 5) % patterns.length];
    const season = seasons[(index * 7) % seasons.length];
    const occasion = occasions[(index * 11) % occasions.length];
    const gender = genders[index % genders.length];
    const price = 499 + ((index * 137) % 9500);
    const rating = Number((3.6 + ((index * 17) % 15) / 10).toFixed(1));

    return {
      name: `${color} ${pattern} ${category}`,
      category,
      color,
      subColor: color.split(" ").at(-1),
      pattern,
      season,
      occasion,
      gender,
      price,
      rating,
      imageUrl: imagePools[category],
      tags: [
        category.toLowerCase(),
        color.toLowerCase(),
        pattern.toLowerCase(),
        season.toLowerCase(),
        occasion.toLowerCase(),
        season === "Rainy" ? "waterproof" : "",
        season === "Summer" ? "cotton" : "",
        season === "Winter" ? "warm" : ""
      ].filter(Boolean),
      description: `${color} ${category.toLowerCase()} with a ${pattern.toLowerCase()} finish for ${occasion.toLowerCase()} styling in ${season.toLowerCase()} weather.`,
      stock: 25 + (index % 140),
      visualEmbedding: Array.from({ length: 16 }, (_, i) => Number((((index + 1) * (i + 3)) % 97 / 97).toFixed(4)))
    };
  });
}
