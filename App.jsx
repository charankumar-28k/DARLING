import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { productDatabase } from './data';
import Chatbot from './Chatbot';
<<<<<<< HEAD
import NavSearchToggle from './NavSearchToggle';
=======
>>>>>>> 0fe78f97be45d48e24b354d1a6aa7f310da3191b
import './App.css';

// Custom hook removed in favor of framer-motion whileInView

const categories = [
  { name: 'Mobiles', icon: '/icon_mobile.png' },
  { name: 'AC', icon: '/icon_ac.png' },
  { name: 'TV & Audio', icon: '/icon_tv.svg' },
  { name: 'Refrigerators', icon: '/icon_fridge.svg' },
  { name: 'Home Appliances', icon: '/icon_appliance.svg' },
  { name: 'Furniture', icon: '/icon_furniture.svg' },
];

const promoCards = [
  { title: 'Moderno Collection', img: '/modern_sofa_1778266394557.png', query: 'Moderno' },
  { title: 'Dynasty Series', img: '/modern_sofa_1778266394557.png', query: 'Dynasty' },
  { title: 'Goodwood Classics', img: '/dining_table_1778266465726.png', query: 'Goodwood' },
  { title: 'Elite Recliners', img: '/premium_bed_1778266478318.png', query: 'Elite' },
];

const rooms = [
  { name: 'Bedroom', img: '/premium_bed_1778266478318.png' },
  { name: 'Living Room', img: '/modern_sofa_1778266394557.png' },
  { name: 'Dining Room', img: '/dining_table_1778266465726.png' },
  { name: 'Office Space', img: '/modern_sofa_1778266394557.png' },
  { name: 'Balcony', img: '/dining_table_1778266465726.png' },
  { name: 'Dressing Room', img: '/premium_bed_1778266478318.png' },
];

// Removed static products array, using productDatabase from data.js


