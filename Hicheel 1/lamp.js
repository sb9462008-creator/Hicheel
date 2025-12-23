    let isOn = false;
    const lamp = document.getElementById("lamp");
    const btn = document.getElementById("switch");

    btn.addEventListener("click", () => {
      isOn = !isOn;
      lamp.classList.toggle("on", isOn);
      btn.textContent = isOn ? "Унтраах" : "Асаах";
    });