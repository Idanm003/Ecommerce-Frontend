import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import classes from "../shared/Form.module.css";
import { createUser } from "../services/api";

const emptyUser = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  username: "",
  password: "",
};

function Register() {
  const [userBody, setUserBody] = useState(emptyUser);
  const [confirmPwd, setConfirmPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const changeHandler = (e) => {
    setUserBody({ ...userBody, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userBody.password !== confirmPwd) {
      setErrMsg("Passwords do not match");
      return;
    }

    try {
      await createUser(userBody);
      setIsSuccess(true);
    } catch (e) {
      if (!e.response) {
        setErrMsg("No Server Response");
      } else {
        setErrMsg(e.response.data || "Registration Failed");
      }
    }
  };

  if (isSuccess) {
    return (
      <section className={classes.section}>
        <h1>Account created!</h1>
        <p>
          <Link to="/login">Login</Link> to start shopping.
        </p>
      </section>
    );
  }

  return (
    <section className={`${classes.section} ${classes.wide}`}>
      <h1>Sign Up</h1>

      {errMsg && <p className={classes.errmsg}>{errMsg}</p>}

      <form className={classes.form} onSubmit={handleSubmit}>
        <div className={classes.row}>
          <TextField
            label="First name"
            name="firstName"
            value={userBody.firstName}
            onChange={changeHandler}
            required
          />
          <TextField
            label="Last name"
            name="lastName"
            value={userBody.lastName}
            onChange={changeHandler}
            required
          />
        </div>
        <div className={classes.row}>
          <TextField
            label="Email"
            name="email"
            type="email"
            value={userBody.email}
            onChange={changeHandler}
            required
          />
          <TextField
            label="Phone"
            name="phone"
            type="tel"
            value={userBody.phone}
            onChange={changeHandler}
            required
          />
        </div>
        <div className={classes.row}>
          <TextField
            label="Country"
            name="country"
            value={userBody.country}
            onChange={changeHandler}
            required
          />
          <TextField
            label="City"
            name="city"
            value={userBody.city}
            onChange={changeHandler}
            required
          />
        </div>
        <TextField
          label="Username"
          name="username"
          value={userBody.username}
          onChange={changeHandler}
          required
        />
        <div className={classes.row}>
          <TextField
            label="Password"
            name="password"
            type="password"
            value={userBody.password}
            onChange={changeHandler}
            required
          />
          <TextField
            label="Confirm password"
            type="password"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            required
          />
        </div>
        <Button type="submit" variant="contained" size="large">
          Create Account
        </Button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

export default Register;
