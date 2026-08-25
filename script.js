const searchBox = document.querySelector(".search-box input");
const cards = document.querySelectorAll(".card");

searchBox.addEventListener("input", function () {
    const searchText = this.value.toLowerCase().trim();

    cards.forEach(function (card) {
        const title = card.querySelector("h2").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        if (
            searchText === "" ||
            title.includes(searchText) ||
            description.includes(searchText)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});