import { useState } from "react";

function Login({onLogin, goToSignup}){
    //Form States
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    //Handle login
    function handleSubmit(e){
        e.preventDefault();
        const resutlt = onLogin(email, password);
        if(!resutlt){
            setError("Invalid email or password");
        }
        else{
            setError("");
        }
    }

    return(
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1>Sign In</h1>
                <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />

                {error && (<p className="error">{error}</p>)}
                <button type="submit">Login</button>

                <p>New to Netflix?
                    <button type="button" className="link-btn" onClick={goToSignup}>Sign Up</button>
                </p>

                <p className="demo-text">Demo Email:os@gmail.com <br />
                password: 12345
                </p>
            </form>
        </div>
    );
}
export default Login;