const cradResult = (function () {
  let topRecommendations = [
    {
      img: "one.jpg",
      name: "Truffle Mushroom Risotto",
      Description:
        "Creamy risotto with truffle oil, wild mushrooms and parmesan.",
      price: 280,
    },
    {
      img: "two.jpg",
      name: "Grilled Salmon",
      Description:
        "Fresh salmon grilled to perfection with lemon butter sauce.",
      price: 540,
    },
    {
      img: "three.jpg",
      name: "Wagyu Steak",
      Description: "A5 wagyu steak with seasonal vegetables and red wine jus.",
      price: 380,
    },
  ];
  const cards = document.querySelector(".cards");
  topRecommendations.forEach((currElem) => {
    let crdsContainer = document.createElement("div");
    crdsContainer.innerHTML = `
        <div class="card">
          <img class="card-img" loading="lazy" src="./assets/${currElem.img}" alt="" />
          <div class="text-box">
            <h2 class="card-heading">${currElem.name}</h2>
            <p class="card-para">${currElem.Description}</p>
            <span class="card-price">${currElem.price}</span>
          </div>
        </div>
  `;
    crdsContainer.classList.add("crdsContainer");
    cards.appendChild(crdsContainer);
  });
  const iconArrow = document.querySelector(".icon-arrow");
  iconArrow.setAttribute("src","/Resturant-app/icons/arrow (1).png")
  
  const iconImg = document.querySelectorAll(".icon-img");
  iconImg[0].setAttribute("src","/Resturant-app/icons/instagram.png")
  iconImg[1].setAttribute("src","/Resturant-app/icons/communication.png")
  iconImg[2].setAttribute("src","/Resturant-app/icons/linkedin.png")
  
})();
