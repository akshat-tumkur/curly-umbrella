// focus the cursor on the email-address input
const emailField = document.getElementById("email-address-input");
if (emailField) {
  emailField.focus({
    preventScroll: true,
  });
}

// Add to cart functionality
const cartIcons = document.querySelectorAll('.fa-cart-shopping');

cartIcons.forEach((icon) => {
  icon.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default link behavior if inside an anchor
    alert('Item added to cart!');
  });
});

// Newsletter subscription
const newsletterBtn = document.querySelector('#newsletter button');
const newsletterInput = document.querySelector('#newsletter input');

if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (newsletterInput.value.trim() !== "") {
            alert('Thank you for subscribing!');
            newsletterInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// FAQ Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqHeaders = document.querySelectorAll('.faq-header');
    
    faqHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.fa-chevron-down');
            
            // Toggle the content
            if (content.style.display === 'none' || content.style.display === '') {
                content.style.display = 'block';
                if (icon) icon.style.transform = 'rotate(180deg)';
            } else {
                content.style.display = 'none';
                if (icon) icon.style.transform = 'rotate(0deg)';
            }
        });
    });
});
