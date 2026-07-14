import React, { useContext } from "react";

import "./SearchResult.css";
import { ProductContext } from "../../ProductContext.JSX";
import { useNavigate } from "react-router-dom";

function SearchResult() {

    const navigate = useNavigate()
  const { filterPro, search , setSearch} = useContext(ProductContext);

  const handleClick = (id) => {
    navigate(`/sheocategory/${id}`);   
    setSearch("");                
  };

  return (
    <div className="searchProduct">

      {search && filterPro.length > 0 ? (

        filterPro.slice(0,5).map((item) => (
          <div className="prod" key={item.id} onClick={()=>handleClick(item.category)}>
        <img src={item.image} alt={item.title} />
            <h4>{item.title}</h4>
            <hr />
          </div>
        ))

      ) : (

        search && <p className="noResult">No products found</p>

      )}

    </div>
  );
}

export default SearchResult;