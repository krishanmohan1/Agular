let btn = document.querySelector("#btn");
let main = document.querySelector("#main");


async function fetchData() {
  let data = await fetch("https://fakestoreapi.com/products");
  console.log(data)
  let jsonData = await data.json();
  console.log(jsonData);

  jsonData.forEach((ele) => {
    let div = document.createElement("div");
    let img = document.createElement("img");
    let h2 = document.createElement("h2");

    img.src = ele.image;
    h2.textContent = ele.title;

    div.appendChild(img);
    div.appendChild(h2);
    main.appendChild(div);

  });
}


fetchData();


btn.addEventListener("click", () => {
  document.body.classList.toggle("themeBtn");
});
