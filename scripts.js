let header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('active',window.scrollY > 0);
});
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("year").textContent = new Date().getFullYear();

    document.querySelector(".newsletter button").addEventListener("click", function() {
        let email = document.querySelector(".newsletter input").value;
        if(email) {
            alert("Thank you for subscribing!");
        } else {
            alert("Please enter a valid email.");
        }
    });
});
// NSoC 2026: Cafe Cart and Bill Calculator Logic (Fixed & Robust Version)
let cart = [];
let totalAmount = 0;

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalSpan = document.getElementById('cart-total-amount');
    
    if (!container || !totalSpan) return;

    container.innerHTML = '';
    
    if (cart.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.id = 'empty-cart-msg';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.color = '#777';
        emptyMsg.innerText = 'Your cart is empty. Add delicious items to start!';
        container.appendChild(emptyMsg);
        
        totalSpan.innerText = '₹0.00';
        return;
    }

    cart.forEach((item, index) => {
        const itemRow = document.createElement('div');
        itemRow.style.display = 'flex';
        itemRow.style.justifyContent = 'space-between';
        itemRow.style.alignItems = 'center';
        itemRow.style.margin = '10px 0';
        itemRow.style.padding = '8px';
        itemRow.style.background = '#f9f9f9';
        itemRow.style.borderRadius = '5px';
        itemRow.innerHTML = `
            <div>
                <span style="font-weight: bold;">${item.name}</span> <br>
                <span style="color: #666; font-size: 14px;">₹${item.price} x ${item.quantity}</span>
            </div>
            <div>
                <button onclick="changeQuantity(${index}, -1)" style="background:#ddd; border:none; padding:5px 10px; cursor:pointer; font-weight:bold; border-radius:3px;">-</button>
                <span style="margin: 0 10px; font-weight:bold;">${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)" style="background:#ddd; border:none; padding:5px 10px; cursor:pointer; font-weight:bold; border-radius:3px;">+</button>
            </div>
        `;
        container.appendChild(itemRow);
    });

    totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalSpan.innerText = `₹${totalAmount.toFixed(2)}`;
}

window.changeQuantity = function(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) { cart.splice(index, 1); }
    updateCartUI();
};

window.addItemToCart = function(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) { 
        existingItem.quantity += 1; 
    } else { 
        cart.push({ name: name, price: price, quantity: 1 }); 
    }
    
    updateCartUI();
    
    const cartSection = document.getElementById('cafe-cart-section');
    if (cartSection) {
        cartSection.scrollIntoView({ behavior: 'smooth' });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => { window.addItemToCart('Delicious Fresh Salad', 120); }, 1500);
});