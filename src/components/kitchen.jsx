function kitchen() {
  
  const products = [
    {
      id: 1,
      title: "Classic Pendant Light",
      price: "₹1,299",
      image: "../src/assets/kitchen/crockery-set.jpg",
    },
    {
      id: 2,
      title: "Modern Wall Light",
      price: "₹999",
      image: "../src/assets/kitchen/mugs.jpg",
    },
    {
      id: 3,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/kitchen/wooden-set.jpg",
    },
    {
      id: 4,
      title: "Vintage Hanging Lamp",
      price: "₹1,599",
      image: "../src/assets/kitchen/wooden-set.jpg",
    },
  ];

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4 text-center">Kitchen</h2>

      <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 container mx-auto">
        {products.map((item) => (
          <div className="col-mb-4 mb-4" key={item.id}>
            <div className="card h-100">
              <img src={item.image} className="card-img-top" alt={item.title} />

              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">{item.price}</p>

                <button className="btn btn-primary w-100">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default kitchen;
