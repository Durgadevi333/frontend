import { useParams } from "react-router-dom";
import products from "./ProductData";


function ProductDetails({onAddToCart}) {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id))

  return (
    <div className="product-card">
      <h3 className="product-name">{product.name}</h3>
     
      <img
        src={product.image}
        alt={product.name}
        width="200"
      />
      <p className="product-price">Price: Rs{product.price}</p>
      <p className="product-description">{product.description}</p>
 <button className="add-to-cart-btn" onClick={onAddToCart} >Add to cart</button>
            
    </div>
  )
}
export default ProductDetails