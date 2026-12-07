export function cartView() {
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

        <main class="cart-page">
            <h2>Shopping Cart</h2>

            <div class="cart-layout">
                <section class="cart-products">
                    <h3>Your Cart</h3>
                    <div id="cart-items"></div>
                    <button id="empty-cart">Empty Cart</button>
                </section>

                <section class="order-summary">
                    <h3>Order Summary</h3>

                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>$<span id="cart-subtotal">0.00</span></span>
                    </div>

                    <div class="summary-row">
                        <span>Shipping</span>
                        <span>FREE</span>
                    </div>

                    <div class="summary-row summary-total">
                        <strong>Estimated Total</strong>
                        <strong>$<span id="cart-total">0.00</span></strong>
                    </div>

                    <button id="checkout-button">Checkout</button>
                    <p>Secure checkout</p>
                </section>
            </div>

            <button id="continue-shopping" onclick="window.location.hash=''">
                Continue Shopping
            </button>
        </main>
    `;
}
