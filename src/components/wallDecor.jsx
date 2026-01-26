export default function wallDecor() {
  const products = [
    {
      id: 1,
      title: "Minimalist Metal Wall Sculpture",
      price: "₹1,299",
      image: "../src/assets/wallDecor/w1.png",
    },
    {
      id: 2,
      title: "Macrame Wall Hanging",
      price: "₹999",
      image: "../src/assets/wallDecor/w2.png",
    },
    {
      id: 3,
      title: "Botanical Framed Prints",
      price: "₹1,599",
      image: "../src/assets/wallDecor/w3.png",
    },
    {
      id: 4,
      title: "Botanical Framed Prints",
      price: "₹1,599",
      image: "../src/assets/wallDecor/w3.png",
    },
  ];

  return (
    // <div className="container-fluid mt-4">
    //   <h2 className="mb-4 text-center">Walldecor</h2>
    //   <div className="row row-cols-1 row-cols-4 row-cols-sm-2 container mx-auto">
    //     {products.map((item) => (
    //       <div className="col-mb-4 mb-4" key={item.id}>
    //         <div className="card h-100">
    //           <img src={item.image} className="card-img-top" alt={item.title} />

    //           <div className="card-body">
    //             <h5 className="card-title">{item.title}</h5>
    //             <p className="card-text">{item.price}</p>

    //             <button className="btn btn-primary w-100">View Details</button>
    //           </div>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </div>
    ///compare this two codes and tell me what is wrong?
    <div className="container-fluid mt-4">
      <h2 className="mb-4 text-center">Wall Decor</h2>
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
