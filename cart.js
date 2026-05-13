// Carrito de Compras - Lógica Principal
class ShoppingCart {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.products = {
            'dior-sauvage': { name: 'Dior Sauvage', price: 89.99, brand: 'Dior' },
            'dior-bleu': { name: 'Dior Bleu', price: 79.99, brand: 'Dior' },
            'dior-hypnotic': { name: 'Hypnotic Poison', price: 84.99, brand: 'Dior' },
            'chanel-5': { name: 'Chanel Nº 5', price: 99.99, brand: 'Chanel' },
            'chanel-coco': { name: 'Coco Chanel', price: 94.99, brand: 'Chanel' },
            'chanel-chance': { name: 'Chance Chanel', price: 89.99, brand: 'Chanel' },
            'victoria-bare': { name: 'Very Sexy Now', price: 59.99, brand: 'Victoria Secret' },
            'victoria-amber': { name: 'Amber Romance', price: 54.99, brand: 'Victoria Secret' },
            'yara-essence': { name: 'Essence', price: 69.99, brand: 'Yara' },
            'yara-royal': { name: 'Royal Yara', price: 79.99, brand: 'Yara' }
        };
        this.init();
    }

    init() {
        this.updateCartCount();
        this.setupCartIcon();
        this.setupAddToCartButtons();
    }

    addToCart(productId, quantity = 1) {
        const product = this.products[productId];
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                brand: product.brand,
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification(`${product.name} añadido al carrito`);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
        this.updateCartCount();
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    getTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartCount() {
        const countElement = document.querySelector('.cart-count');
        if (countElement) {
            const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            countElement.textContent = count;
        }
    }

    setupCartIcon() {
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', (e) => {
                e.preventDefault();
                this.openCartModal();
            });
        }
    }

    setupAddToCartButtons() {
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = button.dataset.productId;
                const quantity = parseInt(button.dataset.quantity || 1);
                this.addToCart(productId, quantity);
            });
        });
    }

    openCartModal() {
        let modal = document.getElementById('cartModal');
        
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'cartModal';
            modal.className = 'modal';
            document.body.appendChild(modal);
        }

        let content = '<div class="modal-content cart-modal-content">';
        content += '<span class="close">&times;</span>';
        content += '<h2>Tu Carrito de Compras</h2>';

        if (this.cart.length === 0) {
            content += '<p class="empty-cart">Tu carrito está vacío</p>';
            content += '<a href="index.html" class="shop-btn">Continuar Comprando</a>';
        } else {
            content += '<div class="cart-items">';
            this.cart.forEach(item => {
                content += `
                    <div class="cart-item">
                        <div class="item-info">
                            <h4>${item.name}</h4>
                            <p class="brand">${item.brand}</p>
                            <p class="price">$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="item-quantity">
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <input type="number" min="1" value="${item.quantity}" onchange="cart.updateQuantity('${item.id}', this.value)">
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                        <div class="item-total">
                            <p>$${(item.price * item.quantity).toFixed(2)}</p>
                            <button class="remove-btn" onclick="cart.removeFromCart('${item.id}'); cart.openCartModal();">Eliminar</button>
                        </div>
                    </div>
                `;
            });
            content += '</div>';

            content += `
                <div class="cart-summary">
                    <p class="cart-total">Total: <strong>$${this.getTotal().toFixed(2)}</strong></p>
                    <a href="carrito.html" class="shop-btn">Ver Carrito Completo</a>
                    <button class="checkout-btn" onclick="cart.checkout()">Proceder al Pago</button>
                </div>
            `;
        }

        content += '</div>';
        modal.innerHTML = content;
        modal.style.display = 'block';

        const closeBtn = modal.querySelector('.close');
        closeBtn.onclick = () => modal.style.display = 'none';
        window.onclick = (e) => {
            if (e.target === modal) modal.style.display = 'none';
        };
    }

    showNotification(message) {
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            document.body.appendChild(notification);
        }
        notification.textContent = message;
        notification.classList.add('show');
        setTimeout(() => notification.classList.remove('show'), 2000);
    }

    checkout() {
        alert(`Total de tu compra: $${this.getTotal().toFixed(2)}\n\nProcediendo al pago...`);
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
        document.getElementById('cartModal').style.display = 'none';
    }
}

// Inicializar carrito cuando carga el DOM
document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
});
