let isHello = false;
document.getElementById("change").onclick = () => {
  const msg = document.getElementById("msg");
  msg.innerText = isHello ? "Сайн уу" : "Hello JavaScript";
  isHello = !isHello;
};