import { cardsData } from "../util/dummy";


  const Cards = () => {
  return (
    <div className="img-box">
      {cardsData.map((item, index) => (
        <div className="my-cards" key={index}>
          <div className="img-box">
            <a href="#"><img src={item.image} alt="T-shirt" height="412px" width="264px" /></a>
          </div>
          <div className="parent">
            <div className="text-box">
              <p>{item.title}</p>
              <div className="price-box">
                <h1>₹{item.price}</h1>
                <p style={{ textDecoration: "line-through" }}>
                  ₹{item.originalPrice}
                </p>
              </div>
            </div>
            <div className="size-box">
              <div className="inner-size-box">S</div>
              <div className="inner-size-box">M</div>
              <div className="inner-size-box">L</div>
              <div className="inner-size-box">XL</div>
              <div className="inner-size-box">XXL</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
