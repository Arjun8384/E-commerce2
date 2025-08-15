import tshirtImg1 from "../assets/Stripped.png";
import tshirtImg2 from "../assets/RoundNeck.png";
import tshirtImg3 from "../assets/Streetwear.png";

import rectImage1 from "../assets/Rectangle 3.png";
import rectImage2 from "../assets/Rectangle 4.png";
import rectImage3 from "../assets/Rectangle 5.png";
import rectImage4 from "../assets/Rectangle 6.png";

import returnIcon from '../assets/1.png';
import qualityIcon from '../assets/2.png';
import paymentIcon from '../assets/3.png';
import supportIcon from '../assets/4.png';



const tshirtsData = [
  { image: tshirtImg1,
    content : "Striped T-Shirts"
   },
  { image: tshirtImg2 ,
    content : "Round Neck T-Shirts"
  },
  { image: tshirtImg3,
    content : "Streetwear Collections"
   },
];


const cardsData = [
  {
  image : rectImage1,
  title : "Men Henley Neck Full Sleeve Red Wine",
  price : 30,
  originalPrice : 1299,
  },
  {
  image : rectImage2,
  title : "Men Henley Neck Full Sleeve Red Wine",
  price : 349,
  originalPrice : 1299,
  },
  {
  image : rectImage3,
  title : "Men Henley Neck Full Sleeve Red Wine",
  price : 399,
  originalPrice : 1299,
  },
  {
  image : rectImage4,
  title : "Men Henley Neck Full Sleeve Red Wine",
  price : 499,
  originalPrice : 1299,
  },
  ];

  // Rishabh Rawat
  const items = [
      { icon: returnIcon, text: '7 Days Return' },
      { icon: qualityIcon, text: 'Quality Products' },
      { icon: paymentIcon, text: 'Safe Payment' },
      { icon: supportIcon, text: '24x7 Helpline' },
    ];


  export {tshirtsData, cardsData, items};