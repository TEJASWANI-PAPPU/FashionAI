import axios from "axios";

export async function getWeather(lat, lon) {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    return { condition: "Clear", temp: 28, source: "demo", city: "Demo City" };
  }
  const url = "https://api.openweathermap.org/data/2.5/weather";
  const { data } = await axios.get(url, { params: { lat, lon, appid: key, units: "metric" } });
  return {
    condition: data.weather?.[0]?.main || "Clear",
    description: data.weather?.[0]?.description,
    temp: data.main?.temp,
    city: data.name,
    source: "openweather"
  };
}

export function weatherTags(weather) {
  const condition = `${weather.condition} ${weather.description || ""}`.toLowerCase();
  if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("thunder")) {
    return ["rainy", "waterproof", "umbrella", "raincoat", "jacket", "shoes"];
  }
  if (Number(weather.temp) <= 18 || condition.includes("snow")) {
    return ["winter", "jacket", "hoodie", "sweater", "warm"];
  }
  if (Number(weather.temp) >= 30 || condition.includes("clear")) {
    return ["summer", "cotton", "sunglasses", "cap", "breathable"];
  }
  return ["all-season", "casual", "comfortable"];
}
