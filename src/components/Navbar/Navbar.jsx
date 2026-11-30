import { useContext } from "react";
import { Link, useMatch, useNavigate, useResolvedPath } from "react-router-dom";
import { Button, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import classes from "./Navbar.module.css";
import AuthContext from "../context/AuthProvider";
import ThemeModeContext from "../context/ThemeModeProvider";

function Navbar() {
  const { auth, logout } = useContext(AuthContext);
  const { mode, toggleMode } = useContext(ThemeModeContext);
  const navigate = useNavigate();

  const logoutHandler = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className={classes.nav}>
      <Link to="/" className={classes.logo}>
        <img src="/items/logo.svg" alt="" />
        IM-Tech
      </Link>

      <ul>
        <CustomLink to="/orders">Orders</CustomLink>
        <CustomLink to="/favorites">Favorites</CustomLink>

        {auth ? (
          <>
            <CustomLink to="/profile">Profile</CustomLink>
            <li>
              <Button
                variant="outlined"
                color="inherit"
                onClick={logoutHandler}
              >
                Logout
              </Button>
            </li>
          </>
        ) : (
          <>
            <CustomLink to="/login">Login</CustomLink>
            <CustomLink to="/register">Sign Up</CustomLink>
          </>
        )}

        <li>
          <IconButton
            color="inherit"
            onClick={toggleMode}
            aria-label={
              mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </li>
      </ul>
    </nav>
  );
}

function CustomLink({ to, children, ...props }) {
  const resolvedPath = useResolvedPath(to);
  const isActive = useMatch({
    path: resolvedPath.pathname,
  });

  return (
    <li className={isActive ? classes.active : ""}>
      <Link to={to} {...props}>
        {children}
      </Link>
    </li>
  );
}

export default Navbar;
