import '../index.css';
import { items } from '../util/dummy';


const Footer = () => {
  return (
    <div className="info-footer">
     <div className="circle left-circle"></div>
      {items.map((item, index) => (
        <div className="info-item" key={index}>
          <img src={item.icon} alt={item.text} />
        </div>
      ))}  
       <div className="circle right-circle"></div>
    </div>
  )
};

export default Footer;
