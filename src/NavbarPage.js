import { Link } from "react-router-dom";

function NavbarPage() {
    return (
        <nav className="navbar">
            <h2 className="navbar-logo">MyShop</h2>
            <div className="navbar-links">
                <Link to="/">Home</Link> | {" "}
                <Link to="/products">ProductPage</Link> | {" "}
                <Link to="/login">LoginPage</Link> | {" "}
                <Link to="/cart">CartPage</Link>
                {/*  <Link to="/hello/:id"></Link> */}
            </div>

        </nav>
    )
}
export default NavbarPage;


