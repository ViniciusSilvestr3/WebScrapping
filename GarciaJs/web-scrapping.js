// Site utilizado: https://www.nuuvem.com/br-pt/catalog

let catalog = document.querySelectorAll(".game-card__content");
let catalogArray = [];

//Versão com metodo
catalog.forEach((item) => {
  catalogArray.push(item.innerText.replace(/\n/g, " | "));  
})
  
console.log(catalogArray);

//Versão com for 

for(let i = 0; i < catalog.length; i++) {
  catalogArray.push(catalog[i].innerText.replace(/\n/g, " | "));
}
console.log(catalogArray); 