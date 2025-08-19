let prevButton = document.getElementById("prev");
let nextButton = document.getElementById("next");
let container = document.querySelector(".container");
let items = container.querySelectorAll(".list .item");
let indicator = document.querySelector(".indicators");
let dots = indicator.querySelectorAll("ul li");
let list = container.querySelector(".list");

let active = 0;
let fistposition = 0;
let lastposition = items.length - 1;

function SetSlider() {
  let Olditem = container.querySelector(".list .item.active");
  Olditem.classList.remove("active");

  let dotsOld = indicator.querySelector("ul li.active");
  dotsOld.classList.remove("active");
  dots[active].classList.add("active");

  indicator.querySelector(".number").innerHTML = "0" + (active + 1);
}

nextButton.onclick = () => {
  active = active + 1 > lastposition ? 0 : active + 1;
  list.style.setProperty('--calculation', 1)
  SetSlider();
  items[active].classList.add("active");
};

prevButton.onclick = () => {
  active = active - 1 < fistposition ? lastposition : active - 1;
  list.style.setProperty('--calculation', -1)
  SetSlider();
  items[active].classList.add("active");
};
