import ProductCard from "./ProductCard";
import productData from "./ProductData";
function ProductPage({onAddToCart,cartCount}) {
    return (
        <div className="products-page">
            <h1>PRODUCTS</h1>
            <h2>Cart items: {cartCount}</h2>
            <div className="product-grid">
            {productData.map((items) => ( /*here items is props */
                <ProductCard
                id = { items.id }
                image = {items.image}
                name = { items.name }
                price = { items.price }
                description = { items.description }
                onAddToCart = {onAddToCart}
            />
            )
            )
            }
            </div>
        </div>
    )
}
export default ProductPage;

/*✅ You store in a variable ONLY when you need to use the data later.
❌ You don’t store when you use it immediately inside map().  */