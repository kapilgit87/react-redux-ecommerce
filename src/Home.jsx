import { useNavigate } from 'react-router-dom';
import Header from "./Header";
import './home.css'
import Footer from './Footer';

function Home() {

    const navigate = useNavigate();
    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-text">
                    <h1>Discover Smart & Beauty Products</h1>
                    <p>Enhance your lifestyle with our smart gadgets and beauty essentials.</p>
                   <button className='btn' onClick={() => navigate('/products')}>
      Shop
    </button>
                </div>
                <div className="hero-img">
                    <img 
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIQtcTUslY_NdSSvhjXGiCeQvAVmmjRv8z2w&s" 
                      alt="Beauty Products" 
                    />
                </div>
            </section>

            {/* Footer */}
          <Footer></Footer>
        </>
    );
}

export default Home;
