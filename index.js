const getColorScheme = document.getElementById("get-color-scheme");
const selectOption = document.getElementById("select-option");
const render = document.getElementById("renderOut");
const colorPicker = document.getElementById("color-picker");
async function getColors() {
  const hexValue = colorPicker.value.slice(1);
  const selectOptionVal = selectOption.value;

  const res = await fetch(
    `https://www.thecolorapi.com/scheme?hex=${hexValue}&mode=${selectOptionVal}&count=10`,
  );
  const data = await res.json();
  const result = data.colors
    .map((color) => {
      console.log(color);
      const { hex, image } = color;

      return `
      <div class="color-container" data-hex="${hex.value}">
        <img src="${image.bare}" />
        <p class="hex-code">${hex.value}</p>
      </div>
    `;
    })
    .join("");

  render.innerHTML = result;
}

render.addEventListener("click", function (e) {
  const card = e.target.closest(".color-container");
  if (!card) return;

  const hexValue = card.dataset.hex;
  navigator.clipboard.writeText(hexValue);

  const textEl = card.querySelector(".hex-code");
  textEl.textContent = "Copied!";
  textEl.classList = "text";

  setTimeout(() => {
    textEl.textContent = hexValue;
  }, 1000);
});

getColorScheme.addEventListener("click", getColors);

selectOption.addEventListener("change", getColors);
