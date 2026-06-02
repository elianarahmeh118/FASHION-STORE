import "./Account.css";
import { useState } from "react";

function Account() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="account-container">
      
      <div className="account-sidebar"> 

      
        <h1>Clothes Store</h1>
        <p>Discover the latest trends in fashion.</p>
      </div> 

        
      


      <div className="account-card">
        
        <h2>{isLogin ? "Login" : "Register"}</h2>

        <form className="account-form">
          
          {isLogin === false ? (
  <input type="text" placeholder="Full Name" className="account-input" /> 
        ) : null}

          <input type="email" placeholder="Email Address" className="account-input" required />
          <input type="password" placeholder="Password" className="account-input" required />

         {isLogin === false ? (
  <input type="password" placeholder="Confirm Password" className="account-input" required />
         ) : null}

          <button type="submit" className="account-button">
            {isLogin ? "Login" : "Register"}
          </button>

        </form>



        <p className="account-switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span className="account-switch-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register here" : "Login here"}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Account;