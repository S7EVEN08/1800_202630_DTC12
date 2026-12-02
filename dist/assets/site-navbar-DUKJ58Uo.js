import{o as t,a as e}from"./authentication-HcQi5yj6.js";class l extends HTMLElement{constructor(){super(),this.renderNavbar()}connectedCallback(){this.renderAuthControls()}renderNavbar(){this.innerHTML=`
      <!-- Shared Navbar -->
      <nav class="navbar navbar-expand-lg bg-success navbar-dark">
        <div class="container-fluid px-3">

          <!-- Brand -->
          <a class="navbar-brand fw-bold" href="index.html">
            Older and Wiser
          </a>

          <!-- Login/Logout and Mobile Hamburger -->
          <div class="d-flex align-items-center gap-2 order-lg-2 ms-auto">

            <!-- Firebase Authentication Controls -->
            <div
              id="authControls"
              class="d-flex align-items-center"
            >
              <!-- Populated by Firebase -->
            </div>

            <!-- Hamburger Menu -->
            <button
              class="navbar-toggler d-block d-lg-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>

          </div>

          <!-- Navigation Links -->
          <div
            class="collapse navbar-collapse flex-lg-grow-0 order-lg-1"
            id="navbarSupportedContent"
          >

            <ul class="navbar-nav me-auto">

              <li class="nav-item">
                <a class="nav-link" href="index.html">
                  Home
                </a>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="help-topics.html">
                  Help Topics
                </a>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="construction.html">
                  Guides
                </a>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="ask-for-help.html">
                  Ask for Help
                </a>
              </li>

            </ul>

          </div>

        </div>
      </nav>
    `}renderAuthControls(){const a=this.querySelector("#authControls");a.innerHTML=`
      <div
        class="btn btn-outline-light"
        style="visibility: hidden; min-width: 80px;"
      >
        Log out
      </div>
    `,t(function(n){n?(a.innerHTML=`
          <button
            class="btn btn-outline-light"
            id="signOutBtn"
            type="button"
            style="min-width: 80px;"
          >
            Log out
          </button>
        `,a.querySelector("#signOutBtn").addEventListener("click",e)):a.innerHTML=`
          <a
            class="btn btn-outline-light"
            id="loginBtn"
            href="login.html"
            style="min-width: 80px;"
          >
            Log in
          </a>
        `})}}customElements.define("site-navbar",l);
