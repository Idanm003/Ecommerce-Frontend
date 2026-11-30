import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import classes from "../shared/Form.module.css";
import { authenticate } from "../services/api";
import AuthContext from "../context/AuthProvider";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [pwd, setPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userBody = {
      username: username,
      password: pwd,
    };

    try {
      const res = await authenticate(userBody);
      login(res.data.jwt);
      navigate("/");
    } catch (e) {
      if (!e.response) {
        setErrMsg("No Server Response");
      } else if (e.response.status === 403) {
        setErrMsg(e.response.data || "Login Failed");
      } else {
        setErrMsg("Login Failed");
      }
    }
  };

  return (
    <section className={classes.section}>
      <h1>Login</h1>
      {errMsg && <p className={classes.errMsg}>{errMsg}</p>}

      <form className={classes.form} onSubmit={handleSubmit}>
        <TextField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoFocus
          required
        />
        <TextField
          label="Password"
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          required
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={!username || !pwd}
        >
          Login
        </Button>
      </form>

      <p>
        Need an account? <Link to="/register">Sign Up</Link>
      </p>
    </section>
  );
}

export default Login;
