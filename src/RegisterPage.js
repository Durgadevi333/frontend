import { useState } from "react"

function RegisterPage() {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpassword, setConfirmPassword] = useState("")

    const handleRegister = (e) => {
        e.preventDefault()
        alert("Account Created Successfully!")
        //to clear the form
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    }
    return (
        <div className="register-container">
            <h1 className="register-title">Register Page</h1>
            <form className="register-form" onSubmit={handleRegister}>
                <label>FirstName:</label>
                <input
                    placeholder="Enter your firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                /><br />

                <label>LastName:</label>
                <input
                    placeholder="enter your lastname"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                /><br />

                <label>Mail-id:</label>
                <input placeholder="enter your mail-id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /><br />

                <label>Password:</label>
                <input type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                /><br />

                <label>Confirm Password:</label>
                <input type="password"
                    value={confirmpassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                /><br />
                <button className="registerbtn">Create Account</button>
            </form>
        </div>
    )
}
export default RegisterPage