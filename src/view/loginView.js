export function loginView() {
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
                    <a href="#cart">Cart</a>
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

        <main class="auth-page">
            <div class="auth-form">
                <h2>Welcome Back</h2>
                <p>Log in to your Keurig account.</p>

                <form id="login-form">
                    <label>Email Address</label>
                    <input type="email" id="login-email" required>

                    <label>Password</label>
                    <input type="password" id="login-password" required>

                    <button type="submit">Log In</button>
                </form>

                <p>Don't have an account?
                    <a href="#signup">Create Account</a>
                </p>
            </div>
        </main>
    `;
}
