import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import classes from "./Home.module.css";
import ItemList from "../Items/ItemList";
import SearchBar from "../SearchBar/SearchBar";
import { getAllItems, searchItems } from "../services/api";

function Home() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searchErrMsg, setSearchErrMsg] = useState("");

  useEffect(() => {
    getAllItems()
      .then((res) => {
        setItems(res.data);
      })
      .catch(() => {
        setErrMsg("Could not load items. Make sure server is running.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const searchHandler = (text) => {
    const term = text.trim();

    if (!term) {
      clearSearchHandler();
      return;
    }

    setSearchErrMsg("");
    searchItems(term)
      .then((res) => {
        setSearchTerm(term);
        setSearchResults(res.data);
      })
      .catch(() => {
        setSearchErrMsg("Search failed. Make sure server is running.");
      });
  };

  const clearSearchHandler = () => {
    setSearchTerm("");
    setSearchResults(null);
    setSearchErrMsg("");
  };

  return (
    <>
      <section className={classes.heading}>
        <div>
          <h1>IM-Tech</h1>
          <p>Headphones, laptops, smart gear and more.</p>
        </div>
        <img src="/items/hero.svg" alt="IM-Tech gadgets" />
      </section>

      <SearchBar onSearchHandler={searchHandler} />

      {errMsg && <p className={classes.errmsg}>{errMsg}</p>}
      {searchErrMsg && <p className={classes.errmsg}>{searchErrMsg}</p>}

      {searchResults ? (
        <>
          <div className={classes.resultsTitle}>
            <h2>Results for "{searchTerm}"</h2>
            <Button onClick={clearSearchHandler}>Show all items</Button>
          </div>

          {searchResults.length === 0 ? (
            <p className={classes.noResults}>
              No items found for "{searchTerm}".
            </p>
          ) : (
            <ItemList items={searchResults} />
          )}
        </>
      ) : (
        <>
          <h2>All Items</h2>
          {isLoading && <p>Loading...</p>}
          {!isLoading && !errMsg && <ItemList items={items} />}
        </>
      )}
    </>
  );
}

export default Home;
