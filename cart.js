
function getCart() 
{
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}


function saveCart(cart) 
{
    localStorage.setItem('cart', JSON.stringify(cart));
}


function addToCart(productId) 
{
    const cart = getCart();
    

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) 
    {

        existingItem.quantity += 1;
    } else 
    {

        cart.push(
        {
            id: productId,
            quantity: 1
        });
    }
    
    saveCart(cart);
    

    showCartMessage('Item added to cart!');
}

function showCartMessage(message) 
{

    const existingMsg = document.querySelector('.cart-message');
    if (existingMsg) 
    {
        existingMsg.remove();
    }
    

    const msg = document.createElement('div');
    msg.className = 'cart-message';
    msg.textContent = message;
    msg.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4a6b8a;
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        font-weight: 700;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(msg);
    

    setTimeout(() => 
    {
        msg.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => msg.remove(), 300);
    }, 3000);
}


const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn 
    {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to 
        {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut 
    {
        from 
        {
            transform: translateX(0);
            opacity: 1;
        }
        to 
        {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


if (window.location.pathname.includes('product.html')) 
    {
    document.addEventListener('DOMContentLoaded', function() 
    {
        

        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        

        const addToCartBtn = document.querySelector('.btn-secondary');
        if (addToCartBtn && productId) 
        {
            addToCartBtn.addEventListener('click', function() 
            {
                addToCart(productId);
            });
        }
        
        const buyNowBtn = document.querySelector('.btn-primary');
        if (buyNowBtn && productId) 
        {
            buyNowBtn.addEventListener('click', function()
            {
                addToCart(productId);
     
                setTimeout(() =>
                {
                    window.location.href = 'cartpage.html';
                }, 500);
            });
        }
    });
}


if (window.location.pathname.includes('cartpage.html')) 
{
    document.addEventListener('DOMContentLoaded', function() 
    {
        loadCartItems();
    });
}


function loadCartItems() 
{
    const cart = getCart();
    
    if (cart.length === 0) 
    {
 
        const main = document.querySelector('main');
        if (main) 
        {
            main.innerHTML = `
                <div style="text-align: center; padding: 60px;">
                    <h2 style="color: #2d3e50; margin-bottom: 20px;">Your cart is empty</h2>
                    <a href="homepage.html" style="background: #4a6b8a; color: white; padding: 15px 40px; border-radius: 25px; text-decoration: none; font-weight: 700; display: inline-block;">Continue Shopping</a>
                </div>
            `;
        }
        return;
    }
    

    const cartSection = document.querySelector('.cart-section');
    if (!cartSection) return;
    

    const cartTitle = cartSection.querySelector('.cart-title');
    cartSection.innerHTML = '';
    if (cartTitle) cartSection.appendChild(cartTitle);
    
    let subtotal = 0;
    
    
    cart.forEach(item => 
    {
        const product = productsData[item.id];
        if (!product) return;
        
        const price = parseFloat(product.price.replace('$', ''));
        const itemTotal = price * item.quantity;
        subtotal += itemTotal;
        
    
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="item-image">
            <div class="item-details">
                <h3 class="item-title">${product.title} - ${product.author}</h3>
                <p class="item-description">${product.description}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <div class="item-price">$${itemTotal.toFixed(2)}</div>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')">🗑️</button>
        `;
        
        cartSection.appendChild(cartItem);
    });
    

    updateOrderSummary(subtotal);
}


function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    
    if (item) 
    {
        item.quantity += change;
        
        if (item.quantity <= 0)
        {
            removeFromCart(productId);
            return;
        }
        
        saveCart(cart);
        loadCartItems();
    }
}

function removeFromCart(productId) 
{
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    loadCartItems();
}


function updateOrderSummary(subtotal) 
{
    const tax = subtotal * 0.15;
    const total = subtotal + tax;
    
    const summaryRows = document.querySelectorAll('.summary-row');
    if (summaryRows.length >= 3) 
    {
        summaryRows[0].querySelector('span:last-child').textContent = `$${subtotal.toFixed(2)}`;
        summaryRows[2].querySelector('span:last-child').textContent = `$${tax.toFixed(2)}`;
    }
    
    const totalRow = document.querySelector('.summary-row.total');
    if (totalRow) 
    {
        totalRow.querySelector('span:last-child').textContent = `$${total.toFixed(2)}`;
    }
    

    const cart = getCart();
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTitle = document.querySelector('.cart-title');
    if (cartTitle)
    {
        cartTitle.textContent = `Shopping Cart (${itemCount} items)`;
    }
}


window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;