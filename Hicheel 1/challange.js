let count = 0;
const counter = document.getElementById("counter");

document.getElementById("inc").onclick = () => {
  count++;
  counter.innerText = count;

  if (count <= 5) {
    counter.style.color = "green";
  } else if (count <= 10) {
    counter.style.color = "orange";
  } else {
    counter.style.color = "red";
  }
};