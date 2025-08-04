import React, { useEffect, useState } from 'react';
import '../syle/restaurtant.css';
import Shimmer from './Shimmer';
import Body from './Body';

const ITEMS_PER_PAGE = 8;

const Home = ({ checkItem, setCheckItem, setGetItems }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch all products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(`https://dummyjson.com/products`);
        const data = await response.json();
        setItems(data.products || []);
        if (setGetItems) {
          setGetItems(data.products);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [setGetItems]);

  // Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch('https://dummyjson.com/products/categories');
        const data = await response.json();

        const formatted = data.map((cat) => {
          const slug = typeof cat === 'string' ? cat : cat?.slug || 'unknown';
          return {
            slug: slug,
            name: slug.charAt(0).toUpperCase() + slug.slice(1),
          };
        });

        setCategories(formatted);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    }

    fetchCategories();
  }, []);

  // Filter products
  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory ? item.category === selectedCategory.slug : true;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination logic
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

  const handleCategoryClick = (category) => {
    if (selectedCategory?.slug === category.slug) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
      setCurrentPage(1);
    }
  };

  if (loading) return <Shimmer />;

  return (
    <>
      {/* Categories */}
      <div className='categories-Data' style={{ marginBottom: '20px', overflowX: 'auto', whiteSpace: 'nowrap' }}>
        {categories.map((category, index) => (
          <span
            key={index}
            className='items'
            onClick={() => handleCategoryClick(category)}
            style={{
              display: 'inline-block',
              marginRight: '10px',
              padding: '8px 12px',
              borderRadius: '20px',
              border: '1px solid #ccc',
              backgroundColor: selectedCategory?.slug === category.slug ? '#fc8019' : '#f4f4f4',
              color: selectedCategory?.slug === category.slug ? '#fff' : '#000',
              cursor: 'pointer'
            }}
          >
            {category.name}
          </span>
        ))}
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory(null)}
            style={{
              marginLeft: '10px',
              background: 'none',
              border: '1px solid #999',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Search */}
      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="search-input"
        style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
      />

      {/* Cards */}
      <div className="card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '20px' }}>
        {currentItems.length > 0 ? (
          currentItems.map(item => (
            <div key={item.id} className="item-card" style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
              <h3>{item.title}</h3>
              <img src={item.thumbnail} alt={item.title} className="item-image" style={{ width: '100%', maxHeight: '150px', objectFit: 'cover' }} />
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination" style={{ marginTop: '20px', textAlign: 'center' }}>
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
          {[...Array(totalPages)].map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => goToPage(pageNum)}
                style={{
                  margin: '0 5px',
                  fontWeight: pageNum === currentPage ? 'bold' : 'normal',
                  backgroundColor: pageNum === currentPage ? '#fc8019' : '#eee',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {pageNum}
              </button>
            );
          })}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
        </div>
      )}
    </>
  );
};

export default Home;
