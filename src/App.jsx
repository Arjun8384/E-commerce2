import "./App.css";
import Cards from "./components/Cards";
import Button from "./components/Button";
import Trending from "./components/Trending";
import Featured from "./components/Featured";
import Banner from "./components/Banner";
import Tshirts from "./components/Tshirts";
import Banner2 from "./components/Banner2";
import Offers from "./components/Offers";
import EndFoot from "./components/EndFoot";
import Footer from "./components/Footer";
import Subscribe from './components/subs';
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Grid from "./components/Grid";
import Banner1 from "./components/Banner1";


function App() {
  return (
    <>
    <TopBar/>
    <Navbar/>
    <Banner/>
    <Section/>
    <Grid/>
    <div>
      <Trending />
      <Cards />
      <Button />
    </div>
    <div style={{ marginTop: "50px" }}>
      <Featured/>
      <Cards />
      <Button />
    </div>
    <Banner1/>
    <Tshirts/>
    <Banner2/>
    <Offers/>
    <Footer />
    <Subscribe/>
    <hr className="footer-divider" />
    <EndFoot/>
    </>
  );
}

export default App;
