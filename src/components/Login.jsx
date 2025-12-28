import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", username);
      navigate("/todo");
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div>
      <h2 className="login">ĐĂNG NHẬP</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} class="login">
        Đăng nhập
      </button>
      <p onClick={() => navigate("/register")}>Chưa có tài khoản?</p>
    </div>
  );
}

export default Login;
