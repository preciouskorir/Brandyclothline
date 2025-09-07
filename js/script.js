document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('product-gallery');
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeModal = document.getElementById('close-modal');

    // Add your images here
    const products = [
        { id: 1, name: 'Design 1', image: 'img/img1.jpg' },
        { id: 2, name: 'Design 2', image: 'img/img2.jpg' },
        { id: 3, name: 'Design 3', image: 'img/img3.jpg' },
        { id: 4, name: 'Design 4', image: 'img/img4.jpg' },
        { id: 5, name: 'Design 5', image: 'img/img5.jpg' },
        // Add more as needed up to img20.jpg
    ];

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="overlay">
                <h3>${product.name}</h3>
                <button onclick="share('${product.name}')">Share</button>
            </div>
        `;
        gallery.appendChild(card);
    });

    closeModal.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', e => { if(e.target===modal) modal.classList.remove('show'); });
});

// Social Share
function share(productName){
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this ${productName} at Brandy Clothline!`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}
