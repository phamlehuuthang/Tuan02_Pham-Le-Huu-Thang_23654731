import { useState } from "react";
import "./LoginForm.css";

export default function LoginForm(){

    // dùng để 
    const [show, setShow] = useState(true);
    if(!show) return null;

    return (
        <div className="login-container">
            <div className="login-box">
                <button className="close-btn" 
                onClick={() => setShow(false)}>x</button>
                <h2>Login Form</h2>
                <input type="text" placeholder="Username"/>
                <input type="password" placeholder="Password"/>
                <button className="login-btn">Login</button>
            </div>
        </div>
    );

}
