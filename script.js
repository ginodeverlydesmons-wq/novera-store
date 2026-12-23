const products=[
{id:1,name:"Pulse Wireless",cat:"tech",label:"TECHNOLOGIE",price:49.90,tag:"GS EDIT",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",desc:"Un accessoire audio au design épuré. Fiche et caractéristiques à confirmer avant toute mise en vente."},
{id:2,name:"Studio Timepiece",cat:"lifestyle",label:"LIFESTYLE",price:89,tag:"ESSENTIAL",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",desc:"Une silhouette minimaliste pour compléter un style quotidien. Produit de démonstration."},
{id:3,name:"Everyday Carry",cat:"lifestyle",label:"ACCESSOIRES",price:34.90,tag:"NEW FIND",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",desc:"Un accessoire pensé pour accompagner les déplacements. Détails à vérifier auprès d'un fournisseur."},
{id:4,name:"Minimal Desk Lamp",cat:"home",label:"MAISON",price:59,tag:"GS EDIT",img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",desc:"Une pièce d'ambiance pour un espace de travail ou de vie. Produit de démonstration."},
{id:5,name:"Sound On Ear",cat:"tech",label:"TECHNOLOGIE",price:69.90,tag:"POPULAR",img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85",desc:"Un visuel d'inspiration audio. Les spécifications et la compatibilité restent à confirmer."},
{id:6,name:"Object No. 01",cat:"home",label:"MAISON",price:29.90,tag:"NEW FIND",img:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",desc:"Un objet décoratif pour une atmosphère sobre. Produit de démonstration."},
{id:7,name:"Urban Companion",cat:"lifestyle",label:"LIFESTYLE",price:44.90,tag:"GS EDIT",img:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=85",desc:"Un accessoire lifestyle au caractère intemporel. Informations commerciales à confirmer."},
{id:8,name:"Smart Living",cat:"tech",label:"TECHNOLOGIE",price:39.90,tag:"DISCOVERY",img:"https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=85",desc:"Une idée autour des objets connectés. Aucun modèle réel n'est proposé à la vente dans cette démo."}
];
const $=s=>document.querySelector(s),grid=$("#productGrid"),toast=$("#toast");
const money=n=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
const safeRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let cart=safeRead("gs-cart",[]).filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0).map(x=>({...products.find(p=>p.id===x.id),qty:Math.min(x.qty,99)}));
let favs=new Set(safeRead("gs-favs",[]).filter(id=>products.some(p=>p.id===id))),filter="all",sort="featured";
function persist(){try{localStorage.setItem("gs-cart",JSON.stringify(cart));localStorage.setItem("gs-favs",JSON.stringify([...favs]))}catch{}}
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2300)}
function updateCounts(){$("#favCount").textContent=favs.size;$("#cartCount").textContent=cart.reduce((n,p)=>n+p.qty,0)}
function visibleProducts(){let list=products.filter(p=>(filter==="all"||p.cat===filter)&&(!searchTerm||p.name.toLowerCase().includes(searchTerm)||p.label.toLowerCase().includes(searchTerm)));if(sort==="price-asc")list.sort((a,b)=>a.price-b.price);if(sort==="price-desc")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));return list}
let searchTerm="";
function render(){const list=visibleProducts();grid.innerHTML=list.map(p=>`<article class="product"><div class="product-photo" data-view="${p.id}" tabindex="0" role="button" aria-label="Voir ${p.name}"><img src="${p.img}" alt="Visuel de démonstration : ${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="heart ${favs.has(p.id)?"active":""}" data-fav="${p.id}" aria-label="${favs.has(p.id)?"Retirer":"Ajouter"} ${p.name} des favoris">${favs.has(p.id)?"♥":"♡"}</button><button class="quick-trigger" data-view="${p.id}">APERÇU RAPIDE ↗</button></div><div class="product-info"><small>${p.label}</small><h3>${p.name}</h3><div class="product-bottom"><b>${money(p.price)}</b><button class="add" data-add="${p.id}">Ajouter +</button></div></div></article>`).join("")||'<p class="empty">Aucun résultat. Essayez un autre terme.</p>';$("#resultsCount").textContent=list.length+" article"+(list.length>1?"s":"")+" dans la sélection";updateCounts()}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const line=cart.find(x=>x.id===id);line?line.qty=Math.min(99,line.qty+1):cart.push({...p,qty:1});persist();updateCounts();notify(p.name+" ajouté au panier")}
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]"),fav=e.target.closest("[data-fav]"),view=e.target.closest("[data-view]");if(add){e.stopPropagation();addToCart(+add.dataset.add)}if(fav){e.stopPropagation();const id=+fav.dataset.fav;favs.has(id)?favs.delete(id):favs.add(id);persist();render();notify(favs.has(id)?"Ajouté aux favoris":"Retiré des favoris")}if(view&&!fav&&!add)showQuick(+view.dataset.view)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-view]")){e.preventDefault();showQuick(+e.target.dataset.view)}});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));filter=b.dataset.filter;render()}));
document.querySelectorAll("[data-jump-filter]").forEach(a=>a.addEventListener("click",()=>{filter=a.dataset.jumpFilter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));render()}));
$("#sortSelect").addEventListener("change",e=>{sort=e.target.value;render()});
const drawer=$("#drawer"),back=$("#backdrop");
function openDrawer(mode="cart"){drawer.dataset.mode=mode;drawer.classList.add("open");back.classList.add("open");drawer.setAttribute("aria-hidden","false");document.body.classList.add("locked");$("#drawerTitle").textContent=mode==="fav"?"Vos favoris":"Votre panier";$("#drawerEyebrow").textContent=mode==="fav"?"YOUR SAVED FINDS":"YOUR GS EDIT";$("#drawerBottom").style.display=mode==="fav"?"none":"block";renderDrawer()}
function closeDrawer(){drawer.classList.remove("open");back.classList.remove("open");drawer.setAttribute("aria-hidden","true");document.body.classList.remove("locked")}
function renderDrawer(){const mode=drawer.dataset.mode||"cart",items=mode==="fav"?products.filter(p=>favs.has(p.id)):cart;$("#drawerItems").innerHTML=items.length?items.map(p=>`<div class="drawer-item"><img src="${p.img}" alt=""><div class="drawer-item-main"><b>${p.name}</b><p>${money(p.price)}${mode==="cart"?" · "+money(p.price*p.qty):""}</p>${mode==="cart"?`<div class="qty-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Diminuer la quantité">−</button><span>${p.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Augmenter la quantité">+</button></div><button data-remove="${p.id}">Retirer</button>`:`<button data-fav-add="${p.id}">Ajouter au panier</button><button data-fav-remove="${p.id}">Retirer des favoris</button>`}</div></div>`).join(""):'<p class="empty">'+(mode==="fav"?"Vous n'avez pas encore enregistré de favoris.":"Votre panier est encore vide.")+'</p>';$("#drawerTotal").textContent=money(cart.reduce((n,p)=>n+p.price*p.qty,0));updateCounts()}
$("#drawerItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]"),a=e.target.closest("[data-fav-add]"),f=e.target.closest("[data-fav-remove]");if(q){const p=cart.find(x=>x.id===+q.dataset.qty);if(p)p.qty=Math.max(1,Math.min(99,p.qty+(+q.dataset.delta)));persist();renderDrawer()}if(r){cart=cart.filter(p=>p.id!==+r.dataset.remove);persist();renderDrawer()}if(a){addToCart(+a.dataset.favAdd);renderDrawer()}if(f){favs.delete(+f.dataset.favRemove);persist();renderDrawer();notify("Favori retiré")}});
$("#cartBtn").onclick=()=>openDrawer("cart");$("#favBtn").onclick=()=>openDrawer("fav");$("#closeDrawer").onclick=closeDrawer;back.onclick=closeDrawer;
$("#checkoutBtn").onclick=()=>notify("Le paiement sera disponible après la configuration de la boutique.");
const modalBack=$("#modalBackdrop"),quick=$("#quickView");
function showQuick(id){const p=products.find(x=>x.id===id);if(!p)return;$("#quickContent").innerHTML=`<div class="quick-layout"><img src="${p.img}" alt="Visuel de démonstration : ${p.name}"><div><p class="eyebrow">${p.label} / ${p.tag}</p><h2 id="quickTitle">${p.name}</h2><p>${p.desc}</p><div class="quick-price">${money(p.price)}</div><button class="primary" id="quickAdd">Ajouter au panier <span>↗</span></button><p class="demo-note">Fiche de démonstration — détails à confirmer.</p></div></div>` ;modalBack.hidden=false;modalBack.classList.add("open");quick.classList.add("open");quick.setAttribute("aria-hidden","false");document.body.classList.add("locked");$("#quickAdd").onclick=()=>{addToCart(id);closeQuick()};$("#closeQuick").focus()}
function closeQuick(){quick.classList.remove("open");modalBack.classList.remove("open");quick.setAttribute("aria-hidden","true");document.body.classList.remove("locked");setTimeout(()=>modalBack.hidden=true,250)}
$("#closeQuick").onclick=closeQuick;modalBack.onclick=closeQuick;
const searchPanel=$("#searchPanel"),searchInput=$("#searchInput");
function openSearch(){searchPanel.classList.add("open");searchPanel.setAttribute("aria-hidden","false");document.body.classList.add("locked");searchInput.focus()}
function closeSearch(){searchPanel.classList.remove("open");searchPanel.setAttribute("aria-hidden","true");document.body.classList.remove("locked")}
$("#searchBtn").onclick=openSearch;$("#closeSearch").onclick=closeSearch;
searchInput.addEventListener("keydown",e=>{if(e.key==="Enter"){searchTerm=searchInput.value.trim().toLowerCase();filter="all";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));render();closeSearch();$("#selection").scrollIntoView({behavior:"smooth"})}});
const menu=$("#menuBtn"),mobile=$("#mobileNav");menu.onclick=()=>{const open=mobile.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu")};mobile.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mobile.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawer();closeQuick();closeSearch();mobile.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;$("#scrollProgress").style.width=(max>0?window.scrollY/max*100:0)+"%"},{passive:true});
render();renderDrawer();


/* Installation de GLOBAL SUPPLY comme application (PWA) */
let deferredInstallPrompt = null;
const installButtons = [document.querySelector("#installBtn"), document.querySelector("#installBtnMobile")].filter(Boolean);
let installHelpTimer;
function showInstallHelp(){
  notify(/iphone|ipad|ipod/i.test(navigator.userAgent)
    ? "Sur iPhone : touche Partager, puis « Sur l’écran d’accueil »."
    : "Sur Android : ouvre le menu ⋮ du navigateur puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».");
}
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  notify("GLOBAL SUPPLY est installée !");
});
installButtons.forEach(button => button.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice && choice.outcome === "accepted") notify("Installation lancée !");
    deferredInstallPrompt = null;
  } else {
    showInstallHelp();
  }
}));
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
