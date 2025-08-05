$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        
        $('html, body').animate(
            {
                scrollTop: $($(this).attr('href')).offset().top - 70,
            },
            500,
            'linear'
        );
    });

    // Navbar background change on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
        
        // Back to top button visibility
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').addClass('active');
        } else {
            $('.back-to-top').removeClass('active');
        }
    });

    // Initialize Google Maps
    function initMap() {
        // Replace with your actual location coordinates
        const location = { lat: 34.052235, lng: -118.243683 };
        const map = new google.maps.Map(document.getElementById('map'), {
            zoom: 14,
            center: location,
            styles: [
                {
                    "featureType": "administrative",
                    "elementType": "labels.text.fill",
                    "stylers": [
                        {
                            "color": "#444444"
                        }
                    ]
                },
                {
                    "featureType": "landscape",
                    "elementType": "all",
                    "stylers": [
                        {
                            "color": "#f2f2f2"
                        }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "all",
                    "stylers": [
                        {
                            "visibility": "off"
                        }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "all",
                    "stylers": [
                        {
                            "saturation": -100
                        },
                        {
                            "lightness": 45
                        }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "all",
                    "stylers": [
                        {
                            "visibility": "simplified"
                        }
                    ]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "labels.icon",
                    "stylers": [
                        {
                            "visibility": "off"
                        }
                    ]
                },
                {
                    "featureType": "transit",
                    "elementType": "all",
                    "stylers": [
                        {
                            "visibility": "off"
                        }
                    ]
                },
                {
                    "featureType": "water",
                    "elementType": "all",
                    "stylers": [
                        {
                            "color": "#6a4c93"
                        },
                        {
                            "visibility": "on"
                        }
                    ]
                }
            ]
        });
        
        const marker = new google.maps.Marker({
            position: location,
            map: map,
            title: 'HairCare Pro Headquarters'
        });
        
        const infowindow = new google.maps.InfoWindow({
            content: '<h3>HairCare Pro</h3><p>123 Hair Care Street, Beauty District, CA 90210</p>'
        });
        
        marker.addListener('click', function() {
            infowindow.open(map, marker);
        });
    }
    
    // Call the initMap function when the window loads
    window.initMap = initMap;

    // Equipment comparison modal
    $('.compare-btn').click(function() {
        const equipmentType = $(this).data('equipment');
        let modalTitle = '';
        
        switch(equipmentType) {
            case 'dryer':
                modalTitle = 'Hair Dryers Comparison';
                break;
            case 'straightener':
                modalTitle = 'Hair Straighteners Comparison';
                break;
            case 'steamer':
                modalTitle = 'Hair Steamers Comparison';
                break;
            default:
                modalTitle = 'Product Comparison';
        }
        
        $('#comparisonModalTitle').text(modalTitle);
        $('#comparisonModal').modal('show');
    });

    // Form submission
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        // Get form values
        const name = $('input[type="text"]').val();
        const email = $('input[type="email"]').val();
        const subject = $('input[type="text"]').eq(1).val();
        const message = $('textarea').val();
        
        // Simple validation
        if (name === '' || email === '' || message === '') {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Here you would typically send the form data to a server
        // For this example, we'll just show a success message
        alert('Thank you for your message! We will get back to you soon.');
        $('#contactForm')[0].reset();
    });

    // Gallery item animation
    $('.gallery-item').hover(
        function() {
            $(this).find('img').css('transform', 'scale(1.05)');
            $(this).find('.gallery-overlay').css('bottom', '0');
        },
        function() {
            $(this).find('img').css('transform', 'scale(1)');
            $(this).find('.gallery-overlay').css('bottom', '-100%');
        }
    );

    // Animate elements when they come into view
    function animateOnScroll() {
        $('.treatment-card, .remedy-card, .equipment-card, .product-card, .news-card').each(function() {
            const cardPosition = $(this).offset().top;
            const scrollPosition = $(window).scrollTop() + $(window).height();
            
            if (scrollPosition > cardPosition + 100) {
                $(this).css('opacity', '1');
                $(this).css('transform', 'translateY(0)');
            }
        });
    }
    
    // Set initial state
    $('.treatment-card, .remedy-card, .equipment-card, .product-card, .news-card').css({
        'opacity': '0',
        'transform': 'translateY(30px)',
        'transition': 'all 0.6s ease'
    });
    
    // Run on load and scroll
    $(window).on('load scroll', animateOnScroll);
    
    // Back to top button click
    $('.back-to-top').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 'slow');
        return false;
    });
});




let cart = [];

// Function to update the cart count and display cart items
function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items");
    const checkoutButton = document.getElementById("checkout-btn");

    // Update cart count
    cartCount.textContent = cart.length;

    // Clear the cart items container and add items from the cart
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        checkoutButton.disabled = true;
    } else {
        cart.forEach(item => {
            cartItemsContainer.innerHTML += `<p>${item.name} - $${item.price}</p>`;
        });
        checkoutButton.disabled = false;
    }
}

// Function to add an item to the cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const itemName = e.target.getAttribute('data-item');
        const itemPrice = e.target.getAttribute('data-price');

        // Add item to the cart
        cart.push({ name: itemName, price: itemPrice });

        // Update the cart display
        updateCart();
    });
});



