export function homeView() {
  return `
        <header>
            <div class="top-banner">
                K-Duo Coffee Makers: Shop Now!
            </div>

            <nav class="navbar">
                <h1 class="logo">KEURIG</h1>

                <div class="search-bar">
                    <input type="text" placeholder="Search">
                </div>

                <div class="nav-icons">
                    <span>Support</span>
                    <a href="#login" id="account-link">Account</a>
                    <a href="#cart">Cart (<span id="cart-count">0</span>)</a>
                </div>
            </nav>

            <div class="nav-links">
                <a href="#">Coffee Makers</a>
                <a href="#">K-Cup Pods</a>
                <a href="#">Ground Coffee</a>
                <a href="#">Creamers</a>
                <a href="#">Accessories</a>
                <a href="#">Deals</a>
                <a href="#">Recipes & More</a>
                <a href="#">Sustainability</a>
            </div>
        </header>

        <main>
            <section class="promotions">
                <div class="promo-box">Limited Time Offers</div>
                <div class="promo-box">Shop Coffee Makers</div>
                <div class="promo-box">Free Shipping on Orders</div>
            </section>

            <section class="hero">
                <h2>Find Your Perfect Coffee Maker</h2>
                <p>Make every coffee moment your own.</p>
                <button>Shop Now</button>
            </section>

            <section class="products">
                <h2>Shop Coffee Makers</h2>
                <div id="product-list" class="product-list"></div>
            </section>
        </main>

        
<footer class="site-footer">
    <div class="footer-content">
        <div class="footer-column">
            <h3>Shop</h3>
            <a href="#">Coffee Makers</a>
            <a href="#">Coffee Pods</a>
            <a href="#">Accessories</a>
            <a href="#">Deals</a>
        </div>

        <div class="footer-column">
            <h3>Customer Support</h3>
            <a href="#">Contact Us</a>
            <a href="#">FAQs</a>
            <a href="#">Shipping & Returns</a>
            <a href="#">Product Support</a>
        </div>

        <div class="footer-column">
            <h3>About Keurig</h3>
            <a href="#">Our Story</a>
            <a href="#">Sustainability</a>
            <a href="#">Careers</a>
            <a href="#">News</a>
        </div>

        <div class="footer-column">
            <h3>Stay Connected</h3>
            <p>Discover new coffee makers and coffee favorites.</p>
            <div class="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <p>Privacy Policy | Terms & Conditions</p>
        <p>© 2026 Keurig. All rights reserved.</p>
    </div>
</footer>

    `;
}
