import "../home.css";
import "../DecoraHoome.css";
import { image } from "framer-motion/client";
import { useNavigate } from "react-router-dom";
function home() {
  const whyChooseData = [
    { id: 1, name: "Lighting", image: "../src/assets/lighting/lamp1-1.png" },
    { id: 2, name: "Wall Décor", image: "../src/assets/lighting/lamp1-1.png" },
    {
      id: 3,
      name: "Kitchen Décor",
      image: "../src/assets/lighting/lamp1-1.png",
    },
    {
      id: 4,
      name: "All Products",
      image: "../src/assets/lighting/lamp1-1.png",
    },
  ];
  // const products = [
  //   {
  //     id: 1,
  //     title: "Classic Pendant Light",
  //     price: "₹1,299",
  //     image: "../src/assets/lighting/lamp1-1.png",
  //   },
  //   {
  //     id: 2,
  //     title: "Modern Wall Light",
  //     price: "₹999",
  //     image: "../src/assets/lighting/lamp2-1.png",
  //   },
  //   {
  //     id: 3,
  //     title: "Vintage Hanging Lamp",
  //     price: "₹1,599",
  //     image: "../src/assets/lighting/lamp3-1.png",
  //   },
  //   {
  //     id: 4,
  //     title: "Vintage Hanging Lamp",
  //     price: "₹1,599",
  //     image: "../src/assets/lighting/lamp3-1.png",
  //   },
  // ];

  const products = [
    {
      title: "Modern Dome Pendant",
      image: "https://i.ibb.co/xKQzkT8v/w1.png",
      price: "$31.99",
    },
    {
      title: "Vintage Style Wall Art",
      image: "https://i.ibb.co/xKQzkT8v/w1.png",
      price: "$76.99",
    },
    {
      title: "Elegant Ceramic Vase",
      image: "https://i.ibb.co/NgVjHfsz/w2.png",
      price: "$32.99",
    },
    {
      title: "Oak Wood Table Lamp",
      image: "https://i.ibb.co/wZ1TV9Xd/w3.png",
      price: "$92.99",
    },
  ];
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/product"); // Navigates to the '/profile' route
  };
  return (
    <>
      <div className="">
        <section className=" container-fluid hero-section ">
          <div className="hero-content">
            <h1>Elevate Your Home with Timeless Décor</h1>

            <p>
              Handcrafted lighting, wall art, and kitchen décor designed for
              modern living.
            </p>

            <div className="hero-buttons">
              <button className="btn btn-primary">Shop Lighting</button>

              <button className="btn btn-outline">New Arrivals →</button>
            </div>
          </div>
        </section>
      </div>

      {/* its a decorahome cnhigftutffyyguuguig  */}
      <div className="decora">
        {/* WHY CHOOSE DECORA */}
        <section className="section">
          <h2>Featured Collection</h2>
          {/* <div className="row row-cols-1 row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto ">
            {whyChooseData.map((item) => (
              <div className="col-mb-4 mb-4 " key={item.id}>
                <div className=" card h-100" />
                <div className="card-body">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                  />

                 
                  <h5 className="card-title">{item.name}</h5>
                  <button className="btn btn-primary w-100">
                    View Details
                  </button>
                 
                </div>
              </div>
            ))}
          </div> */}
          <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto">
            {products.map((p) => (
              <div className="col-mb-4 mb-4 card " key={p.title}>
                <div className="h-100" />
                <img src={p.image} className="card-img-top" alt={p.title} />

                <h4 className="card-title">{p.title}</h4>
                <p className="card-text">{p.price}</p>
                <button className="btn btn-primary mb-4 w-100">
                  View Details →
                </button>
              </div>
            ))}
          </div>
          {/* <div className="container mx-auto">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
              {whyChooseData.map((item) => (
                <div className="col" key={item.id}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={item.image}
                      className="card-img-top"
                      alt={item.name}
                      style={{ objectFit: "cover", height: "180px" }}
                    />

                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-center mb-3">
                        {item.name}
                      </h5>

                      <button className="btn btn-primary mt-auto">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </section>

        {/* FEATURED COLLECTION */}
        <section className="section soft">
          <h2>Why Choose Decora?</h2>

          <div className="features">
            <span>✔ Premium Materials</span>
            <span>✔ Handcrafted Designs</span>
            <span>✔ Affordable</span>
            <span>✔ Pan‑India Delivery</span>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="container-fluid  footer">
          <div>
            <h3>DECORA</h3>
            <p>Timeless décor for a modern home.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </div>

          <div>
            <h4>Join our mailing list</h4>
            <input type="email" placeholder="Email address" />
            <button>Subscribe</button>
          </div>
        </footer>
      </div>
    </>
  );
}

export default home;
