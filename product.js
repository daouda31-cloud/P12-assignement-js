const folderName = "smartphones";
// je recupere les parametres dans l'url
let params = new URLSearchParams(window.location.search);

// je tente de recuperer l'id 
let id = params.get('id')
console.log(id)

// appeller l'api et recuperer les produits
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
 // products = data.products;
   

    // ENSUITE : une fois que j'ai ma data , je filtre pour ne garder que LE produit que je souhaite afficher
    // je prends les produits un par un :
    let products= data.products
    products.forEach(product=>{
        // si toi produit tu as l'id qui m'interesse je t'affiche :
        if( id == product.id){
            // je t'affiche
            console.log(product)
        afficheLeProduit(product)
        }
    })  
})

// role : affiche le détail du produit dans une section qui a l'id 
// parametre : l'objet produit qui m'interesse
//retour: aucun
function afficheLeProduit(produit){
     // j recupere la bonne section dans le document
let x = document.getElementById("telephone")
//  template
 let template= ` <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${produit.thumbnail}"all=""${produit.title}>
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${produit.thumbnail}">
          <img src="${produit.thumbnail}">
          <img src="${produit.thumbnail}">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${produit.brand}Apple</p>
        <h1 id="product-title">${produit.title}iPhone 5s</h1>

        <div class="product-rating" aria-label="Note :${produit.rating} 2,83 sur 5">
          <span>${produit.rating}2,83 / 5</span>
        </div>

        <p class="product-price">${produit.price}199,99&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock ${produit.stock}— 25 disponibles</p>
        <p class="product-short-description">${produit.description}L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">${produit.quantity}Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1"${produit.input}>
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : 121${produit.id}</p>
      </section>`

      x.innerHTML = template

}

