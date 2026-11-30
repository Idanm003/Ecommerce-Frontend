import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Autocomplete, Button, TextField } from "@mui/material";
import classes from "./SearchBar.module.css";
import { searchItems } from "../services/api";

function SearchBar({ onSearchHandler }) {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const searchText = input.inputValue.trim();
  const showSuggestions = searchText.lenght >= 2;

  useEffect(() => {
    if (searchText.lenght < 2) return;

    let ignore = false;

    const timer = setTimeout(() => {
      searchItems(searchText)
        .then((res) => {
          if (!ignore) setSuggestions(res.data.slice(0, 6));
        })
        .catch(() => {
          if (!ignore) setSuggestions([]);
        });
    }, 300);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [searchText]);

  const changeHandler = (e, value) => {
    if (typeof value === "string") {
      onSearchHandler(value);
    } else if (value) {
      navigate("/items/" + value.itemId);
    }
  };

  return (
    <div className={classes.search}>
      <Autocomplete
        freeSolo
        className={classes.input}
        options={showSuggestions ? suggestions : []}
        getOptionLabel={(option) =>
          typeof option === "string" ? option : option.title
        }
        filterOptions={(options) => options}
        inputValue={inputValue}
        onInputChange={(e, value) => setInputValue(value)}
        onChange={changeHandler}
        renderInput={(params) => (
          <TextField {...params} placeholder="Search items, e.g. sun" />
        )}
      />
      <Button
        variant="contained"
        size="large"
        onClick={() => onSearchHandler(inputValue)}
      >
        Search
      </Button>
    </div>
  );
}

export default SearchBar;
