import diamondImg from "../assets/diamond.png";
import discountImg from "../assets/discount.png";


const Offers = () => {
    return (
        <>
            <div className="offers-parent-box">
                <div className="offer-box1">
                    <img src={diamondImg} alt="Image" style={{marginTop:"45px"}}/>
                    <h1>Hurry Up!</h1>
                    <h2 className="off-text">85% OFF</h2>
                    <h1>Sale</h1>
                    <button style={{border:"1px solid white", background:"#CCCEA7", color:"white", height:"48px", width:"170px", cursor:"pointer"}}>SHOP NOW</button>
                </div>
                <div className="offer-box2">
                    <img src={discountImg} alt="Image" height="172px" width="172px" style={{marginTop:"45px"}}/>
                    <h1>Hurry Up!</h1>
                    <h2 className="off-text">75% OFF</h2>
                    <h1>Sale</h1>
                    <button style={{border:"1px solid white", background:"#D6BEBE", color:"white", height:"48px", width:"170px", cursor:"pointer"}}>SHOP NOW</button>
                </div>
            </div>
        </>
    );
};

export default Offers;