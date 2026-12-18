const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  afficheLesProduits(products)


  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  // filtre par nom (pendant que le visiteur tape)
  // je recupere la barre de recherche
  let searchProducts = document.getElementById("search-products")
  searchProducts.addEventListener("input", () => {
    let produits = []
    products.forEach(elt => {
      if (elt.title.toLowerCase().includes(searchProducts.value.toLowerCase())) {
        produits.push(elt)
      }
    })
    afficheLesProduits(produits)
  })


// bouton favoris
// mdn et l'ia....
document.addEventListener("click", (bouton) => {
 
  let btnFavori = bouton.target.closest(".favorite-button")


  if (!btnFavori) return;

  
  let faRegular = btnFavori.querySelector(".fa-regular")
 faRegular.classList.toggle("hidden")

  let faSolide = btnFavori.querySelector(".fa-solid")
 faSolide.classList.toggle("hidden")

  let Favori = !faRegular.classList.contains("hidden")
  if (Favori) {
    btnFavori.setAttribute("aria-label", btnFavori.getAttribute("aria-label").replace("Ajouter", "Retirer"))
  } else {
    btnFavori.setAttribute("aria-label", btnFavori.getAttribute("aria-label").replace("Retirer", "Ajouter"))
  }
})



  // les filtres
  // filtre par marque : 

  // je recupere la liste déroulante qui permet de filtrer par marque
  let inputs = document.querySelectorAll(".brand-options input")
  inputs.forEach(input => {
    input.addEventListener("change", () => {
      let produitsfiltrer = selectionneParMarque(data.products, input.value)
      afficheLesProduits(produitsfiltrer)
    })
  })
  // role : trier le tableau de produit en fonction du choix de l'utilisateur
  // parametre : produits,le tableau de produit , et filtre la valeur du champs selectionné
  // retour : le tableau filtré
  function selectionneParMarque(produits, filtre) {
    if (filtre === "Samsung") {
      return produits.filter(p => { return p.brand == "Samsung" })
    } else if (filtre === "Apple") {
      return produits.filter(p => { return p.brand == "Apple" })
    } else if (filtre === "Vivo") {
      return produits.filter(p => { return p.brand == "Vivo" })
    } else if (filtre === "Oppo") {
      return produits.filter(p => { return p.brand == "Oppo" })

    } else if (filtre === "Realme") {
      return produits.filter(p => { return p.brand == "Realme" })
    }
    else {
      return produits
    }
  }

  //les filtres
  // trier les produits
  // choisir un ordre
  // croissant
  let selects = document.querySelectorAll("#sort-products")
  selects.forEach(select => {
    select.addEventListener("change", () => {
      let boutonTrie = trierLesProduits(data.products, select.value)
      afficheLesProduits(boutonTrie)
    })
  })
});

function trierLesProduits(produits, filtre) {
  let produitTrie = [...produits]
  if (filtre === "price-ascending") {
    return produitTrie.sort((a, b) => a.price - b.price);
  } else if (filtre === "price-descending") {
    return produitTrie.sort((a, b) => b.price - a.price);
  } else if (filtre === "rating-ascending") {
    return produitTrie.sort((a, b) => a.rating - b.rating);
  } else if (filtre === "rating-descending") {
    return produitTrie.sort((a, b) => b.rating - a.rating);
  } else if (filtre === "alphabetical") {
    return produitTrie.sort((a, b) => a.title.localeCompare(b.title, "fr"));
  } else {
    return produits;
  }
}
// filtre par prix max
let prixMax = document.getElementById("max-price")
prixMax.addEventListener("input", () => {
  let produits = []
  products.forEach(elt => {
    // est ce que le prix es tplus petit que le prix max
    if (elt.price < prixMax.value) {
      produits.push(elt)
    }
  })
  afficheLesProduits(produits)
})



function afficheLesProduits(produits) {
  // je vais chercher ma section dans le document : 
  let article = document.getElementById("productsContainer")
  article.innerHTML = ""

  // Pour chacun des produits de mon tableau :
  produits.forEach(produit => {
    // je construit le petit bout de template
    let template = ` <article class="product-card">
          <a href="product.html?id=${produit.id}" class="product-link">
            <div class="product-image">
              <img src="${produit.thumbnail}"all="${produit.thumbnail}">

            </div>
            <div class="product-info">
              <p class="product-brand">${produit.band}</p>
              <h3>${produit.title}</h3>
              <p class="product-description">${produit.descriptin}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating">${produit.rating}<i class="fa-solid fa-star" aria-hidden="true"></i>${produit.rating}</span>
                <span class="product-stock">${produit.stock}5 en stock</span>
              </div>
              <p class="product-price">${produit.price} €</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris"${produit.favoris}>
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>`
    // je l'ajoute a ma section

    article.innerHTML += template
  })

}






























//`<article class="product-card">
//<div class="product-image">
//<img src="${produit.thumbnail}" alt="">
//</div>
// <div class="product-info">${produit.info}
//<h3>${produit.title}</h3>
//<p class="product-description">${produit.description}</p>
//</div>
//</article>`