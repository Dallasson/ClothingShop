const banners = [
  "../images/banner.webp",
  "../images/banner1.webp",
  "../images/banner2.webp",
  "../images/banner3.webp",
];

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const bannerImg = document.getElementById("banner-img");
  const dotDivs = document.querySelectorAll(".dot-div");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      window.location = "login.html";
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      window.location = "register.html";
    });
  }

  dotDivs[0].classList.add("active");
  dotDivs[0].style.width = "15px";
  dotDivs[0].style.height = "15px";

  dotDivs.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = dot.getAttribute("data-index");
      bannerImg.src = banners[index];

      dotDivs.forEach((e) => {
        e.style.width = "12px";
        e.style.height = "12px";
        e.classList.remove("active")
      });
     
      dot.style.width = "15px";
      dot.style.height = "15px";
      dot.classList.add("active");
    });
  });
});

