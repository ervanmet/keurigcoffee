export function signupView() {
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
                <h2>Create Your Account</h2>
                <p>Join Keurig for a better coffee experience.</p>

                <form id="signup-form">
                    <label>Email Address</label>
                    <input type="email" id="signup-email" required>

                    <label>Password</label>
                    <input type="password" id="signup-password" required minlength="6">

                    <button type="submit">Create Account</button>
                </form>

                <p>Already have an account?
                    <a href="#login">Log In</a>
                </p>
            </div>
        </main>
    `;
}
