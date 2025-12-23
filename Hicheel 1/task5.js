document.getElementById("name").oninput = (e) => {
  document.getElementById("result").innerText =
    e.target.value === "" ? "Нэр оруулна уу" : e.target.value;
};