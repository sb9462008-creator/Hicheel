document.getElementById("login").onclick = () => {
  const user = document.getElementById("username").value;
  const status = document.getElementById("status");

  if (user === "") status.innerText = "Нэр оруулна уу";
  else if (user === "admin") status.innerText = "Амжилттай нэвтэрлээ";
  else status.innerText = "Нэр буруу байна";
};