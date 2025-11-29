import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useState } from "react";

export default function Login() {
  const [token, setToken] = useState(null);

  const handleLogin = () => {
    if (!token) {
      alert("Please verify CAPTCHA");
      return;
    }
    alert("Login Successful – Human verified");
  };

  return (
    <div>
      <h2>Login</h2>

      <input type="text" placeholder="Username" /><br/>
      <input type="password" placeholder="Password" /><br/>

      <HCaptcha
        sitekey="YOUR_HCAPTCHA_SITE_KEY"
        onVerify={setToken}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
