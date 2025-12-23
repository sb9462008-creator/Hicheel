        class User {
            constructor(id, name, email, age) {
                this.id = id;
                this.name = name;
                this.email = email;
                this.age = age;
                this.cart = [];
            }
            
            addToCart(product) {
                this.cart.push(product);
                logConsole(` "${product.name}" сагсанд нэмэгдлээ`);
                updateUI();
            }
            
            removeFromCart(productId) {
                const index = this.cart.findIndex(p => p.id === productId);
                if (index > -1) {
                    const productName = this.cart[index].name;
                    this.cart.splice(index, 1);
                    logConsole(` "${productName}" сагснаас устгагдлаа`);
                    updateUI();
                } else {
                    logConsole(` Бүтээгдэхүүн олдсонгүй`);
                }
            }
        
            getInfo() {
                return {
                    id: this.id,
                    name: this.name,
                    email: this.email,
                    age: this.age,
                    cartItems: this.cart.length
                };
            }
        }
        class Product {
            constructor(id, name, price, category) {
                this.id = id;
                this.name = name;
                this.price = price;
                this.category = category;
            }
            
            getDetails() {
                return `${this.name} (${this.category}) - ${this.price}₮`;
            }
        }
        const products = [
            new Product(1, 'notebook', 2500000, 'Электроник'),
            new Product(2, 'setup', 5000000, 'Үйлчилгээ'),
            new Product(3, 'mouse', 200000, 'Электроник'),
            new Product(4, 'Дэвтэр', 5000, 'Стационар'),
            new Product(5, 'pad', 100000, 'Стационар'),
            new Product(6, 'Монитор', 800000, 'Электроник')
        ];
        
        const user1 = new User(1, 'Батзориг', 'batzoriig@example.com', 25);
        const consoleLog = [];
        function logConsole(message) {
            consoleLog.push(message);
            const consoleEl = document.getElementById('console');
            consoleEl.innerHTML = consoleLog.map(msg => `<p>${msg}</p>`).join('');
            consoleEl.scrollTop = consoleEl.scrollHeight;
        }
        function updateUI() {
            const userInfo = user1.getInfo();
            document.getElementById('userInfo').innerHTML = `
                <p><span class="label">Дугаар:</span> ${userInfo.id}</p>
                <p><span class="label">Нэр:</span> ${userInfo.name}</p>
                <p><span class="label">Имэйл:</span> ${userInfo.email}</p>
                <p><span class="label">Нас:</span> ${userInfo.age}</p>
                <p><span class="label">Сагсан дахь бүтээгдэхүүн:</span> ${userInfo.cartItems}</p>
            `;
            const cartContainer = document.getElementById('cartItems');
            if (user1.cart.length === 0) {
                cartContainer.innerHTML = '<div class="empty-message">Сагс хоосон байна</div>';
            } else {
                cartContainer.innerHTML = user1.cart.map(product => `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <h4>${product.name}</h4>
                            <p>${product.category}</p>
                        </div>
                        <div style="text-align: right;">
                            <div class="product-price">${product.price.toLocaleString()}₮</div>
                            <button class="btn-remove" onclick="removeProduct(${product.id})">Устгах</button>
                        </div>
                    </div>
                `).join('');
            }
            const total = user1.cart.reduce((sum, p) => sum + p.price, 0);
            document.getElementById('totalPrice').textContent = total.toLocaleString() + '₮';
        }
        function addProduct(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                user1.addToCart(product);
            }
        }
        function removeProduct(productId) {
            user1.removeFromCart(productId);
        }
        function clearCart() {
            user1.cart = [];
            logConsole(' Сагс бүрэн цэвэрлэгдлээ');
            updateUI();
        }
        function init() {
            document.getElementById('productsList').innerHTML = products.map(product => `
                <div class="product-item">
                    <div class="product-info">
                        <h4>${product.name}</h4>
                        <p>${product.category}</p>
                    </div>
                    <div style="text-align: right;">
                        <div class="product-price">${product.price.toLocaleString()}₮</div>
                        <button class="btn-add" onclick="addProduct(${product.id})">Нэмэх</button>
                    </div>
                </div>
            `).join('');
            
            logConsole(' Системийг сайтар ашигласны төлөө баярлалаа!');
            updateUI();
        }
        init();