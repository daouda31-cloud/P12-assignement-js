const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
   afficheLesProduits(products)


  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

  function afficheLesProduits(produits) {
    // je vais chercher ma section dans le document : 
    let article = document.getElementById("productsContainer")
    article.innerHTML = ""

    // Pour chacun des produits de mon tableau :
    produits.forEach(produit => {
        // je construit le petit bout de template
       let template= ` <article class="product-card">
          <a href="product.html?id=${produit.id}" class="product-link">
            <div class="product-image">
              <img src="${produit.thumbnail}"all="${produit.thumbnail}">

            </div>
            <div class="product-info">
              <p class="product-brand">${produit.band}</p>
              <h3>${produit.title}</h3>
              <p class="product-description">${produit.descriptin}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating">${produit.rating}<i class="fa-solid fa-star" aria-hidden="true"></i>${produit.rating} 2,83</span>
                <span class="product-stock">${produit.stock}5 en stock</span>
              </div>
              <p class="product-price">${produit.price}199,99 €</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris"${produit.favoris}>
              <i class="fa-regular fa-heart" aria-hidden="true">${produit.regular}</i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true">${produit.solid}</i>
            </button>
          </div>
        </article>`
        // je l'ajoute a ma section

        article.innerHTML += template
    })

}
});






























//`<article class="product-card">
  //<div class="product-image">
    //<img src="${produit.thumbnail}" alt="">
  //</div>
 // <div class="product-info">${produit.info}
    //<h3>${produit.title}</h3>
    //<p class="product-description">${produit.description}</p>
  //</div>
//</article>`