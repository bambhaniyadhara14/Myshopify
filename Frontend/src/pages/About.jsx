import { FaSearch, FaTruck, FaRegThumbsUp } from "react-icons/fa";
import "../ui/About.css";

const events = [
  {
    Icon: FaSearch,
    title: "Icon block with text",
    text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What’s more, you can search our site if you know exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
  },
  {
    Icon: FaTruck,
    title: "Delivery to all regions",
    text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be.",
  },
  {
    Icon: FaRegThumbsUp,
    title: "The highest quality of products",
    text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control, so no characteristics mismatch can escape the eye of our professionals.",
  },
];

const team = [
  { name: "John Doe", role: "Senior salesman with 15 years of experience. He knows everything about the products he offers." },
  { name: "Jessica Priston", role: "Mega positive shop assistant always ready to help you make the right choice and charm you with a smile." },
  { name: "Sam Kromstain", role: "Wholesale manager. Contact him if you want to buy a batch of the products offered at our store." },
  { name: "Edna Barton", role: "Quality control manager. Her mission is to check the products we ship and settle quality issues if any." },
];

const testimonials = [
  { name: "Mary Taba", text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I’ll be your loyal customer in future as well. I wish your store many more years of prosperity." },
  { name: "Virginia Ubert", text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always, friendly and very helpful. You managed to exceed my expectations!" },
];

export default function About() {
  return (
    <div className="about">
      <h1 className="about-title">About Us</h1>

      <h2>Catering to your requirements, handling your needs with care</h2>
      <p>Our store is more than just another average online retailer. We sell not only top quality products, but give our customers a positive online shopping experience. Forget about struggling to do everything at once: taking care of the family, running your business, walking your dog, cleaning the house, doing the shopping, etc. Purchase the goods you need every day or just like in a few clicks or taps, depending on the device you use to access the Internet. We work to make your life more enjoyable.</p>

      <h2>Store events</h2>
      <div className="about-events">
        {events.map(({ Icon, title, text }) => (
          <div key={title}>
            <div className="about-icon"><Icon /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <h2>Our team</h2>
      <div className="about-team">
        {team.map((m, i) => (
          <div key={m.name}>
           <img src={`/image/about/ab-${i + 1}.png`} alt={m.name} />
            <h3>{m.name}</h3>
            <p>{m.role}</p>
          </div>
        ))}
      </div>

      <h2>Testimonials</h2>
      {testimonials.map((t) => (
        <blockquote key={t.name}>
          <p>{t.text}</p>
          <cite>— {t.name}</cite>
        </blockquote>
      ))}
    </div>
  );
}