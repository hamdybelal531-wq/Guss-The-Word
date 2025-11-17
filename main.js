let trays = 6;
let letterts = 6;
let trynumber = 1;

let wordtoguss = "";
let worldguss = [
  "friend",
  "animal",
  "rocket",
  "circle",
  "garden",
  "garden",
  "planet",
];
wordtoguss =
  worldguss[Math.floor(Math.random() * worldguss.length)].toUpperCase();
console.log(wordtoguss);

let check = document.querySelector(".Check");
let hint = document.querySelector(".Hint");
let trayhint = 2;
hint.textContent = `${trayhint} Hint`;

let p = document.querySelector(".finaly");

let divinputs = document.querySelectorAll(".Guss");

divinputs.forEach((element) => element.classList.add("disabled"));

Array.from(divinputs)[trynumber - 1].classList.remove("disabled");

// let event = document.querySelectorAll()
let notdisable = document.querySelector(".Guss:not(.disabled)");
let notdisableinputs = document.querySelectorAll(
  ".Guss:not(.disabled) > input"
);

let allinputs = document.querySelectorAll("input");
allinputs.forEach((ele) => ele.setAttribute("disabled", "true"));
document.addEventListener("DOMContentLoaded", () => {
  notdisableinputs[0].focus();
  notdisableinputs.forEach((input, index) => {
    input.maxLength = 1;

    input.addEventListener("input", () => {
      input.value = input.value.toUpperCase();
      // لو كتب حرف ينتقل للبعده
      if (input.value && index < notdisableinputs.length - 1) {
        if (
          notdisableinputs[index + 1].value !== "" &&
          index + 2 < notdisableinputs.length
        ) {
          notdisableinputs[index + 2].focus();
        } else {
          notdisableinputs[index + 1].focus();
        }
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && index > 0) {
        notdisableinputs[index - 1].focus();
      }
    });
  });
});

notdisableinputs.forEach((ele) => ele.removeAttribute("disabled"));

function nextTry() {
  Array.from(divinputs)[trynumber - 1].classList.add("disabled");
  notdisableinputs.forEach((ele) => ele.setAttribute("disabled", "true"));

  trynumber++;

  if (trynumber <= trays) {
    Array.from(divinputs)[trynumber - 1].classList.remove("disabled");

    notdisable = document.querySelector(".Guss:not(.disabled)");
    notdisableinputs = document.querySelectorAll(
      ".Guss:not(.disabled) > input"
    );
    notdisableinputs.forEach((ele) => ele.removeAttribute("disabled"));

    notdisableinputs[0].focus();

    let allinputs = document.querySelectorAll("input");
    notdisableinputs.forEach((input, index) => {
      input.maxLength = 1;

      input.addEventListener("input", () => {
        input.value = input.value.toUpperCase();
        // لو كتب حرف ينتقل للبعده
        if (input.value && index < notdisableinputs.length - 1) {
          if (notdisableinputs[index + 1].value !== "") {
            if (index + 2 < notdisableinputs.length) {
              notdisableinputs[index + 2].focus();
            }
          } else {
            notdisableinputs[index + 1].focus();
          }
        }
      });

      input.addEventListener("keydown", (e) => {
        // لو ضغط Backspace يرجع للّي قبله
        if (e.key === "Backspace" && !input.value && index > 0) {
          notdisableinputs[index - 1].focus();
        }
      });
    });
  } else {
    check.disabled = true;
    hint.disabled = true;
    p.textContent = `The World is " ${wordtoguss} Thanks for Try`;
    p.style.display = "block";
  }
}

function checktheworld() {
  let succefull = true;
  for (let i = 0; i < notdisableinputs.length; i++) {
    if (
      notdisableinputs[i].value === wordtoguss[i] &&
      notdisableinputs[i].value !== ""
    ) {
      notdisableinputs[i].classList.add("yes-in-pace");
    } else if (
      wordtoguss.includes(notdisableinputs[i].value) &&
      notdisableinputs[i].value !== ""
    ) {
      notdisableinputs[i].classList.add("yes-not-pace");
      succefull = false;
    } else {
      notdisableinputs[i].classList.add("no");
      succefull = false;
    }
  }
  if (!succefull) {
    nextTry();
  } else {
    check.disabled = true;
    hint.disabled = true;
    let textp = document.createTextNode(`"Congrz The World is " ${wordtoguss}`);
    p.append(textp);
    p.style.display = "block";
  }
}
function hintworld() {
  if (trayhint === 0) return;
  let k = 0;
  trayhint--;
  hint.textContent = `${trayhint} Hint`;
  if (trayhint === 0) {
    hint.disabled = true;
  }
  notdisable = document.querySelector(".Guss:not(.disabled)");
  notdisableinputs = document.querySelectorAll(".Guss:not(.disabled) > input");
  let random = Math.floor(Math.random() * notdisableinputs.length);
  if (notdisableinputs[random].value === "") {
    notdisableinputs[random].value = wordtoguss[random];
  } else {
    trayhint = 2;
    hintworld();
  }
}
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    checktheworld();
  }
});
hint.addEventListener("click", hintworld);

check.addEventListener("click", checktheworld);

let reset = document.querySelector(".reset");

reset.addEventListener("click", () => {
  trynumber = 1;
  trayhint = 2;
  hint.textContent = `${trayhint} Hint`;
  hint.disabled = false;
  check.disabled = false;

  let allinputs = document.querySelectorAll("input");
  allinputs.forEach((input) => {
    input.value = "";
    input.classList.remove("yes-in-pace", "yes-not-pace", "no");
    input.setAttribute("disabled", "true");
  });

  wordtoguss =
    worldguss[Math.floor(Math.random() * worldguss.length)].toUpperCase();
  console.log(wordtoguss);

  let divinputs = document.querySelectorAll(".Guss");
  divinputs.forEach((element) => element.classList.add("disabled"));
  Array.from(divinputs)[trynumber - 1].classList.remove("disabled");

  notdisable = document.querySelector(".Guss:not(.disabled)");
  notdisableinputs = document.querySelectorAll(".Guss:not(.disabled) > input");
  notdisableinputs.forEach((ele) => ele.removeAttribute("disabled"));
  notdisableinputs[0].focus();

  let p = document.querySelector(".finaly");
  p.style.display = "none";
  p.textContent = "";
});
