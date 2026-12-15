
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart, Search, Menu, X, Laptop, Headphones,
  Keyboard, Mouse, ArrowRight, ShieldCheck, Truck,
  Zap, Plus, Minus, Trash2, LogOut, Cpu, Monitor
} from "lucide-react";

const products = [
  {
    id: 1, name: "ASUS ROG Gaming Laptop",
    category: "Laptops", price: 185000,
    oldPrice: 210000, tag: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
  },
  {
    id: 2, name: "Mechanical RGB Keyboard",
    category: "Keyboards", price: 12500,
    oldPrice: 15000, tag: "HOT",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800"
  },
  {
    id: 3, name: "Logitech Wireless Mouse",
    category: "Mouse", price: 6500,
    oldPrice: 8000, tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800"
  },
  {
    id: 4, name: "Premium Wireless Headphones",
    category: "Audio", price: 18500,
    oldPrice: 22000, tag: "NEW",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
  },
  {
    id: 5, name: "MacBook Pro Laptop",
    category: "Laptops", price: 350000,
    oldPrice: 380000, tag: "PREMIUM",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"
  },
  {
    id: 6, name: "Gaming Mouse RGB",
    category: "Mouse", price: 8500,
    oldPrice: 10000, tag: "GAMING",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"
  },
  {
    id: 7, name: "Professional Gaming Setup",
    category: "Accessories", price: 45000,
    oldPrice: 52000, tag: "TRENDING",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800"
  },
  {
    id: 8, name: "Wireless Earbuds",
    category: "Audio", price: 9500,
    oldPrice: 12000, tag: "NEW",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800"
  },
];

const categories = [
  "All", "Laptops", "Keyboards", "Mouse", "Audio", "Accessories"
];

const payments = [
  "Visa",
  "Mastercard",
  "UnionPay",
  "EasyPaisa",
  "JazzCash",
  "Cash on Delivery"
];

const money = (price: number) =>
  "Rs. " + price.toLocaleString("en-PK");

