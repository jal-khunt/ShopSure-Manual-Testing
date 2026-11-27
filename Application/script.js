const PRODUCTS = [
 {id:1,name:"Everyday Headphones",category:"Tech",price:2499,icon:"🎧",desc:"Comfortable wireless listening for daily routines."},
 {id:2,name:"Desk Lamp",category:"Home",price:1799,icon:"💡",desc:"A warm, focused glow for your workspace."},
 {id:3,name:"Canvas Tote",category:"Accessories",price:599,icon:"👜",desc:"A reusable carry-all with a simple design."},
 {id:4,name:"Insulated Bottle",category:"Wellness",price:899,icon:"🧴",desc:"Keep your favourite drink close throughout the day."},
 {id:5,name:"Bluetooth Speaker",category:"Tech",price:3299,icon:"🔊",desc:"Compact sound for your room or travels."},
 {id:6,name:"Ceramic Planter",category:"Home",price:749,icon:"🪴",desc:"A minimal home for a little greenery."},
 {id:7,name:"Classic Watch",category:"Accessories",price:2199,icon:"⌚",desc:"An understated everyday timepiece."},
 {id:8,name:"Yoga Mat",category:"Wellness",price:1299,icon:"🧘",desc:"A supportive surface for daily movement."},
 {id:9,name:"Wireless Mouse",category:"Tech",price:999,icon:"🖱️",desc:"A precise and comfortable desk companion."},
 {id:10,name:"Table Organiser",category:"Home",price:649,icon:"🗂️",desc:"Keep small essentials neatly in place."},
 {id:11,name:"Sling Bag",category:"Accessories",price:1499,icon:"🎒",desc:"A compact bag for hands-free days."},
 {id:12,name:"Wellness Journal",category:"Wellness",price:399,icon:"📔",desc:"A little space to reflect and plan."}
];
const $ = s => document.querySelector(s);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let cart = read("shopsure_cart", []);
let users = read("shopsure_users", []);
let currentUser = read("shopsure_current_user", null);
let lastOrder = null;

