import React, { useEffect, useState } from 'react';
import '../syle/restaurtant.css';
import Shimmer from './Shimmer';
import Body from './Body';

const ITEMS_PER_PAGE = 8;

const RestaurantCard = ({ checkItem, setCheckItem, setGetItems }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showBodycomponent, setShowBodycomponent] = useState(false);
  const  [selectcategories ,  setselectedCategories]=useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(`https://dummyjson.com/products${category}`);
        const data = await response.json();
        setItems(data.products || []);
        setGetItems(data.products || []); // send to Header
      } catch (error) {
        console.error('Failed to fetch:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);


  
  

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (pageNum) => {
    if (pageNum < 1 || pageNum > totalPages) return;
    setCurrentPage(pageNum);
  };

  const handleBoxChange = (e, item) => {
    if (e.target.checked) {
      if (!checkItem.find(i => i.id === item.id)) {
        setCheckItem([...checkItem, item]);
      }
    } else {
      setCheckItem(checkItem.filter(i => i.id !== item.id));
    }
  };

  if (loading) return <Shimmer />;

  return (
    <div className="restaurant-card-container">
      <h1>🛒 Product List</h1>

      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="search-input"
      />

      <div className="card-grid">
        {currentItems.length > 0 ? (
          currentItems.map(item => (
            <div key={item.id} className="item-card">
              <h3>{item.title}</h3>
              <img src={item.thumbnail} alt={item.title} className="item-image" />
              <p><strong>₹ {item.price}</strong></p>
              <p>Rating: {item.rating}</p>
              <p>{item.description}</p>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={checkItem.some(i => i.id === item.id)}
                  onChange={e => handleBoxChange(e, item)}
                /> Add To Cart
              </label>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
          {[...Array(totalPages)].map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => goToPage(pageNum)}
                className={pageNum === currentPage ? 'active-page' : ''}
              >
                {pageNum}
              </button>
            );
          })}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
        </div>
      )}

      {showBodycomponent && <Body senData={checkItem} />}
    </div>
  );
};

export default RestaurantCard;
