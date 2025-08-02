// // Toggle Navbar Function
// const toggleBtn = document.getElementById("toggleBtn");
// const navLinks = document.getElementById("navLinks");

// toggleBtn.addEventListener("click", () => {
//     navLinks.classList.toggle("active");
// });
// JavaScript for the mobile navbar toggle functionality
// document.getElementById("toggleBtn").addEventListener("click", function() {
//     const navbar = document.getElementById("navbar");
//     navbar.classList.toggle("active");  // Toggles the 'active' class for opening/closing the menu
// });

// document.addEventListener('DOMContentLoaded', function() {
//   const toggleButton = document.querySelector('#navbar .toggle-btn');
//   const navbar = document.querySelector('#navbar');

//   toggleButton.addEventListener('click', function() {
//     navbar.classList.toggle('active');
//   });
// });

// document.addEventListener('DOMContentLoaded', function() {
//   const toggleButton = document.querySelector('.toggle-btn');
//   const navLinks = document.querySelector('.nav-links');
//   const navbar = document.querySelector('#navbar');

//   toggleButton.addEventListener('click', function() {
//       // Toggle the 'active' class on navbar to show the nav-links
//       navbar.classList.toggle('active');
//   });
// });

// document.addEventListener('DOMContentLoaded', function() {
//   const toggleButton = document.querySelector('.toggle-btn');
//   const navLinks = document.querySelector('.nav-links');
//   const navbar = document.querySelector('#navbar');

//   toggleButton.addEventListener('click', function() {
//       navbar.classList.toggle('active');
//   });
// });

// document.addEventListener('DOMContentLoaded', function() {
//   const toggleButton = document.querySelector('.toggle-btn');
//   const navbar = document.querySelector('#navbar');

//   toggleButton.addEventListener('click', function() {
//       navbar.classList.toggle('active');
//   });
// });


document.addEventListener('DOMContentLoaded', function() {
  const toggleButton = document.querySelector('.toggle-btn');
  const navbar = document.querySelector('#navbar');

  // Toggle the 'active' class on the navbar when the toggle button is clicked
  toggleButton.addEventListener('click', function() {
      navbar.classList.toggle('active');
  });
});


// Scroll animations for text (using IntersectionObserver)
const fadeElements = document.querySelectorAll('.fade');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.5 });

fadeElements.forEach(element => {
    observer.observe(element);
});


document.addEventListener("DOMContentLoaded", function() {
    // Function to trigger the booking confirmation alert
    const bookNowButtons = document.querySelectorAll('.book-now-btn');
    
    // Adding event listener to each "Book Now" button
    bookNowButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Luxury confirmation alert with a slight delay for that extra touch
        setTimeout(() => {
          alert("Your bookings are confirmed. Enjoy your luxurious stay near Makkah!");
        }, 300); // Slight delay to make it more interactive
      });
    });
    
    // Hover effect on hotel card for a luxurious experience
    const hotelCards = document.querySelectorAll('.hotel-card');
  
    hotelCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = "scale(1.05)"; // Slight zoom effect
        card.style.transition = "transform 0.3s ease";
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = "scale(1)"; // Return to original size
      });
    });
  });

  // Add smooth scroll functionality to button click (scrolls to Packages section)
document.getElementById('exploreButton').addEventListener('click', function() {
    document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
});

    // Function to display message when "Learn More" button is clicked
    function showMessage() {
        alert("Thank you for your interest! More information will be provided after contacting the Hajj Community Team.");
    }


    // Function to handle booking
    function bookNow(packageName) {
        // Collecting user data (Here we simulate with prompt for simplicity)
        const userName = prompt("Please enter your name:");
        const userEmail = prompt("Please enter your email:");

        if (userName && userEmail) {
            alert(`Thank you, ${userName}! Your booking for ${packageName} has been confirmed. We will contact you at ${userEmail} shortly.`);
        } else {
            alert("Please provide valid details to confirm your booking.");
        }
    }

