let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItemsEle = document.getElementById("cartItems");
const cartCounter = document.getElementById("counter");
const khaliElement = document.getElementById("khali");
const mainTotalEle = document.getElementById("mainTotal");
const checkoutEle = document.getElementById("checkout");
const clearBtn = document.getElementById("clearBtn");

if(cart.length > 0){
    clearBtn.classList.remove("d-none");
}

function deleteItem(idx){
    cart.splice(idx, 1);
    saveCart(); // done
    displayCart();
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function clearCart(ele){
    cart = [];
    saveCart();
    displayCart();

    ele.classList.add("d-none");
}

function updateQuantity(idx, value){
    let newQuantity = cart[idx].quantity + value;

    if(newQuantity <= 0){
        deleteItem(idx);
    } else {
        cart[idx].quantity = newQuantity;
        saveCart();
        displayCart();
    }
}

function displayCart(){
    let mainTotal = 0;
    cartCounter.innerHTML = cart.length;
    cartItemsEle.innerHTML = "";

    if(cart.length <= 0){
        khaliElement.classList.remove("d-none");
        cartItemsEle.innerHTML = "";
        cartCounter.innerHTML = cart.length;
        checkoutEle.classList.add("d-none")
        return;
    }

    checkoutEle.classList.remove("d-none")

    cart.forEach((item, idx) => {
        let subTotal = item.quantity * item.price;
        mainTotal += subTotal;

        cartItemsEle.innerHTML += `
            <div>
                <div class="row gy-4 align-items-center border-bottom border-1 py-3">
                    <div class="col-lg-2 col-4">
                        <div>
                            <img src="${item.image}" alt="${item.name}" class="img-fluid rounded-3 cart-img">
                        </div>
                    </div>
                    <div class="col-lg-4 col-8">
                        <div>
                            <h4>${item.name}</h4>
                            <p class="fs-5">${item.description}</p>
                        </div>
                    </div>
                    <div class="col-lg-2 col-4">
                        <div class="d-flex gap-2">
                            <button class="btn btn-primary" onclick="updateQuantity(${idx}, -1)"> - </button>
                            <input type="text" class="w-25 form-control text-center" value="${item.quantity}" readonly>
                            <button class="btn btn-primary" onclick="updateQuantity(${idx}, 1)"> + </button>
                        </div>
                    </div>
                    <div class="col-lg-2 col-4">
                        <div>
                            <h5 class="text-center">$${item.price}</h5>
                        </div>
                    </div>
                    <div class="col-lg-2 col-4">
                        <div class="d-flex justify-content-between align-items-center">
                            <h5 class="text-danger text-center">$${subTotal}</h5>

                            <button class="btn btn-danger" onclick="deleteItem(${idx})">
                                <i class="ri-delete-bin-line"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `
    });

    mainTotalEle.innerHTML = `<strong> $${mainTotal} </strong>`;
}

displayCart();