import { Link } from 'react-router';
import './header.css';
import {useSelector} from 'react-redux';

function Header(){

    const selector=useSelector((state)=>state.cart.items);

    console.log(selector.length);
    return(
        <>
        <header className="header">
    <div className="logo">E SmartCart</div>

    <nav className="nav">
     <Link to="/">Home</Link>
     <Link to="/about">About</Link>
     <Link to="/products">Product</Link>
     <Link to="/contact">Contact Us</Link>
     
    </nav>
<Link to="/cart">
<button className="cart-btn">
      🛒 Cart <span className="cart-count">{selector.length?selector.length:0}</span>
    </button>
</Link>
    
  </header>
        </>
    );
}

export default Header;