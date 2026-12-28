
//let div = document.querySelector("#reveal-gift")
//let h1 = document.querySelector("#gift")
//let btn = document.querySelector("#btn")

//function revealGift(event){
//    console.log((event));
//    console.log("type" , event.type);
//     console.log("target" , event.target);
//      console.log("currentTarget" , event.currentTarget);
//    h1.classList.toggle("hidden")
//    h1.classList.add("visible")
//}
//btn.addEventListener('click' , function(){
//    console.log("hello");
//    
//} )

//div.addEventListener('click' , revealGift)



//let counter = 0
//
//function fun1(e){
//   if(counter < 3){
//      console.log(e);
//     counter++;
//}else{
//btn.removeEventListener('click' , fun1)
//}
//}
//
//btn.addEventListener('click' , fun1)

//btn.addEventListener('click' , (e)=>{
//  console.log(e);
//  console.log(e.key);
//  console.log(e.clintX);
//  console.log(e.clintY);
//  
//})



//btn.removeEventListener('click' , fun1)

//let outter = document.querySelector("#outter")
//let inner = document.querySelector("#inner")
//let btn2 = document.querySelector("#btn2")
//let body = document.querySelector("body")
//
//body.addEventListener('click' , (e) =>{
//      e.stopPropagation()
//    console.log("body");
//})
//
//outter.addEventListener('click' , (e) =>{
//    e.stopPropagation()
//    console.log("Outter");
//})
//
//inner.addEventListener('click' , (e) =>{
//      e.stopPropagation()
//    console.log("inner");
//})
//
//btn2.addEventListener('click' , (e) =>{
//      e.stopPropagation()
//    console.log("btn2");
//})


let products = [
    {
        id : "1",
        name: "Iphone 20",
        price: 123423,
        imgUrl : "https://m.media-amazon.com/images/I/71PvCbPVCEL._SX679_.jpg"
    },
    {
        id : "2",
        name: "Galaxy S25 Ultra 5G AI Smartphone ",
        price: 5674,
        imgUrl : "https://m.media-amazon.com/images/I/71tIx7PbJSL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        id : "3",
        name: " Redmi Note 17 Pro 5G ",
        price: 57768,
        imgUrl : "https://m.media-amazon.com/images/I/71qxIwmnLsL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        id : "4",
        name: "OPPO k14x 5g (Ice Blue)",
        price: 5643,
        imgUrl : "https://m.media-amazon.com/images/I/51EbhPNT1QL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        id : "5",
        name: "vivo T5 Lite 44W 5G 4GB+64GB (Twilight Shadow)",
        price: 564321,
        imgUrl : "https://m.media-amazon.com/images/I/612qmLOgkAL._AC_UY327_FMwebp_QL65_.jpg"
    }
]


let productList = document.querySelector("#product-list")

products.forEach((product) => {
    const card = document.createElement("div")
    card.classList.add("singleProduct")
card.dataset.productId = product.id
const dltbtn = document.createElement("button")
const addToCart = document.createElement("button")
dltbtn.textContent = "remove product btn"
addToCart.textContent = "Add To Cart"

//dltbtn.addEventListener("click" , (e) => {
// card.remove()    
//})

       card.innerHTML = `<div>
               <img src=${product.imgUrl} alt="">
           </div>
           <div class="productDetails">
               <p>${product.name}</p>
               <p>${product.price}</p>
           </div>`

          card.append(dltbtn)
           card.append(addToCart)
           productList.append(card)
})

productList.addEventListener("click" , (e) =>{
    e.stopPropagation();
    const dltbtn = e.target;
   // console.log(dltbtn.parentElement);
   // console.log(dltbtn.tagName);
   // console.log(dltbtn.textContent);
   //// if(e.target.tagName === "BUTTON"){
   //     e.target.parentElement.remove()
   // } 

   //console.log(dltbtn.parentElement.dataset.productId);
   
  if(dltbtn.textContent === "remove product" && dltbtn.tagName === "BUTTON"){
   // dltbtn.parentElement.remove()
dltbtn.closest(".singleProduct").remove()
} 

})

