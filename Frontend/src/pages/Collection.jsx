

import "../ui/Collection.css";

const BASE = "/image/collection";

const collections = [
  { title: "Clothing and Accessories", count: 10, image: "jack_wolfskin_mens_gecko_fleece_pullover_1_377x356_crop_top.png" },
  { title: "Computers and Printers", count: 10, image: "alexander_mcqueen_344023buk0o_2305_1_377x356_crop_top.png" },
  { title: "Food and Gift Baskets", count: 9, image: "spring_chocolate_sweets_and_treats_gift_basket_1_377x356_crop_top.png" },
  { title: "Furniture", count: 10, image: "alexander_mcqueen_344023buk0o_2305_1_377x356_crop_top.png" },
  { title: "Gift Cards and Tickets", count: 10, image: "golden_state_fruit_california_fruit_gift_box_1_377x356_crop_top.png" },
  { title: "Goods for Children", count: 10, image: "air_jordan_baby_infant_3pcs_sets_bodysuit_layette_oneies_1_377x356_crop_top.png" },
  { title: "Health and Beauty", count: 9, image: "burts_bees_baby_bee_getting_started_gift_set_1_377x356_crop_top.png" },
  { title: "Home and Decor", count: 10, image: "spring_chocolate_sweets_and_treats_gift_basket_1_377x356_crop_top.png" },
  { title: "Jewelry", count: 10, image: "1_pair_mens_silver_oval_wedding_cufflinks_groom_best_man_usher_page_boy_cuff_link_gift_1_377x356_crop_top.avif" },
  { title: "Office Products", count: 9, image: "jameson_12_year_old_special_reserve_700ml_1_377x356_crop_top.png" },
  { title: "Pet Supplies", count: 9, image: "burts_bees_baby_bee_getting_started_gift_set_1_377x356_crop_top.png" },
  { title: "Sale", count: 10, image: "jack_wolfskin_mens_gecko_fleece_pullover_1_377x356_crop_top.png" },
  { title: "Toys and Games", count: 10, image: "air_jordan_baby_infant_3pcs_sets_bodysuit_layette_oneies_1_377x356_crop_top.png" },
];

export default function Collection() {
  return (
    <section className="collection">
      <h2 className="collection-heading">Collections</h2>
      <div className="collection-grid">
        {collections.map((item) => (
          <a href="#" className="collection-card" key={item.title}>
            <div className="collection-image">
              <img src={`${BASE}/${item.image}`} alt={item.title} loading="lazy" />
            </div>
            <h3>{item.title}</h3>
            <p>{item.count} products</p>
          </a>
        ))}
      </div>
    </section>
  );
}