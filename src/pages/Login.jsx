import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");

  const sendLoginLink = async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: "http://localhost:5173"
      }
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email for login link!");
    }
  };

  return (
    <div className="login-container">
      <h2>Login / Signup</h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={sendLoginLink}>Send Login Link</button>
    </div>
  );
}
