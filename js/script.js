console.log("Página cargada correctamente");

document.addEventListener("DOMContentLoaded", () => {

  const filterBtns = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");

  if (filterBtns.length && items.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        items.forEach(item => {
          item.style.display =
            filter === "all" || item.dataset.category === filter
              ? "block"
              : "none";
        });
      });
    });
  }

  const bookingForm = document.querySelector("#bookingForm");

  if (bookingForm) {
    bookingForm.addEventListener("submit", () => {
      console.log("Formulario enviado correctamente");
    });
  }

});