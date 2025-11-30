function getCart() 
{
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

window.addEventListener('load', function() 
{
    const cart = getCart();
    
    if (cart.length === 0) 
    {
        return;
    }
    
    let subtotal = 0;
    let itemCount = 0;
    
    cart.forEach(function(item) 
    {
        if (typeof productsData !== 'undefined' && productsData[item.id]) 
        {
            const product = productsData[item.id];
            const price = parseFloat(product.price.replace('$', ''));
            subtotal += price * item.quantity;
            itemCount += item.quantity;
        }
    });
    
    const tax = subtotal * 0.15;
    const total = subtotal + tax;
    
    const summaryRows = document.querySelectorAll('.summary-row:not(.total)');
    
    if (summaryRows[0]) 
        
    {
        summaryRows[0].innerHTML = '<span>Subtotal (' + itemCount + ' Items)</span><span>$' + subtotal.toFixed(2) + '</span>';
    }
    
    if (summaryRows[1]) 
    {
        
        summaryRows[1].innerHTML = '<span>Tax(15%)</span><span>$' + tax.toFixed(2) + '</span>';
    }
    
    if (summaryRows[2]) 
    {
        summaryRows[2].innerHTML = '<span>Shipping</span><span>Free</span>';
    }
    
    const totalRow = document.querySelector('.summary-row.total');
    if (totalRow) 
    {
        totalRow.innerHTML = '<span>Total</span><span>$' + total.toFixed(2) + '</span>';
    }
    
    const placeOrderBtn = document.querySelector('.place-order-btn');
    if (placeOrderBtn) 
    {
        placeOrderBtn.textContent = 'Place Order - $' + total.toFixed(2);
        placeOrderBtn.onclick = function(e) 
        {
            e.preventDefault();
            localStorage.removeItem('cart');
            window.location.href = 'orderconfirm.html';
            return false;
        };
    }
});