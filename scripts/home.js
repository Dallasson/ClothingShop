import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getDatabase,
  get,
  ref,
  set,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-yADys66UL-SBRoY4bNkpVEXOiosOjCQ",
  authDomain: "clothingwebapp-62ec3.firebaseapp.com",
  projectId: "clothingwebapp-62ec3",
  storageBucket: "clothingwebapp-62ec3.firebasestorage.app",
  messagingSenderId: "1062738331578",
  appId: "1:1062738331578:web:84f43f32cc3d261c527f83",
  measurementId: "G-15574VD6TQ",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
let nameInput;
let emailInput;
let phoneInput;
let homeInput;

const categories = [
  "Jacket",
  "T-shirt",
  "Jeans",
  "Skirt Set",
  "Hoodie",
  "Gown",
  "Dress",
  "Saree",
  "Top And Jeans",
];

document.addEventListener("DOMContentLoaded", () => {
  nameInput = document.getElementById("fullName-input");
  emailInput = document.getElementById("email-input");
  phoneInput = document.getElementById("phone-input");
  homeInput = document.getElementById("location-input");
  const profileBtn = document.getElementById("profile-btn");
  const checkoutBtn = document.getElementById("checkout-btn");
  const updateBtn = document.getElementById("update-btn");

  if (updateBtn) {
    updateBtn.addEventListener("click", () => {
      if (updateBtn.name === "update") {
        nameInput.disabled = false;
        phoneInput.disabled = false;
        homeInput.disabled = false;
        updateBtn.name = "submit";
        updateBtn.textContent = "Submit";
      } else {
        nameInput.disabled = true;
        phoneInput.disabled = true;
        homeInput.disabled = true;
        updateBtn.name = "update";
        updateBtn.textContent = "Update";

        updateUserInfo(nameInput.value,emailInput.value,phoneInput.value,homeInput.value);
      }
    });
  }

  if (profileBtn) {
    profileBtn.addEventListener("click", () => {
      const userUid = auth.currentUser.uid; // define first
      window.location = `profile.html?userUid=${userUid}`;
    });
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      window.location = "checkout.html";
    });
  }

  getItems("t-shirt");

  const navBarDivs = document.querySelectorAll(".nav");
  navBarDivs.forEach((div) => {
    div.addEventListener("click", () => {
      const dataIndex = div.getAttribute("data-index");
      getItems(categories[dataIndex]);
    });
  });

  if (window.location.pathname.includes("cart.html")) {
    const urlParams = new URLSearchParams(window.location.search);
    const itemID = urlParams.get("itemID");

    if (itemID != null) {
      showItemDetails(itemID);
    }
  }

  if (window.location.pathname.includes("profile.html")) {
    const urlParams = new URLSearchParams(window.location.search);
    const userUid = urlParams.get("userUid");

    if (userUid) {
      getUserInfo(userUid);
    }
  }
});

function showItemDetails(index) {
  const newIndex = parseInt(index) + 1;
  const cartImage = document.getElementById("cart-image");
  const cartTitle = document.getElementById("cart-title");
  const cartBrand = document.getElementById("cart-brand");
  const cartDescription = document.getElementById("cart-description");
  const cartPrice = document.getElementById("cart-price");
  const summaryImg = document.getElementById("summary-img");
  const itemTotalId = document.getElementById("item-total-id");
  const itemDiscountId = document.getElementById("item-discount-id");
  const subTotalId = document.getElementById("sub-total-id");
  const shippingId = document.getElementById("shipping-id");
  const estimatedTotalId = document.getElementById("estimated-total-id");

  const url = `https://fakestoreapiserver.reactbd.org/api/products/${newIndex}`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        console.log("Response was not okey..");
        return;
      }

      return response.json();
    })
    .then((data) => {
      cartImage.src = data.image;
      cartTitle.textContent = data.title;
      cartBrand.textContent = data.brand;
      cartDescription.textContent = data.description;
      cartPrice.textContent = data.price;

      shippingId.textContent = "$" + 8;
      itemTotalId.textContent = "$" + data.price;
      itemDiscountId.textContent = "$0";
      subTotalId.textContent =
        "$" + (parseInt(shippingId.textContent.replace("$", "")) + data.price);
      estimatedTotalId.textContent =
        "$" + (parseInt(shippingId.textContent.replace("$", "")) + data.price);

      summaryImg.src = data.image;
    })
    .catch((error) => {
      console.log("Failed to get item details" + error);
    });
}

function getItems(category) {
  const itemsDivCard = document.getElementById("items-div-card");
  const url = "https://fakestoreapiserver.reactbd.org/api/products/";

  if (itemsDivCard) {
    itemsDivCard.className = "items-div-card";
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          console.log("Response was not ok...");
          return;
        }
        return response.json();
      })
      .then((data) => {
        itemsDivCard.innerHTML = "";
        const products = data.data;

        products.forEach((product, index) => {
          if (product.type.toLowerCase() === category.toLowerCase()) {
            return;
          }

          const uniqueDiv = document.createElement("div");
          uniqueDiv.className = "unique-div";

          const priceDiv = document.createElement("div");
          priceDiv.className = "price-div";

          const img = document.createElement("img");
          const title = document.createElement("h4");
          title.className = "title";
          title.style.textAlign = "start";
          const brand = document.createElement("h5");
          brand.className = "brand";
          const oldPrice = document.createElement("h5");
          const newPrice = document.createElement("h5");

          oldPrice.className = "old-price";
          newPrice.className = "new-price";

          img.src = product.image;
          img.style.width = "200px";
          img.style.height = "200px";
          img.style.objectFit = "cover";
          img.style.borderRadius = "16px";

          const addCartBtn = document.createElement("button");
          addCartBtn.className = "add-cart-btn";
          addCartBtn.textContent = "Add To Cart";

          title.textContent = product.title;
          brand.textContent = product.brand;
          newPrice.textContent = "$" + product.price;
          oldPrice.textContent = "$" + product.oldPrice;

          priceDiv.appendChild(newPrice);
          priceDiv.appendChild(oldPrice);

          uniqueDiv.appendChild(img);
          uniqueDiv.appendChild(title);
          uniqueDiv.appendChild(brand);
          uniqueDiv.appendChild(priceDiv);
          uniqueDiv.appendChild(addCartBtn);
          itemsDivCard.appendChild(uniqueDiv);

          addCartBtn.addEventListener("click", () => {
            const page = `cart.html?itemID=${index}`;
            window.location = page;
          });
        });
      })
      .catch((error) => {
        console.log("Failed to get items: " + error);
      });
  }
}

function getUserInfo(userUid) {
  const userInfoRef = ref(db, "Users/" + userUid);
  get(userInfoRef)
    .then((snapShot) => {
      const data = snapShot.val();
      nameInput.value = data.fullName;
      emailInput.value = data.email;
      phoneInput.value = data.phone;
      homeInput.value = data.location;
    })
    .catch((error) => {
      console.log("Failed to user info..");
    });
}

function updateUserInfo(name, email, phone, location) {
  const userUid = auth.currentUser.uid;
  const userInfoRef = ref(db, "Users/" + userUid);

  set(userInfoRef, {
    fullName: name,
    phone: phone,
    email: email,
    location: location,
    userUid: userUid,
  })
  .then((response) => {
      alert("User info updated successfully...");
  })
  .catch((error) => {
    console.log("Failed to update user info..");
  });
}
