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
      imageUrl: `https://source.unsplash.com/900x1200/?fashion,${encodeURIComponent(category)},${encodeURIComponent(color)}`,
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
