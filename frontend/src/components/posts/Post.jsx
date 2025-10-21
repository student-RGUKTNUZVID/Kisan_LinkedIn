import Post2 from "../post/Post2";
import "./post.css";

// Array of crop details with 3-line descriptions
const crops = [
  {
    imgSrc: "/mirchi.webp",
    title: "Spicy Red Mirchi",
    description:
      "Mirchi adds spice and color to dishes. It is rich in vitamins A and C. Widely grown in India and exported worldwide. Mirchi (Chili Pepper) is an important spice crop cultivated for its pungent fruits. It is widely used in cooking, medicine, and as a natural coloring agent.",
    date: "2 hours ago",
  },
  {
    imgSrc: "/corn.webp",
    title: "Golden Corn",
    description:
      "Corn is a staple food in many countries. It is high in fiber and energy. Used in food, fodder, and biofuel production. Corn is a widely grown cereal crop that thrives in warm temperatures (20-30°C) and well-drained loamy soils. It requires adequate nitrogen fertilizers and regular irrigation for high yield. Harvesting is done 90-120 days after planting, with uses in food, fodder, and biofuel production.",
    date: "5 hours ago",
  },
  {
    imgSrc: "/cane.webp",
    title: "Sweet Sugarcane",
    description:
      "Sugarcane is the main source of sugar. It thrives in tropical climates. Also used for making ethanol and jaggery. Sugarcane is a tropical crop that needs high temperatures (25-35°C) and ample water supply. It has a long growth cycle of 10-18 months and is mainly used for sugar and ethanol production. Proper pest control and ratoon management improve yield and profitability.",
    date: "3 days ago",
  },
  {
    imgSrc: "/sesum.webp",
    title: "Healthy Sesame",
    description:
      "Sesame seeds are packed with nutrients. They are used in oil extraction and cooking. Known for their high calcium content. Sesame is a drought-tolerant oilseed crop that grows well in warm climates (25-30°C) with sandy loam soil. It requires minimal irrigation and is harvested 80-100 days after sowing. The seeds are rich in oil and protein, making them valuable for edible oils and health products.",
    date: "5 days ago",
  },
  {
    imgSrc: "/paddy.webp",
    title: "Nutritious Paddy",
    description:
      "Paddy fields provide rice, a staple food. It requires ample water for cultivation. Grown mainly in Asia and Africa. Paddy is a water-intensive crop requiring high humidity and temperatures (20-35°C). It is grown in flooded fields and harvested in 100-150 days, depending on the variety. Rice is a staple food for billions and is processed into various products like flour and bran oil.",
    date: "6 hours ago",
  },
  {
    imgSrc: "/img21.jpg",
    title: "Organic Farming",
    description:
      "Organic farming avoids harmful chemicals. It promotes soil health and biodiversity. A sustainable way to grow crops. This crop represents a variety of cultivated plants, each with unique climatic and soil requirements. Proper fertilization, irrigation, and pest control enhance yield. Sustainable farming practices ensure better productivity and environmental balance. 🚜",
    date: "1 week ago",
  },
];

export default function Post() {
  return (
    <div className="post">
      {crops.map((crop, index) => (
        <Post2
          key={index}
          imgSrc={crop.imgSrc}
          title={crop.title}
          description={crop.description}
          date={crop.date}
        />
      ))}
    </div>
  );
}
