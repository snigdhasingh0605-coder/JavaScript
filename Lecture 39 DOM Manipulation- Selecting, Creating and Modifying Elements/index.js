//console.log("hello");

//let h1 = document.getElementById("h1")
//let h1 = document.querySelector("h1")
//let h1 = document.querySelector(".h1")
//let h1 = document.querySelector("#h1")
//console.log(h1);

//let p = document.querySelector("#desc")
//p.textContent =  "<h2>Hello Dostooooo</h2>"
//p.innerHTML = "<h2>Hello Dostooooo</h2>"

//console.log(p.textContent);
//console.log(p.innerHTML);
//console.log(p.innerText);



//console.log(p)
//p.setAttribute("style" , "background-color:pink; font-size:50px")
//
//let btn = document.querySelector("#btn")
//
//btn.setAttribute("disabled" , "true")
//btn.textContent = "Remove"
//let res = p.getAttribute("style")
//
//console.log(res);
//
//p.removeAttribute("style")
//
//p.classList.add("random")
//p.classList.remove("random")
//p.classList.toggle("random")
//
//console.log(p.classList.contains("random"));
//p.style.backgroundColor = "red" //camel case

//p.dataset.hello = "hii"

//let div = document.createElement("div")
//let div2 = document.createElement("div")
//div.textContent = "hello"
//div2.textContent = "div2"
//console.log(div);

let body = document.querySelector("body")
//body.appendChild(div)
//body.appendChild(div2)

//body.append(div,div2)
//body.prepend(div,div2)
//body.append("hello")
//console.log(body);

let products = [
    {
        name: "Iphone 20",
        price: 123423,
        imgUrl : "https://m.media-amazon.com/images/I/71PvCbPVCEL._SX679_.jpg"
    },
    {
        name: "Galaxy S25 Ultra 5G AI Smartphone ",
        price: 5674,
        imgUrl : "https://m.media-amazon.com/images/I/71tIx7PbJSL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        name: " Redmi Note 17 Pro 5G ",
        price: 57768,
        imgUrl : "https://m.media-amazon.com/images/I/71qxIwmnLsL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        name: "OPPO k14x 5g (Ice Blue)",
        price: 5643,
        imgUrl : "https://m.media-amazon.com/images/I/51EbhPNT1QL._AC_UY327_FMwebp_QL65_.jpg"
    },
    {
        name: "vivo T5 Lite 44W 5G 4GB+64GB (Twilight Shadow)",
        price: 564321,
        imgUrl : "https://m.media-amazon.com/images/I/612qmLOgkAL._AC_UY327_FMwebp_QL65_.jpg"
    }
]



//let productList = document.querySelector("#product-list")
//products.forEach((product) => {
//    console.log(product);
//
//})


let productList = document.querySelector("#product-list")

products.forEach((product) => {
    const card = document.createElement("div")
    card.classList.add("singleProduct")


//    const upperDiv = document.createElement("div")
//   const lowerDiv = document.createElement("div")
//   const img = document.createElement("img")
//   img.setAttribute("src" , "https://m.media-amazon.com/images/I/71PvCbPVCEL._SX679_.jpg")
//   upperDiv.append(img)
//   card.append(upperDiv)
//   productList.append(card)

       card.innerHTML = `<div>
               <img src=${product.imgUrl} alt="">
           </div>
           <div class="productDetails">
               <p>${product.name}</p>
               <p>${product.price}</p>
           </div>`

           productList.append(card)
})

let h2 = document.querySelector("h2")

//body.removeChild(h2)// you have to perform on parent

h2.remove() //directly on the element u want to remove

let clone = productList.cloneNode(true);
//body.append(clone)
//console.log(clone);

const item = productList.children

//productList.insertBefore(h2 , item[2]) // for precise positioning

item[2].before(h2)
//item[2].after(h2)
