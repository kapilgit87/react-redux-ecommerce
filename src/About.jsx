import Footer from "./Footer";
import Header from "./Header";
import './about.css';

function About() {
    return (
        <>
            <Header />

            <section className="about-hero">
                <div className="about-text">
                    <h1>About SmartBeauty</h1>
                    <p>
                        At SmartBeauty, we provide a wide range of smart gadgets and beauty products that enhance your lifestyle. 
                        Our mission is to bring the perfect blend of technology and beauty to our customers.
                    </p>
                    <p>
                        From smart watches to luxury skincare, we ensure high-quality products that cater to all your needs. 
                        Our team is dedicated to offering the best shopping experience.
                    </p>
                </div>
                <div className="about-img">
                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK5iXeXkPqIE4RWXg3cnjcfOxQ4f1q2PhnNg&s" 
                        alt="About SmartBeauty" 
                    />
                </div>
            </section>

          <Footer></Footer>
        </>
    );
}

export default About;