function App() {
  const [showStore, setShowStore] = useState(false);
  const [view, setView] = useState('home'); // 'home', 'category', 'search', 'cart', 'login', 'checkout'
  const [selectedCategory, setSelectedCategory] = useState('Furniture');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('darlingOrders')) || []);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('darlingUser')) || null);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [checkoutStep, setCheckoutStep] = useState('address'); // 'address', 'payment', 'success'
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const [loginForm, setLoginForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  });

  useEffect(() => {
    window.history.replaceState({ view: 'home' }, '', '/');
    const handlePopState = (e) => {
      if (e.state && e.state.view) {
        setView(e.state.view);
      } else {
        setView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newView) => {
    setView(newView);
    window.history.pushState({ view: newView }, '', `/#${newView}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrder = () => {
    const newOrder = { 
      id: 'DAR-' + Math.floor(Math.random() * 90000 + 10000), 
      items: [...cart], 
      total: getCartTotal(),
      date: new Date().toLocaleString(),
      status: 'Out for Delivery'
    };
    const updatedOrders = [newOrder, ...orders];
    localStorage.setItem('darlingOrders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
    setCart([]);
    navigateTo('checkout');
  };

  const getProductDetails = (product) => {
    return {
      description: `Experience the latest technology with the ${product.name} from ${product.brand}. Designed for ultimate performance and reliability, this product is a top choice for consumers seeking quality and durability. Upgrade your lifestyle with Darling Retail's assured guarantee.`,
      features: [
        "1 Year Comprehensive Manufacturer Warranty",
        "Free Fast Delivery and Expert Installation",
        "Easy 7-day Replacement Guarantee",
        "Cash on Delivery & EMI Options Available"
      ],
      photos: [
        product.img,
        '/media__1778265408056.png',
        '/media__1778266641529.png'
      ]
    };
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setActiveImage(0);
    navigateTo('product');
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const num = parseInt(item.price.replace('₹', '').replace(/,/g, ''));
      return total + (isNaN(num) ? 0 : num);
    }, 0);
  };

  const allProducts = Object.values(productDatabase).flat();
  const suggestions = searchQuery.trim() !== '' && view !== 'search'
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearch = (queryOverride) => {
    const query = typeof queryOverride === 'string' ? queryOverride : searchQuery;
    if (query.trim() === '') return;
    
    // Filter products
    const results = allProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.brand.toLowerCase().includes(query.toLowerCase())
    );
    
    if (typeof queryOverride === 'string') {
      setSearchQuery(queryOverride);
    }
    
    setSearchResults(results);
    navigateTo('search');
  };

  const handleCategorySelect = (categoryName) => {
    let targetCategory = categoryName;
    if (categoryName === 'Washers' || categoryName === 'Kitchen Appliances') targetCategory = 'Home Appliances';
    
    if (productDatabase[targetCategory]) {
      setSelectedCategory(targetCategory);
      navigateTo('category');
    }
  };

  const goHome = (e) => {
    if (e) e.preventDefault();
    navigateTo('home');
  };

  return (
    <AnimatePresence mode="wait">
      {!showStore ? (
        <motion.div 
          key="landing"
          className="landing-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <div className="video-background-container">
            <iframe
              src="https://www.youtube.com/embed/hz6-8RVUUhQ?autoplay=1&mute=1&controls=0&loop=1&playlist=hz6-8RVUUhQ&playsinline=1&modestbranding=1"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Background Video"
            ></iframe>
            <div className="video-overlay"></div>
          </div>

          <div className="landing-content">
            <motion.img 
              layoutId="main-logo"
              src="/logo.png" 
              alt="Darling Retail Logo" 
              style={{ height: '120px', marginBottom: '1rem', objectFit: 'contain' }}
            />
            <h1 className="landing-title">Darling Retail</h1>
            <p className="landing-brands">
              Samsung | Apple | OnePlus | Vivo | Daikin | LG | Goodwood | Moderno | Elite
            </p>
            <p className="landing-branches">
              Vellore &bull; Chennai &bull; Madurai &bull; Salem &bull; Pondicherry
            </p>
            <button className="landing-shop-btn" onClick={() => setShowStore(true)}>
              Shop Now
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key="store"
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Navbar */}
          <nav className="navbar">
            <div className="container">
              <div className="nav-top">
                <div className="logo" style={{ cursor: 'pointer' }} onClick={goHome}>
                  <motion.img 
                    layoutId="main-logo"
                    src="/logo.png" 
                    alt="Darling Retail" 
                    style={{ height: '40px', objectFit: 'contain' }} 
                  />
                  <span style={{ display: 'none' }}>Darling Retail</span>
                </div>
<<<<<<< HEAD
              <div className="navbar-center">
                <Chatbot addToCart={addToCart} openProduct={openProduct} inline />
                <NavSearchToggle
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  handleSearch={handleSearch}
                  suggestions={suggestions}
                  view={view}
                  setView={setView}
                />
=======
              <div className="search-bar">
                <input 
                  type="text" 
                  placeholder="Search for products, brands and more" 
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (view === 'search') setView('home'); // Go back to home if typing while on search page
                  }}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
                />
                <button className="search-btn" onClick={() => handleSearch()}>🔍</button>
                
                <AnimatePresence>
                  {suggestions.length > 0 && (
                    <motion.div 
                      className="search-dropdown"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {suggestions.map((item, idx) => (
                        <div 
                          key={idx} 
                          className="search-suggestion"
                          onClick={() => handleSearch(item.name)}
                        >
                          <img src={item.img} alt="" />
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
>>>>>>> 0fe78f97be45d48e24b354d1a6aa7f310da3191b
              </div>
            <div className="nav-actions">
              <button className="nav-action-btn" onClick={() => { navigateTo('trackOrder'); }}>
                <span>📦</span>
                Track Order
              </button>
              <button className="nav-action-btn" onClick={() => isLoggedIn ? navigateTo('profile') : navigateTo('login')}>
                <span>👤</span>
                {isLoggedIn ? 'Profile' : 'Account'}
              </button>
              <button className="nav-action-btn" onClick={() => navigateTo('cart')}>
                <span>🛒</span>
                Cart {cart.length > 0 && <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '5px' }}>{cart.length}</span>}
              </button>
            </div>
          </div>
          <div className="nav-bottom">
            <ul className="nav-links">
              <li><a href="#" onClick={goHome} className={view === 'home' ? 'active' : ''}>Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Mobiles'); }} className={view === 'category' && selectedCategory === 'Mobiles' ? 'active' : ''}>Mobiles</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('TV & Audio'); }} className={view === 'category' && selectedCategory === 'TV & Audio' ? 'active' : ''}>TV & Audio</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Refrigerators'); }} className={view === 'category' && selectedCategory === 'Refrigerators' ? 'active' : ''}>Refrigerators</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Home Appliances'); }} className={view === 'category' && selectedCategory === 'Home Appliances' ? 'active' : ''}>Washers</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('AC'); }} className={view === 'category' && selectedCategory === 'AC' ? 'active' : ''}>AC</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleCategorySelect('Furniture'); }} className={view === 'category' && selectedCategory === 'Furniture' ? 'active' : ''}>Furniture</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {view === 'home' ? (
        <main className="container animate-fade-in">
        {/* Hero Section */}
        <motion.section 
          className="hero"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="hero-content">
            <h1>Make Your House A Home</h1>
            <p>Discover our premium collection of hand-crafted furniture designed to elevate your living space.</p>
            <button className="btn-primary">Shop Now</button>
          </div>
          <div className="hero-image-overlay" style={{ backgroundImage: 'url(/modern_sofa_1778266394557.png)' }}></div>
        </motion.section>

        {/* Quick Categories */}
        <motion.section 
          className="category-icons"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx} 
              className="category-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              onClick={() => { handleCategorySelect(cat.name); }}
            >
              <div className="icon-wrapper">
                <img src={cat.icon} alt={cat.name} onError={(e) => { e.target.src = '/modern_sofa_1778266394557.png'; }} />
              </div>
              <span>{cat.name}</span>
            </motion.div>
          ))}
        </motion.section>

        {/* Promo Grid */}
        <motion.section 
          className="promo-grid"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {promoCards.map((promo, idx) => (
            <div key={idx} className="promo-card">
              <img src={promo.img} alt={promo.title} />
              <div className="promo-overlay">
                <h3>{promo.title}</h3>
                <button className="btn-primary" style={{ width: 'fit-content' }} onClick={() => handleSearch(promo.query)}>Explore</button>
              </div>
            </div>
          ))}
        </motion.section>

        {/* Shop By Room */}
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >Shop By Room</motion.h2>
        <motion.section 
          className="room-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {rooms.map((room, idx) => (
            <motion.div 
              key={idx} 
              className="room-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <img src={room.img} alt={room.name} />
              <h4>{room.name}</h4>
            </motion.div>
          ))}
        </motion.section>

        {/* EMI Banner */}
        <motion.section 
          className="emi-banner"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="emi-content">
            <h2>Furniture EMI Carnival</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', opacity: 0.9 }}>Upgrade your home with 0% interest on leading bank cards.</p>
            <button className="btn-primary">View Offers</button>
          </div>
          <img src="/modern_sofa_1778266394557.png" alt="EMI Offers" style={{ borderRadius: '1rem', height: '200px', objectFit: 'cover' }} />
        </motion.section>

        {/* Featured Products */}
        <motion.h2 
          id="trending"
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >Trending in {selectedCategory}</motion.h2>
        <motion.section 
          key={selectedCategory} // Force re-animation when category changes
          className="product-grid"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {productDatabase[selectedCategory].map((product, idx) => (
            <motion.div 
              key={idx} 
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <img src={product.img} alt={product.name} className="product-image" />
              <span className="brand-tag">{product.brand}</span>
              <h3 className="product-title">{product.name}</h3>
              <div className="product-price">{product.price}</div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }} onClick={() => openProduct(product)}>Explore</button>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Buying Guide */}
        <motion.section 
          className="buying-guide"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2>Things to look at before buying furniture online</h2>
          <p>If you have just recently moved into a new home, then you would probably understand the actual difficulty of having to buy furniture that will fully make your house a home. While most people end up buying more than what they set out to buy, in other cases it is just not enough.</p>
          
          <h3>Best sofa sets for your living space</h3>
          <p>There’s something really relaxing about chilling out in your new living room. A sofa can do to you what a bed can in terms of comfort and for that it becomes a must-have for the living space. Getting a new sofa can just be the perfect addition for lounging or even relaxing at the end of the day.</p>
          
          <h3>Mattresses a must as bedroom furniture</h3>
          <p>A comfortable mattress is definitely another highly essential furniture item that can elevate the feel of your home. Older mattresses won’t really give your body the needed support to stay cozy throughout the night.</p>
          <ul>
            <li>Medium-hard mattresses</li>
            <li>Gel-based mattresses</li>
            <li>Spring foam mattresses</li>
            <li>Orthopedic mattresses</li>
          </ul>
        </motion.section>
      </main>
      ) : view === 'category' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{selectedCategory}</span>
        </div>

        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: 0, textAlign: 'left' }}
        >{selectedCategory}</motion.h2>

        <motion.section 
          key={selectedCategory} 
          className="product-grid"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {productDatabase[selectedCategory].map((product, idx) => (
            <motion.div 
              key={idx} 
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
            >
              <img src={product.img} alt={product.name} className="product-image" />
              <span className="brand-tag">{product.brand}</span>
              <h3 className="product-title">{product.name}</h3>
              <div className="product-price">{product.price}</div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }} onClick={() => openProduct(product)}>Explore</button>
              </div>
            </motion.div>
          ))}
        </motion.section>
      </main>
      ) : view === 'search' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Search Results</span>
        </div>

        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: 0, textAlign: 'left' }}
        >
          {searchResults.length > 0 ? `Showing results for "${searchQuery}"` : `No results found for "${searchQuery}"`}
        </motion.h2>

        {searchResults.length > 0 && (
          <motion.section 
            key={searchQuery} 
            className="product-grid"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {searchResults.map((product, idx) => (
              <motion.div 
                key={idx} 
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <img src={product.img} alt={product.name} className="product-image" />
                <span className="brand-tag">{product.brand}</span>
                <h3 className="product-title">{product.name}</h3>
                <div className="product-price">{product.price}</div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%' }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: '0.5rem' }} onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }} onClick={() => openProduct(product)}>Explore</button>
              </div>
              </motion.div>
            ))}
          </motion.section>
        )}
      </main>
      ) : view === 'cart' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <h2 className="section-title" style={{ textAlign: 'left', marginTop: 0 }}>Your Shopping Cart</h2>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <span style={{ fontSize: '4rem' }}>🛒</span>
            <h3>Your cart is empty</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
            <button className="btn-primary" onClick={goHome}>Continue Shopping</button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cart.map((item, idx) => (
                <div key={idx} className="cart-item">
                  <img src={item.img} alt={item.name} />
                  <div className="cart-item-info">
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h4>
                    <span className="brand-tag" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>{item.brand}</span>
                    <div style={{ fontWeight: '600', color: 'var(--primary-color)' }}>{item.price}</div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <button 
                          style={{ padding: '0.2rem 0.6rem', border: 'none', background: 'none', cursor: 'pointer' }}
                          onClick={() => {
                            const newCart = [...cart];
                            if (newCart[idx].qty > 1) {
                              newCart[idx].qty -= 1;
                              setCart(newCart);
                            }
                          }}
                        >-</button>
                        <span style={{ padding: '0 0.5rem', minWidth: '20px', textAlign: 'center' }}>{item.qty || 1}</span>
                        <button 
                          style={{ padding: '0.2rem 0.6rem', border: 'none', background: 'none', cursor: 'pointer' }}
                          onClick={() => {
                            const newCart = [...cart];
                            newCart[idx].qty = (newCart[idx].qty || 1) + 1;
                            setCart(newCart);
                          }}
                        >+</button>
                      </div>
                    </div>
                  </div>
                  <button 
                    style={{ background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer', padding: '0.5rem' }}
                    onClick={() => {
                      const newCart = [...cart];
                      newCart.splice(idx, 1);
                      setCart(newCart);
                    }}
                  >🗑️</button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3 style={{ margin: '0 0 1.5rem 0' }}>Order Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Delivery</span>
                <span style={{ color: 'green' }}>Free</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: '700', fontSize: '1.2rem' }}>
                <span>Total</span>
                <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <button 
                className="btn-primary" 
                style={{ width: '100%' }}
                onClick={() => {
                  if (isLoggedIn) {
                    setCheckoutStep('address');
                    navigateTo('checkout');
                  } else {
                    navigateTo('login');
                  }
                }}
              >Proceed to Checkout</button>
            </div>
          </div>
        )}
      </main>
      ) : view === 'login' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem', display: 'flex', justifyContent: 'center' }}>
        <div className="login-card" style={{ maxWidth: '450px', width: '100%' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            {authMode === 'login' ? 'Sign in to complete your purchase' : 'Join Darling Retail for the best shopping experience'}
          </p>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {authMode === 'signup' && (
              <>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                  value={loginForm.name}
                  onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                  value={loginForm.phone}
                  onChange={(e) => setLoginForm({...loginForm, phone: e.target.value})}
                />
                <textarea 
                  placeholder="Shipping Address" 
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', minHeight: '80px', fontFamily: 'inherit' }}
                  value={loginForm.address}
                  onChange={(e) => setLoginForm({...loginForm, address: e.target.value})}
                />
              </>
            )}
            <input 
              type="email" 
              placeholder="Email Address" 
              style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              value={loginForm.email}
              onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
            />
            <input 
              type="password" 
              placeholder="Password" 
              style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} 
              value={loginForm.password}
              onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
            />
          </div>

          <button 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '2rem' }} 
            onClick={() => {
              const userData = authMode === 'signup' ? loginForm : { ...loginForm, name: loginForm.email.split('@')[0] };
              setUser(userData);
              setIsLoggedIn(true);
              localStorage.setItem('isLoggedIn', 'true');
              localStorage.setItem('darlingUser', JSON.stringify(userData));
              
              if (cart.length > 0) {
                setCheckoutStep('address');
                navigateTo('checkout');
              } else {
                navigateTo('home');
              }
            }}
          >
            {authMode === 'login' ? 'Login & Continue' : 'Sign Up & Continue'}
          </button>
          
          <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <span 
              style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '600' }}
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
            >
              {authMode === 'login' ? 'Sign up' : 'Login'}
            </span>
          </p>
        </div>
      </main>
      ) : view === 'checkout' ? (
      <main className="container animate-fade-in" style={{ minHeight: '70vh', paddingTop: '4rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {checkoutStep !== 'success' && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '3rem' }}>
              <div style={{ textAlign: 'center', opacity: checkoutStep === 'address' ? 1 : 0.5 }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem auto' }}>1</div>
                <span style={{ fontWeight: '600' }}>Address</span>
              </div>
              <div style={{ textAlign: 'center', opacity: checkoutStep === 'payment' ? 1 : 0.5 }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: checkoutStep === 'payment' ? 'var(--primary-color)' : '#ddd', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem auto' }}>2</div>
                <span style={{ fontWeight: '600' }}>Payment</span>
              </div>
            </div>
          )}

          {checkoutStep === 'address' ? (
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Shipping Information</h3>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem' }}>Full Name</label>
                    <input type="text" defaultValue={user?.name} style={{ width: '100%', padding: '0.7rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem' }}>Phone</label>
                    <input type="text" defaultValue={user?.phone} style={{ width: '100%', padding: '0.7rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.4rem' }}>Address</label>
                  <textarea defaultValue={user?.address} style={{ width: '100%', padding: '0.7rem', borderRadius: '6px', border: '1px solid #ddd', minHeight: '100px' }} />
                </div>
                <button className="btn-primary" onClick={() => setCheckoutStep('payment')}>Continue to Payment</button>
              </div>
            </div>
          ) : checkoutStep === 'payment' ? (
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Select Payment Method</h3>
              <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                {['Cash on Delivery (COD)', 'UPI (GPay, PhonePe)', 'Credit / Debit Card', 'Net Banking'].map((method) => (
                  <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', cursor: 'pointer', background: paymentMethod === method ? '#f0f7ff' : 'transparent', borderColor: paymentMethod === method ? 'var(--primary-color)' : '#eee' }}>
                    <input type="radio" name="payment" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                    <span style={{ fontWeight: '500' }}>{method}</span>
                  </label>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setCheckoutStep('address')}>Back</button>
                <button className="btn-primary" style={{ flex: 2 }} onClick={() => {
                  placeOrder();
                  setCheckoutStep('success');
                }}>Place Order (₹{getCartTotal().toLocaleString('en-IN')})</button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Order Placed Successfully!</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                Thank you, <strong>{user?.name}</strong>! Your order has been confirmed. You chose <strong>{paymentMethod}</strong> as your payment method.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn-secondary" onClick={() => navigateTo('trackOrder')}>Track Order</button>
                <button className="btn-primary" onClick={goHome}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>
      </main>
      ) : view === 'product' && selectedProduct ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ cursor: 'pointer' }} onClick={goHome}>Home</span>
          <span>&gt;</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{selectedProduct.name}</span>
        </div>

        <div className="product-details-grid">
          {/* Left Col: Images */}
          <div className="product-gallery">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={getProductDetails(selectedProduct).photos[activeImage]} 
              alt={selectedProduct.name} 
              className="main-gallery-image" 
            />
            <div className="thumbnail-list">
              {getProductDetails(selectedProduct).photos.map((photo, idx) => (
                <img 
                  key={idx} 
                  src={photo} 
                  onClick={() => setActiveImage(idx)}
                  className={activeImage === idx ? 'active-thumb' : ''}
                  alt={`thumbnail-${idx}`}
                />
              ))}
            </div>
          </div>

          {/* Right Col: Info */}
          <div className="product-info-panel" style={{ padding: '1rem 0' }}>
            <span className="brand-tag">{selectedProduct.brand}</span>
            <h1 style={{ margin: '0.5rem 0', fontSize: '2.5rem', lineHeight: '1.2' }}>{selectedProduct.name}</h1>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{selectedProduct.price}</div>
            
            <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              {getProductDetails(selectedProduct).description}
            </p>

            <h3 style={{ marginBottom: '1rem' }}>Key Features</h3>
            <ul style={{ marginBottom: '2rem', paddingLeft: '1.5rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              {getProductDetails(selectedProduct).features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>

            <button className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
          </div>
        </div>
      </main>
      ) : view === 'trackOrder' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem' }}>
        <h2 className="section-title">Track Your Orders</h2>
        
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You don't have any active orders to track right now.</p>
            <button className="btn-primary" onClick={goHome}>Go Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            {orders.map((order, orderIdx) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: orderIdx * 0.1 }}
                style={{ textAlign: 'left', background: '#f8f9fa', padding: '2rem', borderRadius: '12px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>Order <span style={{ color: 'var(--primary-color)' }}>{order.id}</span></h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Placed on {order.date}</p>
                  </div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{order.total.toLocaleString('en-IN')}</div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>Items:</h4>
                  <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {order.items.map((item, itemIdx) => (
                      <img key={itemIdx} src={item.img} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'contain', background: 'white', borderRadius: '4px', padding: '4px' }} title={item.name} />
                    ))}
                  </div>
                </div>
                
                <h4 style={{ marginBottom: '1rem' }}>Status: <span style={{ color: 'var(--secondary-color)' }}>{order.status}</span></h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                   <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.5 }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'green' }}></div>
                      <span>Order Confirmed</span>
                   </div>
                   <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.5 }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'green' }}></div>
                      <span>Packed & Shipped</span>
                   </div>
                   <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--secondary-color)', boxShadow: '0 0 10px var(--secondary-color)' }}></div>
                      <span style={{ fontWeight: 'bold' }}>Out for Delivery (Today)</span>
                   </div>
                   <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.3 }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #ccc' }}></div>
                      <span>Delivered</span>
                   </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    className="btn-secondary" 
                    style={{ width: '100%', color: '#ff4d4f', borderColor: '#ff4d4f' }}
                    onClick={() => {
                      const updated = orders.filter(o => o.id !== order.id);
                      localStorage.setItem('darlingOrders', JSON.stringify(updated));
                      setOrders(updated);
                    }}
                  >Cancel Order</button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      ) : view === 'profile' ? (
      <main className="container animate-fade-in" style={{ minHeight: '60vh', paddingTop: '4rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="section-title" style={{ textAlign: 'left' }}>Your Profile</h2>
          
          {!user ? (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>Please login to view your profile</h3>
              <button className="btn-primary" onClick={() => navigateTo('login')}>Login Now</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
              {/* Sidebar / Info */}
              <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', height: 'fit-content' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1rem auto' }}>
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <h3>{user.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Member since 2024</p>
                </div>
                
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', marginBottom: '1rem', color: '#ff4d4f', borderColor: '#ff4d4f' }}
                  onClick={() => {
                    setIsLoggedIn(false);
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('darlingUser');
                    setUser(null);
                    navigateTo('home');
                  }}
                >Logout</button>
              </div>
              
              {/* Details */}
              <div style={{ display: 'grid', gap: '2rem' }}>
                <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Personal Information</h3>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Full Name</label>
                      <div style={{ fontWeight: '500' }}>{user.name}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Email Address</label>
                      <div style={{ fontWeight: '500' }}>{user.email}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Phone Number</label>
                      <div style={{ fontWeight: '500' }}>{user.phone || 'Not provided'}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Default Delivery Address</label>
                      <div style={{ fontWeight: '500' }}>{user.address || 'Not provided'}</div>
                    </div>
                  </div>
                </div>
                
                <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Recent Order Summary</h3>
                  {orders.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No recent orders found.</p>
                  ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{order.id}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{order.date}</div>
                          </div>
                          <div style={{ fontWeight: 'bold' }}>₹{order.total.toLocaleString('en-IN')}</div>
                          <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => navigateTo('trackOrder')}>Track</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      ) : null}

<<<<<<< HEAD

=======
      <Chatbot addToCart={addToCart} openProduct={openProduct} />
>>>>>>> 0fe78f97be45d48e24b354d1a6aa7f310da3191b

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>About Us</h4>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>Darling Retail Pvt. Ltd. is one of the top retail brands, with 185+ Retail Outlets in Tamil Nadu & Pondicherry.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Shipping Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Categories</h4>
              <ul>
                <li><a href="#">Sofa Set Recliners</a></li>
                <li><a href="#">Beds & Mattresses</a></li>
                <li><a href="#">Office Furniture</a></li>
                <li><a href="#">Dining Tables</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul style={{ fontSize: '0.9rem' }}>
                <li>📞 7558149111</li>
                <li>📧 support@darlingretail.com</li>
                <li>📆 Mon - Sat: 10:00 AM - 08:00 PM</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; 2026 Darling Retail Store. All rights reserved.
          </div>
        </div>
      </footer>
    </motion.div>
    )}
    </AnimatePresence>
  );
}

export default App;
