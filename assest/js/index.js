function navi() {
  document.querySelector('.nav').style.display = "block";
}

function navo() {
  document.querySelector('.nav').style.display = "none";
}

function rot() {
  document.getElementById('nav-ico').classList.toggle('rotate');
}

function show(){
  document.getElementById('nav-ico').style.display = 'block';
  document.getElementById('close1').style.display = 'none';
}

function hide(){
  document.getElementById('close1').style.display = 'block';
  document.getElementById('nav-ico').style.display = 'none';
}
function sbuh(){
  document.getElementById('searchbar').style.display="flex";
  document.getElementById('GlassIco').style.display="none";
  document.getElementById('noX').style.display="flex";
}
function sbh(){
  document.getElementById('searchbar').style.display="none";
  document.getElementById('GlassIco').style.display="flex";
  document.getElementById('noX').style.display="none";
}
function goBack() {
  window.location.href="index.html#shop";
  }



// -------------cards-sustem-------------------------
let products = null;

fetch("assest/js/product.JSON")
  .then((response) => response.json())
  .then((data) => {
    products = data;
    addDataToHTML();
  });

let listProduct = document.querySelector(".listProduct");

function addDataToHTML() {
  if (!listProduct) return;

  products.forEach((product) => {
    let newProduct = document.createElement("a");

    newProduct.href = "detail.html?id=" + product.id;

    newProduct.classList.add("item");
    newProduct.innerHTML = `
        <div class="image1">
            <img src="${product.images[0]}" alt="">
        </div>
        <h2 id="h2-1">${product.name}</h2>
        <div class="price1">$ ${product.price}</div>
    `;
    listProduct.appendChild(newProduct);
  });
}



// ---------------product-page-------------------------------
let productList = null;
let currentImageIndex = 0;

fetch("assest/js/product.JSON")
  .then((response) => response.json())
  .then((data) => {
    productList = data;
    showDetails();
  });

function showDetails() {
  let detail = document.querySelector(".main-cont");
  if (!detail) return;

  let productID = new URLSearchParams(window.location.search).get("id");
  let thisProduct = productList.find(p => p.id == productID);

  if (!thisProduct) {
    alert("Product not found");
    window.location.href = "index.html";
    return;
  }

// -------text --------
  document.querySelector(".name").innerText = thisProduct.name;
  document.querySelector(".price").innerText = "$" + thisProduct.price;
  document.querySelector(".deccription").innerText = thisProduct.description;

  const mainImg = document.querySelector(".main-image img");
  const subImgs = document.querySelectorAll(".sub-imgs img");


  mainImg.src = thisProduct.images[0];


  thisProduct.images.slice(1).forEach((img, index) => {
    if (subImgs[index]) {
      subImgs[index].src = img;
    }
  });


  subImgs.forEach((imgTag, index) => {
    imgTag.onclick = () => {
      mainImg.src = thisProduct.images[index + 1];
      currentImageIndex = index + 1;
    };
  });


  window.imLeft = function() {
    currentImageIndex--;
    if (currentImageIndex < 0) {
      currentImageIndex = thisProduct.images.length - 1;
    }
    mainImg.src = thisProduct.images[currentImageIndex];
  };

  window.imRight = function() {
    currentImageIndex++;
    if (currentImageIndex >= thisProduct.images.length) {
      currentImageIndex = 0;
    }
    mainImg.src = thisProduct.images[currentImageIndex];
  };
}




// ---------------------searching----------------



let searchInput = document.getElementById("ser-br");
let searchBtn = document.getElementById("ser-ar");

searchBtn.onclick = searchProducts;
searchInput.onkeyup = searchProducts;
searchInput.onkeyup = function (e) {
    if (e.key === "Enter") searchProducts();
};

function searchProducts() {
    let keyword = searchInput.value.trim().toLowerCase();

    listProduct.innerHTML = ""; 

    if (keyword === "") {
        addDataToHTML();
        return;
    }


    let results = products.filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        p.brand.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
    );

    if (results.length === 0) {
        listProduct.innerHTML = "  <h3 style='color:white;text-align:center;margin-top:100px;'>No products found</h3> ";
        return;
    }

    results.forEach(product => {
        let newProduct = document.createElement("a");
        newProduct.href = "detail.html?id=" + product.id;
        newProduct.classList.add("item");

        newProduct.innerHTML = `
            <div class="image1">
                <img src="${product.images[0]}" alt="">
            </div>
            <h2 id="h2-1">${product.name}</h2>
            <div class="price1">$ ${product.price}</div>
        `;

        listProduct.appendChild(newProduct);
    });
}






document.querySelectorAll(".filterCate").forEach(btn => {
    btn.onclick = function(e) {
        e.preventDefault();
        let selectedCat = this.getAttribute("data-category").toLowerCase();

        listProduct.innerHTML = "";

        let results = products.filter(
            p => p.category.toLowerCase() === selectedCat
        );

        results.forEach(product => {
            let newProduct = document.createElement("a");
            newProduct.href = "detail.html?id=" + product.id;
            newProduct.classList.add("item");

            newProduct.innerHTML = `
                <div class="image1">
                    <img src="${product.images[0]}" alt="">
                </div>
                <h2 id="h2-1">${product.name}</h2>
                <div class="price1">$ ${product.price}</div>
            `;

            listProduct.appendChild(newProduct);
        });

        window.location.href = "#shop";
    };
});




let noFilterBtn = document.getElementById("noFilter");

if (noFilterBtn) {
    noFilterBtn.onclick = function (e) {
        e.preventDefault();

        listProduct.innerHTML = "";

        addDataToHTML();

        window.location.href = "#shop";
    };
}
