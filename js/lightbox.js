let box = document.getElementById("lightbox");
let boxImg = document.getElementById("lightbox-img");
let closeBtn = document.getElementById("lightbox-close");
let photos = document.querySelectorAll(".masonry img");

for (let i = 0; i < photos.length; i++) {
  photos[i].addEventListener("click", function () {
    boxImg.src = photos[i].src;
    boxImg.alt = photos[i].alt;
    box.classList.add("open");
  });
}

function closeBox() {
  box.classList.remove("open");
}

closeBtn.addEventListener("click", closeBox);

box.addEventListener("click", function (event) {
  if (event.target == box) {
    closeBox();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key == "Escape") {
    closeBox();
  }
});
