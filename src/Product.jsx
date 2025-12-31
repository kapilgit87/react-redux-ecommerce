import './product.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchapi } from './redux/ProductSlice';
import { addItem, removeItem } from './redux/cartSlice';
import Header from './Header';
import Footer from './Footer';

function Product() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchapi());
  }, [dispatch]);

  // const cart = useSelector((state) => state.cart.item || []);
  const products = useSelector((state) => state.ProductSlice?.items || []);

      const cartItem=useSelector((state)=>state.cart.items);

  return (

    <div>

   
<Header></Header>

   <div className="products-container">
  {products.map(product => (
    <div className="product-card" key={product.id}>
      <div className="image-wrapper">
        <img
          src={product.thumbnail}
          alt={product.title}
        />
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="desc">{product.brand}</p>

        <div className="card-footer">
          <span className="price">${product.price}</span>

{
  cartItem.find(cartitem => cartitem.id === product.id)
    ? <button onClick={()=>dispatch(removeItem(product.id))}>Remove Item</button>
    : <button onClick={() => dispatch(addItem(product))} className="added">
        Add to Cart
      </button>
}
        


        </div>
      </div>
    </div>
  ))}
</div>

<Footer></Footer>

 </div>
  );
}

export default Product;