function saveCart(){ localStorage.setItem("shopsure_cart", JSON.stringify(cart)); updateCartCount(); }
function updateCartCount(){ $("#cart-count").textContent = cart.reduce((sum,x)=>sum+x.qty,0); }
function showView(name){
 document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
 const target = $("#"+name+"-view"); if(target) target.classList.remove("hidden");
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 if(name==="cart") renderCart(); if(name==="checkout") renderCheckout();
 window.scrollTo(0,0);
}
function renderProducts(){
 let list = [...PRODUCTS], q=$("#search").value.trim().toLowerCase(), cat=$("#category").value, sort=$("#sort").value;
 if(q) list=list.filter(p=>(p.name+" "+p.desc+" "+p.category).toLowerCase().includes(q));
 if(cat!=="all") list=list.filter(p=>p.category===cat);
 if(sort==="low") list.sort((a,b)=>a.price-b.price); if(sort==="high") list.sort((a,b)=>b.price-a.price);
 $("#product-count").textContent = `${list.length} items`;
 $("#products").innerHTML = list.map(p=>`<article class="product-card"><div class="product-visual" aria-hidden="true">${p.icon}</div><div class="product-info"><small class="eyebrow">${p.category}</small><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><strong>${money(p.price)}</strong><button class="small-btn" data-add="${p.id}">Add to cart</button></div></div></article>`).join("");
 $("#empty-products").classList.toggle("hidden",list.length!==0);
}
function renderCart(){
 if(!cart.length){$("#cart-content").innerHTML='<div class="panel empty">Your cart is empty.<br><br><button class="primary" data-view="shop">Browse products</button></div>';return;}
 let subtotal=0;
 const rows=cart.map(item=>{const p=PRODUCTS.find(x=>x.id===item.id); if(!p)return ""; subtotal+=p.price*item.qty; return `<div class="cart-row"><div class="cart-thumb">${p.icon}</div><div><strong>${p.name}</strong><div class="muted">${money(p.price)} each</div><button class="text-button remove" data-remove="${p.id}">Remove</button></div><div class="qty"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div><strong>${money(p.price*item.qty)}</strong></div>`}).join("");
 $("#cart-content").innerHTML=`<div class="panel">${rows}<div class="cart-total"><p class="muted">Subtotal</p><strong>${money(subtotal)}</strong><p class="tiny">Shipping and taxes are not included in this demo.</p><button class="primary full" data-view="checkout">Proceed to checkout</button></div></div>`;
}
function renderCheckout(){
 if(!cart.length){showView("cart");return;}
 const subtotal=cart.reduce((s,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0)},0);
 $("#checkout-summary").innerHTML=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return p?`<div class="summary-line"><span>${p.name} × ${i.qty}</span><span>${money(p.price*i.qty)}</span></div>`:""}).join("")+`<div class="summary-line total"><span>Total</span><span>${money(subtotal)}</span></div>`;
}
function message(text){const el=$("#auth-status");el.textContent=text;el.classList.remove("hidden");}
$("#browse-products").addEventListener("click",()=>document.querySelector("#products").scrollIntoView({behavior:"smooth"}));
$("#search").addEventListener("input",renderProducts);$("#category").addEventListener("change",renderProducts);$("#sort").addEventListener("change",renderProducts);
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]"); if(view){e.preventDefault();showView(view.dataset.view);return;}
 const add=e.target.closest("[data-add]"); if(add){const id=Number(add.dataset.add),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();add.textContent="Added ✓";setTimeout(()=>{if(add.isConnected)add.textContent="Add to cart"},900);return;}
 const qty=e.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);if(item){item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();renderCart();}return;}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));saveCart();renderCart();}
});
$("#register-form").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target),name=String(f.get("name")).trim(),email=String(f.get("email")).trim().toLowerCase(),password=String(f.get("password"));
 if(name.length<2||password.length<8){message("Please enter a valid name and a password of at least 8 characters.");return;}
 if(users.some(u=>u.email===email)){message("An account with this email already exists.");return;}
 users.push({name,email,password});localStorage.setItem("shopsure_users",JSON.stringify(users));message("Registration successful. You can now sign in.");e.target.reset();
});
$("#login-form").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target),email=String(f.get("email")).trim().toLowerCase(),password=String(f.get("password")),user=users.find(u=>u.email===email&&u.password===password);
 if(!user){message("Invalid email or password.");return;}currentUser={name:user.name,email:user.email};localStorage.setItem("shopsure_current_user",JSON.stringify(currentUser));message(`Signed in as ${user.name}.`);e.target.reset();
});
$("#logout").addEventListener("click",()=>{currentUser=null;localStorage.removeItem("shopsure_current_user");message("You have been logged out.");});
$("#checkout-form").addEventListener("submit",e=>{
 e.preventDefault();$("#checkout-error").textContent="";
 if(!cart.length){$("#checkout-error").textContent="Your cart is empty.";return;}
 const f=new FormData(e.target),d=Object.fromEntries(f.entries());
 d.name=d.name.trim();d.email=d.email.trim();d.phone=d.phone.trim();d.address=d.address.trim();d.city=d.city.trim();d.postal=d.postal.trim();
 if(!/^[6-9]\d{9}$/.test(d.phone)){ $("#checkout-error").textContent="Enter a valid 10-digit Indian mobile number.";return;}
 if(!/^\d{6}$/.test(d.postal)){ $("#checkout-error").textContent="Enter a valid 6-digit postal code.";return;}
 if(d.address.length<5){$("#checkout-error").textContent="Address must contain at least 5 characters.";return;}
 const items=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return {name:p.name,price:p.price,qty:i.qty}});
 const total=items.reduce((s,i)=>s+i.price*i.qty,0);
 lastOrder={id:"SS"+Date.now().toString().slice(-8),customer:d,items,total};
 const orders=read("shopsure_orders",[]);orders.push(lastOrder);localStorage.setItem("shopsure_orders",JSON.stringify(orders));
 cart=[];saveCart();$("#order-id").textContent=`Order ID: ${lastOrder.id}`;$("#order-summary").innerHTML=items.map(i=>`<div class="summary-line"><span>${i.name} × ${i.qty}</span><span>${money(i.price*i.qty)}</span></div>`).join("")+`<div class="summary-line total"><span>Total</span><span>${money(total)}</span></div>`;
 e.target.reset();showView("confirmation");
});
renderProducts();updateCartCount();
