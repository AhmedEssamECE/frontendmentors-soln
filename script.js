const btn = document.querySelector(".btn-subscribe");
const ip = document.querySelector("input");
const cont = document.querySelector(".container");
const successCard = document.querySelector(".succession-card ");
const emailinfo = document.querySelector(".email-info");
const dismiss = document.querySelector(".dismiss-btn");
const err = document.querySelector(".valid-msg");
function formcheck() {
  if (ip.value.includes("@")) {
    return true;
  }
  return false;
}
btn.addEventListener("click", function (e) {
  err.classList.add("hidde");
  ip.classList.remove("error-state");

  e.preventDefault();
  if (formcheck()) {
    cont.classList.add("hidde");
    successCard.classList.remove("hidde");
    emailinfo.innerHTML = `${ip.value}`;
    ip.value = "";
  } else {
    err.classList.remove("hidde");
    ip.classList.add("error-state");
  }
  if (ip.value) {
    ip.innerHTML = "";
  }
});
dismiss.addEventListener("click", function (e) {
  e.preventDefault();

  successCard.classList.add("hidde");
  cont.classList.remove("hidde");
});
