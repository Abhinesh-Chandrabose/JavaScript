const btncart = document.getElementById('btncar');
function handleOutOfStock() 
{
    const imgproduct = document.getElementById('imgproduct');
    btncart.disabled = true;
    btncart.innerText = 'Out of Stock';
    btncart.classList.add('out-of-stock');
    imgproduct.classList.add('out-of-stock-image');
    alert('Sorry, this product is currently out of stock.');
}
btncart.addEventListener('click', handleOutOfStock);
