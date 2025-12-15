// nav.js

// Select the container where you want to inject the header
// Make sure every page has a div with id="header-container"
const headerContainer = document.getElementById('header-container');

headerContainer.innerHTML = `
<header class="th-header header-default">
    <div class="menu-top">
        <div class="container">
            <div class="row justify-content-center justify-content-lg-between align-items-center gy-2">
                <div class="col-auto d-none d-lg-block">
                    <div class="header-logo">
                        <a href="index.html"><img src="assets/img/logo.svg" alt="Donat"></a>
                    </div>
                </div>
                <div class="col-auto d-none d-md-block">
                    <div class="info-card-wrap">
                        <div class="info-card">
                            <div class="box-icon">
                                <i class="fal fa-map-marker-alt"></i>
                                <div class="bg-shape1" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                                <div class="bg-shape2" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                            </div>
                            <div class="box-content">
                                <p class="box-text">Locate Address:</p>
                                <h4 class="box-title"><a href="https://www.google.com/maps">Newyork City, USA</a></h4>
                            </div>
                        </div>
                        <div class="info-card">
                            <div class="box-icon">
                                <i class="fal fa-phone"></i>
                                <div class="bg-shape1" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                                <div class="bg-shape2" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                            </div>
                            <div class="box-content">
                                <p class="box-text">Call us any time:</p>
                                <h4 class="box-title"><a href="tel:16336547896">+163-3654-7896</a></h4>
                            </div>
                        </div>
                        <div class="info-card">
                            <div class="box-icon">
                                <i class="fal fa-envelope-open"></i>
                                <div class="bg-shape1" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                                <div class="bg-shape2" data-mask-src="assets/img/shape/info_card_icon_bg_shape_1_1.png"></div>
                            </div>
                            <div class="box-content">
                                <p class="box-text">Email us any time:</p>
                                <h4 class="box-title"><a href="mailto:info@donat.com">info@donat.com</a></h4>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-auto header-social-col">
                    <div class="th-social">
                        <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://www.twitter.com/"><i class="fab fa-twitter"></i></a>
                        <a href="https://www.youtube.com/"><i class="fab fa-youtube"></i></a>
                        <a href="https://www.linkedin.com/"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="sticky-wrapper">
        <div class="container">
            <div class="menu-area">
                <div class="menu-area-wrap">
                    <div class="col-auto d-inline-block d-lg-none">
                        <div class="header-logo">
                            <a href="index.html"><img src="assets/img/logo-white.svg" alt="Donate"></a>
                        </div>
                    </div>
                    <nav class="main-menu d-none d-lg-block">
                        <ul>
                            <li><a href="#home.sec">Home</a></li>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="#what-we-do.sec">What We Do</a></li>
                            <li><a href="#">Impact</a></li>
                            <li><a href="#">Get Involve</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                        </ul>
                    </nav>
                    <p class="header-notice">
                        <img class="me-1" src="assets/img/icon/heart-icon.svg" alt="img">
                        Are you ready to help them? Let’s become a volunteers...
                    </p>
                </div>
                <div class="header-button">
                    <a href="contact.html" class="th-btn style3 d-lg-block d-none">
                        <i class="fas fa-heart me-2"></i> Donate Now
                    </a>
                    <button type="button" class="icon-btn th-menu-toggle d-lg-none">
                        <i class="far fa-bars"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
</header>
`;
