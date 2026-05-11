// script.js
const products = [
    { id: 1, name: "Klasik Siyah Soket", desc: "12'li Ekonomik Paket Kadın ", price: "500 TL", img: "img/1.jpeg" },
    { id: 2, name: "Siyah Bilek Model (kadın)", desc: "Pamuklu yumuşak doku 12'li Ekonomik Paket", price: "500 TL", img: "img/2.jpeg" },
    { id: 3, name: "Çizgili Spor Model", desc: "Hareketli yaşam için ideal 12'li Ekonomik Paket", price: "500 TL", img: "img/3.jpeg" },
    { id: 4, name: "Beyaz Bilek Çorap", desc: "12'li Ekonomik Paket Erkek", price: "500 TL", img: "img/4.jpeg" },
    { id: 5, name: "Siyah Bilek Çorap (erkek)", desc: "Klasik ve konforlu 12'li erkek", price: "500 TL", img: "img/5.jpeg" },
    { id: 6, name: "Beyaz Babet Çorap (erkek)", desc: "12'li Ekonomik Paket Erkek ", price: "500 TL", img: "img/6.jpeg" },
    { id: 7, name: "Siyah Babet Çorap", desc: "12'li Ekonomik Paket Erkek Ayakkabı içinde görünmez ", price: "500 TL", img: "img/7.jpeg" },
    { id: 8, name: "Beyaz Bilek Çorap(kadın)", desc: " 12'li Ekonomik Paket Dayanıklı ve uzun ömürlü", price: "500 TL", img: "img/8.jpeg" },
    { id: 9, name: "Yazlık İnce Seri", desc: " 12'li Ekonomik PaketNefes alan özel örgü", price: "500 TL", img: "img/9,5.jpeg" },
    { id: 10, name: "Premium Karma Set", desc: "Özel seçki koleksiyonu 12'li Ekonomik Paket", price: "500 TL", img: "img/10.jpeg" }
];
const productList = document.getElementById('product-list');

const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImage');
const modalName = document.getElementById('modalName');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalWA = document.getElementById('modalWhatsApp');
const closeModal = document.querySelector('.close-modal');

function loadProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
const productCard = `
    <div class="product-card" onclick="openProductModal(${product.id})"> 
       <div class="product-image-container">
           <img src="${product.img}" alt="${product.name}">
       </div>
       <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p> <span class="price">${product.price}</span>
            <div class="buy-btn">İncele</div>
        </div>
    </div>
`;
        productList.innerHTML += productCard;
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        modalImg.src = product.img;
        modalName.innerText = product.name;
        modalDesc.innerText = product.desc; 
        modalPrice.innerText = product.price;
        
        const message = `Merhaba, Burak Bey. "${product.name}" (${product.price}) sipariş vermek istiyorum.`;
        modalWA.href = `https://wa.me/905365049655?text=${encodeURIComponent(message)}`;
        
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; 
    }
}

closeModal.onclick = function() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

window.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setTimeout(() => {
        if(document.getElementById('intro-overlay')) {
             document.getElementById('intro-overlay').style.display = 'none';
        }
        document.body.style.overflow = "auto";
    }, 3500);
});