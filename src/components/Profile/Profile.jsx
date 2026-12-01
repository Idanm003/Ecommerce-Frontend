import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import formClasses from "../shared/Form.module.css";
import classes from "./Profile.module.css";
import AuthContext from "../context/AuthProvider";
import {
  deleteUser,
  getProfile,
  updateProfile,
  updateUser,
} from "../services/api";

function Profile() {
  const { auth, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [username, setUsername] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");

  const [message, setMessage] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    if (!auth) return;

    getProfile(auth)
      .then((res) => {
        setProfile(res.data.profile);
        setUsername(res.data.username);
      })
      .catch(() => setErrMsg("Could not load your profile"));
  }, [auth]);

  const showResult = (successText, errorText) => {
    setMessage(successText);
    setErrMsg(errorText);
    window.scrollTo(0, 0);
  };

  const profileChangeHandler = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveProfileHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile(auth, profile);
      setProfile(res.data.profile);
      showResult("Your details were saved", "");
    } catch (e) {
      showResult("", e.response?.data || "Could not save your details");
    }
  };

  const saveLoginHandler = async (e) => {
    e.preventDefault();

    if (pwd !== confirmPwd) {
      showResult("", "Passwords do not match");
      return;
    }

    try {
      const res = await updateUser(auth, { username: username, password: pwd });
      login(res.data.jwt);
      setPwd("");
      setConfirmPwd("");
      showResult("Your username and password were updated", "");
    } catch (e) {
      showResult("", e.response?.data || "Could not update your login details");
    }
  };

  const deleteAccountHandler = async () => {
    const isSure = window.confirm(
      "Delete your account? Your favorites and orders will be deleted too. This cannot be undone.",
    );
    if (!isSure) return;

    try {
      await deleteUser(auth);
      logout();
      navigate("/");
    } catch (e) {
      showResult("", e.response?.data || "Could not delete your account");
    }
  };

  if (!auth) {
    return (
      <p className={classes.message}>
        Please <Link to="/login">login</Link> to see your profile.
      </p>
    );
  }

  if (!profile) {
    return errMsg ? (
      <p className={formClasses.errmsg}>{errMsg}</p>
    ) : (
      <p>Loading...</p>
    );
  }

  return (
    <div className={classes.profile}>
      <h1>My Profile</h1>

      {message && <p className={classes.success}>{message}</p>}
      {errMsg && <p className={formClasses.errmsg}>{errMsg}</p>}

      <section className={`${formClasses.section} ${formClasses.wide}`}>
        <h2>Personal details</h2>
        <form className={formClasses.form} onSubmit={saveProfileHandler}>
          <div className={formClasses.row}>
            <TextField
              label="First name"
              name="firstName"
              value={profile.firstName}
              onChange={profileChangeHandler}
              required
            />
            <TextField
              label="Last name"
              name="lastName"
              value={profile.lastName}
              onChange={profileChangeHandler}
              required
            />
          </div>
          <div className={formClasses.row}>
            <TextField
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              onChange={profileChangeHandler}
              required
            />
            <TextField
              label="Phone"
              name="phone"
              type="tel"
              value={profile.phone}
              onChange={profileChangeHandler}
              required
            />
          </div>
          <div className={formClasses.row}>
            <TextField
              label="Country"
              name="country"
              value={profile.country}
              onChange={profileChangeHandler}
              required
            />
            <TextField
              label="City"
              name="city"
              value={profile.city}
              onChange={profileChangeHandler}
              required
            />
          </div>
          <Button type="submit" variant="contained">
            Save details
          </Button>
        </form>
      </section>

      <section className={`${formClasses.section} ${formClasses.wide}`}>
        <h2>Login details</h2>
        <form className={formClasses.form} onSubmit={saveLoginHandler}>
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <div className={formClasses.row}>
            <TextField
              label="New password"
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              required
            />
            <TextField
              label="Confirm new password"
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              required
            />
          </div>
          <Button type="submit" variant="contained">
            Update login details
          </Button>
        </form>
      </section>

      <section
        className={`${formClasses.section} ${formClasses.wide} ${classes.danger}`}
      >
        <h2>Delete account</h2>
        <p>This deletes your account, your favorites and all of your orders.</p>
        <Button variant="outlined" color="error" onClick={deleteAccountHandler}>
          Delete my account
        </Button>
      </section>
    </div>
  );
}

export default Profile;
