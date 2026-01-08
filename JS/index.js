// taggle class active
const navbarNav = document.querySelector
('.navbar-nav');
//ketika hamburger menu diklik
document.querySelector('#hamburger-menu').
onclick = () => {
    navbarNav.classList.toggle('active');
};
// toggle class active untuk search form//
const searchform = document.querySelector('.search-form');
const searchbox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
    searchform.classList.toggle('active');
    searchbox.focus();
    e.preventDefault();
}

// togle cllas acive untuk shopping-cart
const shoppingcart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = () => {
    shoppingcart.classList.toggle('active');
    e.preventDefault();
}
//klik diluar sidebar untuk menghilangkan nav
const hamburger = document.querySelector
('#hamburger-menu');
const sb = document.querySelector
('#search-button');
const sc = document.querySelector
('#shopping-cart-button');

document.addEventListener('click', function(e) {
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
    if(!sb.contains(e.target) && !searchform.contains(e.target)) {
        searchform.classList.remove('active');
    }
    if(!sc.contains(e.target) && !shoppingcart.contains(e.target)) {
        shoppingcart.classList.remove('active');
    }
});

// // modal box
const ItemDetailModal = document.querySelector('#item-detail-modal');
const ItemDetailButtons = document.querySelectorAll('.item-detail-button');

// isi modal (PAKAI CLASS YANG SAMA)
const modalTitle = ItemDetailModal.querySelector('h3');
const modalImg = ItemDetailModal.querySelector('img');
const modalPrice = ItemDetailModal.querySelector('.product-price');

ItemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();

    // ambil product-card terdekat (INI KUNCINYA)
    const productCard = btn.closest('.product-card');

    // ambil data SESUAI STRUKTUR HTML KAMU
    const title = productCard.querySelector('.product-content h3').innerText;
    const img = productCard.querySelector('.product-image img').src;
    const price = productCard.querySelector('.product-price').innerHTML;

    // masukkan ke modal
    modalTitle.innerText = title;
    modalImg.src = img;
    modalPrice.innerHTML = price;

    // tampilkan modal
    ItemDetailModal.style.display = 'flex';
  };
});

// tombol close
document.querySelector('.close-icon').onclick = (e) => {
  e.preventDefault();
  ItemDetailModal.style.display = 'none';
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === ItemDetailModal) {
    ItemDetailModal.style.display = 'none';
  }
};