export default function Home() {
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [cart, setCart] = useState<{id:number;qty:number}[]>([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [payment, setPayment] = useState("Cash on Delivery");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const filtered = products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product?.price || 0) * item.qty;
  }, 0);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  function addToCart(id: number) {
    setCart(old => {
      const found = old.find(item => item.id === id);
      return found
        ? old.map(item => item.id === id
          ? {...item, qty: item.qty + 1} : item)
        : [...old, {id, qty: 1}];
    });
    setCartOpen(true);
  }

  function changeQty(id: number, amount: number) {
    setCart(old => old
      .map(item => item.id === id
        ? {...item, qty: item.qty + amount} : item)
      .filter(item => item.qty > 0)
    );
  }

  function placeOrder() {
    if (!cart.length) return;
    setOrderId("ORD-" + Math.floor(100000 + Math.random() * 900000));
    setOrderPlaced(true);
    setCart([]);
    setCheckout(false);
    setCartOpen(false);
  }

  if (!signedIn) {
    return (
      <main className="login-page">
        <div className="login-glow glow-one" />
        <div className="login-glow glow-two" />

        <motion.div
          initial={{opacity:0, y:35}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.8}}
          className="login-card"
        >
          <div className="brand login-brand">
            <span className="brand-icon"><Zap size={25}/></span>
            DROP<span>SHOP</span>
          </div>

          <div className="login-visual">
            <Laptop size={75} strokeWidth={1.2}/>
          </div>

          <p className="eyebrow">WELCOME TO THE FUTURE</p>
          <h1>Technology<br/>starts <span>here.</span></h1>
          <p className="login-description">
            Discover premium tech products, gaming gear and
            accessories at DropShop.
          </p>

          <form onSubmit={async e => {
            e.preventDefault();
            setLoginError("");
            const res = await fetch("/api/auth/signin", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email, password }),
            });
            if (res.ok) {
              setSignedIn(true);
              setUser(email.split("@")[0]);
            } else {
              setLoginError("Invalid email or password");
            }
          }}>
            <label>Email address</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <label>Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            {loginError && <p className="login-note" style={{ color: "#ff7676" }}>{loginError}</p>}
            <button className="primary-btn login-btn" type="submit" disabled={!email || !password}>
              Sign In <ArrowRight size={18}/>
            </button>
          </form>

          <p className="login-note">
            No account? <Link href="/signup" style={{ fontWeight: 700, color: "#111", textDecoration: "underline" }}>Sign up</Link>
          </p>

          <button className="secondary-btn login-btn" onClick={() => { setSignedIn(true); setUser("Guest"); }}
            style={{ background: "#111", color: "#fff" }}>
            Continue as Guest <ArrowRight size={18}/>
          </button>

          <p className="login-note">
            By continuing, you agree to our store terms.
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="store">
      <div className="topbar">
        <span><Zap size={14}/> Premium technology. Better prices.</span>
        <span>Pakistan-wide delivery available</span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon"><Zap size={22}/></span>
          DROP<span>SHOP</span>
        </a>

        <nav className={mobileMenu ? "nav-links show" : "nav-links"}>
          <a href="#home" onClick={()=>setMobileMenu(false)}>Home</a>
          <a href="#products" onClick={()=>setMobileMenu(false)}>Products</a>
          <a href="#about" onClick={()=>setMobileMenu(false)}>About</a>
          <a href="#contact" onClick={()=>setMobileMenu(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={()=>setCartOpen(true)}>
            <ShoppingCart size={21}/>
            <span className="cart-count">{count}</span>
          </button>
          <span className="user-greeting">Hi, {user.split(" ")[0]}</span>
          <button className="icon-btn logout" title="Sign out"
            onClick={()=>setSignedIn(false)}>
            <LogOut size={19}/>
          </button>
          <button className="icon-btn mobile-toggle"
            onClick={()=>setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X/> : <Menu/>}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            initial={{opacity:0, x:-35}}
            animate={{opacity:1, x:0}}
            transition={{duration:0.8}}
          >
            <div className="hero-tag">
              <span className="live-dot"/> THE NEXT GENERATION OF TECH
            </div>
            <h1>
              Upgrade Your<br/>
              <span>Digital World.</span>
            </h1>
            <p>
              Discover powerful laptops, gaming accessories,
              smart gadgets and premium technology.
              Everything you need, all in one place.
            </p>
            <div className="hero-buttons">
              <a href="#products" className="primary-btn">
                Shop Collection <ArrowRight size={18}/>
              </a>
              <a href="#about" className="secondary-btn">Discover More</a>
            </div>
            <div className="hero-stats">
              <div><strong>100%</strong><small>Quality Focus</small></div>
              <div><strong>24/7</strong><small>Online Shopping</small></div>
              <div><strong>PKR</strong><small>Local Payments</small></div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-image"
          initial={{opacity:0, scale:0.8, x:40}}
          animate={{opacity:1, scale:1, x:0}}
          transition={{duration:1}}
        >
          <div className="hero-circle"/>
          <img
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000"
            alt="Premium laptop"
          />
          <div className="floating-card">
            <Zap size={20}/>
            <div><strong>Next-Level Tech</strong><small>Power your ideas</small></div>
          </div>
        </motion.div>
      </section>

      <section className="benefits">
        <div><Truck/><span><b>Nationwide Delivery</b><small>Delivery across Pakistan</small></span></div>
        <div><ShieldCheck/><span><b>Quality Products</b><small>Carefully selected tech</small></span></div>
        <div><Cpu/><span><b>Latest Technology</b><small>Modern tech essentials</small></span></div>
        <div><Zap/><span><b>Customer Support</b><small>We're here to help</small></span></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore Our <span>Products.</span></h2>
            <p>Find the right technology for your everyday life.</p>
          </div>
          <div className="search-box">
            <Search size={18}/>
            <input
              placeholder="Search products..."
              value={search}
              onChange={e=>setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="category-list">
          {categories.map(c=>(
            <button key={c}
              className={category===c ? "category active" : "category"}
              onClick={()=>setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="product-grid">
          <AnimatePresence>
            {filtered.map(product=>(
              <motion.article
                layout
                key={product.id}
                initial={{opacity:0, y:25}}
                animate={{opacity:1, y:0}}
                exit={{opacity:0, scale:0.9}}
                transition={{duration:0.3}}
                whileHover={{y:-9}}
                className="product-card"
              >
                <div className="product-image">
                  <span className="product-tag">{product.tag}</span>
                  <img src={product.image} alt={product.name}/>
                  <button className="quick-add"
                    onClick={()=>addToCart(product.id)}>
                    <Plus size={18}/> Quick Add
                  </button>
                </div>
                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <div className="price-row">
                    <strong>{money(product.price)}</strong>
                    <del>{money(product.oldPrice)}</del>
                  </div>
                  <button className="add-btn"
                    onClick={()=>addToCart(product.id)}>
                    Add to Cart <ShoppingCart size={16}/>
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          {filtered.length===0 && (
            <p className="empty-products">No products found. Try another search.</p>
          )}
        </motion.div>
      </section>

      <section className="promo">
        <div>
          <p className="eyebrow">BUILT FOR YOUR DIGITAL LIFE</p>
          <h2>Technology that<br/><span>moves you forward.</span></h2>
          <p>From productivity to gaming, find your next upgrade.</p>
          <a href="#products" className="primary-btn">Explore Products <ArrowRight size={17}/></a>
        </div>
        <Monitor size={150} strokeWidth={0.8}/>
      </section>

      <section className="about-section" id="about">
        <div className="about-icon"><Cpu size={45}/></div>
        <p className="eyebrow">ABOUT DROPSHOP</p>
        <h2>Your Technology.<br/><span>Your Possibilities.</span></h2>
        <p className="about-text">
          DropShop is your destination for modern technology and IT
          essentials. We bring together laptops, keyboards, wireless
          mice, audio devices and accessories to help students,
          professionals, creators and gamers find the right tools.
          Our goal is to make quality technology accessible and
          shopping simple.
        </p>
      </section>

      <footer id="contact">
        <div className="footer-grid">
          <div>
            <a href="#home" className="brand">
              <span className="brand-icon"><Zap/></span>
              DROP<span>SHOP</span>
            </a>
            <p>Your trusted destination for<br/>modern technology and IT products.</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#products">Shop Products</a>
            <a href="#about">About Us</a>
          </div>
          <div>
            <h3>Categories</h3>
            <a href="#products">Laptops</a>
            <a href="#products">Keyboards & Mouse</a>
            <a href="#products">Audio & Accessories</a>
          </div>
          <div>
            <h3>Contact Us</h3>
            <p>Email: your-email@example.com</p>
            <p>Phone: +92 300 0000000</p>
            <p>Location: Pakistan</p>
            <a href="https://wa.me/923000000000" target="_blank">
              WhatsApp Support
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DropShop. All rights reserved.</span>
          <span>Designed for the future <Zap size={14}/></span>
        </div>
      </footer>

      {/* CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <div className="overlay" onClick={()=>setCartOpen(false)}>
            <motion.div
              className="cart-drawer"
              initial={{x:"100%"}}
              animate={{x:0}}
              exit={{x:"100%"}}
              onClick={e=>e.stopPropagation()}
            >
              <div className="drawer-heading">
                <h2>Your Cart ({count})</h2>
                <button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button>
              </div>
              {cart.length===0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={55}/>
                  <h3>Your cart is empty</h3>
                  <p>Explore our products and add something you love.</p>
                  <button className="primary-btn" onClick={()=>setCartOpen(false)}>Continue Shopping</button>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item=>{
                      const p=products.find(x=>x.id===item.id)!;
                      return (
                        <div className="cart-item" key={item.id}>
                          <img src={p.image} alt={p.name}/>
                          <div className="cart-item-details">
                            <h4>{p.name}</h4>
                            <strong>{money(p.price)}</strong>
                            <div className="quantity">
                              <button onClick={()=>changeQty(p.id,-1)}><Minus size={14}/></button>
                              {item.qty}
                              <button onClick={()=>changeQty(p.id,1)}><Plus size={14}/></button>
                              <button className="remove" onClick={()=>changeQty(p.id,-item.qty)}><Trash2 size={15}/></button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="cart-footer">
                    <div className="total-row"><span>Total</span><strong>{money(total)}</strong></div>
                    <button className="primary-btn full-btn" onClick={()=>{setCartOpen(false);setCheckout(true);}}>
                      Proceed to Checkout <ArrowRight size={18}/>
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CHECKOUT */}
      <AnimatePresence>
        {checkout && (
          <div className="overlay checkout-overlay" onClick={()=>setCheckout(false)}>
            <motion.div
              className="checkout-card"
              initial={{opacity:0,scale:0.9}}
              animate={{opacity:1,scale:1}}
              exit={{opacity:0,scale:0.9}}
              onClick={e=>e.stopPropagation()}
            >
              <div className="drawer-heading">
                <h2>Checkout</h2>
                <button className="icon-btn" onClick={()=>setCheckout(false)}><X/></button>
              </div>
              <p className="checkout-intro">Select your preferred payment method.</p>
              <div className="checkout-total">
                <span>Order Total</span><strong>{money(total)}</strong>
              </div>
              <h3>Payment Methods</h3>
              <div className="payment-list">
                {payments.map(p=>(
                  <button key={p}
                    className={payment===p?"payment-option selected":"payment-option"}
                    onClick={()=>setPayment(p)}>
                    <span className="payment-radio">{payment===p?"✓":""}</span>
                    {p}
                  </button>
                ))}
              </div>
              <button className="primary-btn full-btn" onClick={placeOrder}>
                Place Order <ArrowRight size={18}/>
              </button>
              <p className="secure-note"><ShieldCheck size={15}/> Demo checkout — payment is not processed.</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ORDER SUCCESS */}
      <AnimatePresence>
        {orderPlaced && (
          <div className="overlay" onClick={()=>setOrderPlaced(false)}>
            <motion.div className="success-card"
              initial={{scale:0.8,opacity:0}}
              animate={{scale:1,opacity:1}}
              onClick={e=>e.stopPropagation()}>
              <div className="success-icon">✓</div>
              <h2>Order Confirmed!</h2>
              <p className="order-id">Order #<b>{orderId}</b> <span>placed on {new Date().toLocaleDateString()}</span></p>
              <div className="order-items">
                {cart.map(item=>{
                  const p=products.find(x=>x.id===item.id);
                  return p && (
                    <div className="order-item" key={item.id}>
                      <span>{p.name} × {item.qty}</span>
                      <span>{money(p.price * item.qty)}</span>
                    </div>
                  );
                })}
                <div className="order-total">
                  <span>Total</span>
                  <span><b>{money(total)}</b></span>
                </div>
              </div>
              <p>Payment method: <b>{payment}</b>.</p>
              <button className="primary-btn full-btn" onClick={()=>setOrderPlaced(false)}>Continue Shopping</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
