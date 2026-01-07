import { useState } from "react";
import { Link } from "react-router-dom";

function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("form submitted!")
        setEmail("");//to clear the form
        setPassword("");// to clear the form

    };
    return (
        <div className="login-container">
            <h1 className="login-title">loginPage</h1>

            <form className="login-form" onSubmit={handleSubmit} 
            //to prevent the enter when i press enter
            onKeyDown={(e)=>{
                if(e.key === "Ënter"){
                    e.preventDefault()
                }
            }}>
                <label>Email-id:</label>
                <input
                    type="text"
                    placeholder="enter your email-id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br />

                <label>Password:</label>
                <input type="password" value={password}  onChange={(e) => setPassword(e.target.value)} /> <br />
                
                <button className="loginbtn" type="submit">login</button>
                
                <p className="register-text"> don't have an account?
                <Link to="/RegisterPage">create a new account</Link>
                </p>
            </form>
        </div>
    )

}
export default LoginPage;
//State stores the input values so React can control, validate, display, and submit the form data.
/*email → stores the value
setEmail → updates the value
useState("") → creates the storage place inside React */


