import { useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate, Navigate } from 'react-router-dom';
import { Hexagon } from 'lucide-react';
import styles from './Login.module.css';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errmesg, setErrmesg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitsuccess = (jwtToken) => {
    Cookies.set("jwttoken", jwtToken, { expires: 7 });
    Cookies.set("credentials", JSON.stringify({ username, password }), { expires: 7 });
    navigate("/");
  };

  const errormess = (error) => {
    setErrmesg(error);
  };

  const submitted = async (event) => {
    event.preventDefault();
    setLoading(true);
    const obj = { username, password };
    const options = {
      method: "POST",
      body: JSON.stringify(obj)
    };
    
    try {
      const data = await fetch("https://apis.ccbp.in/login", options);
      const response = await data.json();

      if (data.ok) {
        submitsuccess(response.jwt_token);
      } else {
        errormess(response.error_msg || "Invalid credentials");
      }
    } catch {
      errormess("An error occurred connecting to the server");
    } finally {
      setLoading(false);
    }
  };

  const token = Cookies.get("jwttoken");
  if (token !== undefined) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <div className={styles.logoContainer}>
          <Hexagon size={40} className={styles.logoIcon} color="var(--accent-primary)" />
          <h2 className={styles.logoText}>HarvestFlow</h2>
        </div>
        
        <form onSubmit={submitted} className={styles.form}>
          <h1 className={styles.heading}>Welcome Back</h1>
          <p className={styles.subtext}>Sign in to manage your portfolio</p>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>USERNAME</label>
            <input 
              type="text" 
              placeholder="Enter your username" 
              onChange={(e) => setUsername(e.target.value)} 
              value={username}
              className={styles.input}
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>PASSWORD</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              onChange={(e) => setPassword(e.target.value)} 
              value={password}
              className={styles.input}
              required
            />
          </div>
          
          {errmesg && <p className={styles.error}>{errmesg}</p>}
          
          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
