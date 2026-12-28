import { useState } from "react";

function Signup({onSignup, goToLogin}){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        if(password.length<6){
            setError("Password must be at least 6 characters");
            return;
        }
        if(password !== confirmPassword){
            setError("Passwords do not match");
            return;
        }

        const result = onSignup(name, email, password);
        if(!result){
            setError("Email already registered");
        }
        else{
            setError("");
        }
    }

    return(
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1>Create Account</h1>
                <input type="text" placeholder="Full Name" value={name} onChange={(e) =>setName(e.target.value)} required />
                <input type="email" placeholder="Email" value={email} onChange={(e) =>setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
                <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} required />
                {error &&(
                    <p className="error">{error}</p>)
                }
                <button type="submit">Create Account</button>
                <p>Already registered?
                    <button type="button" className="link-btn" onClick={goToLogin}>Login</button>
                </p>
            </form>
        </div>
    );
}
export default Signup;