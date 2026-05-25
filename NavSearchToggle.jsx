import React, { useState } from 'react';

export default function NavSearchToggle({ searchQuery, setSearchQuery, handleSearch, suggestions, view, setView }) {
  const [showSearch, setShowSearch] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearch();
      setShowSearch(false);
    }
  };

  const handleSuggestionClick = (product) => {
    setSearchQuery(product.name);
    handleSearch(product.name);
    setShowSearch(false);
  };

  return (
    <div className="nav-search-toggle">
      {!showSearch ? (
        <button 
          className="search-toggle-btn"
          onClick={() => setShowSearch(true)}
          title="Search products"
        >
          🔍 Search
        </button>
      ) : (
        <div className="search-bar">
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', width: '100%' }}>
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit" className="search-btn">🔍</button>
            <button 
              type="button" 
              className="search-close-btn"
              onClick={() => setShowSearch(false)}
            >
              ✕
            </button>
          </form>
          
          {suggestions.length > 0 && (
            <div className="search-dropdown">
              {suggestions.map((product, idx) => (
                <div 
                  key={idx} 
                  className="search-suggestion"
                  onClick={() => handleSuggestionClick(product)}
                >
                  <img src={product.img} alt={product.name} />
                  <div>
                    <div style={{ fontWeight: '500' }}>{product.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{product.brand} • {product.price}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}