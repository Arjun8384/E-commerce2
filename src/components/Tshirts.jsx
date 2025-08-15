import { tshirtsData } from "../util/dummy";


const Tshirts = () => {
  return (
    <div className="outer">
      {tshirtsData.map((item, index) => (
        <div className="img-box2" key={index}>
          <img src={item.image} alt="T-shirt"/>
          <div className="bottom-strip">{item.content}</div>
        </div>
      ))}
    </div>
  );
};

export default Tshirts;
