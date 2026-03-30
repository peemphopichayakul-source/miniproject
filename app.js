
const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')
const navLogo = document.querySelector('#navbar__logo')

//Display Mobile Menu

const mobileMenu = () => {
    menu.classList.toggle('is-active')
    menuLinks.classList.toggle('active')
}

menu.addEventListener('click', mobileMenu)

function openModal(imgSrc, captionText) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-img").src = imgSrc;
  document.getElementById("caption").innerHTML = captionText;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
// เปิด Explore Modal เมื่อกดปุ่ม
document.getElementById("explore-btn").addEventListener("click", function() {
  document.getElementById("explore-modal").style.display = "flex";
  document.getElementById("explore-img").src = "me.jpg"; 
  document.getElementById("explore-caption").innerHTML = "      I’m Muk. I’m Peem’s cute girlfriend and a pretty first-year nursing student at Srinakharinwirot University. I’m 20 years old, but I still look very young. I really like matcha lattes with oat milk, so I want to have one every day.";
});

// ปิด Explore Modal
function closeExplore() {
  document.getElementById("explore-modal").style.display = "none";
}

document.addEventListener("click", function(e) {
    const note = document.createElement("div");
    note.className = "music-note";
    note.innerHTML = ["♡"][Math.floor(Math.random() * 3)];

    note.style.left = e.pageX + "px";
    note.style.top = e.pageY + "px";

    document.body.appendChild(note);

    setTimeout(() => note.remove(), 1200);
});