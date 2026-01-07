import { Link } from "react-router-dom";
function ProductCard({id,image,name,price,description,onAddToCart}){
    return(
        <div className="product-card">
            <Link to={`/product/${id}`}> {/*Template literal */}
            <img 
              src={image}
              alt={name}
              width="200"
            />
            <h3 className="product-name">{name}</h3>
            </Link>
            <p className="product-price">Price: Rs{price}</p>
            <p className="product-description">{description}</p>
            <button className="add-to-cart-btn" onClick={onAddToCart}>Add to cart</button>
            
        </div>
    );
}
export default ProductCard;



/*Parent:

“I have the cart function. I will give it to you.”

<ProductCard onAddToCart={handleAddToCart} />

Child:

“I don’t know what your cart does,
but I will call your function when the button is clicked.”

<button onClick={onAddToCart}>Add</button>
*/