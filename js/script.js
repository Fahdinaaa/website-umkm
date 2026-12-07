(() => {
  const promoButton = document.querySelector("#promoButton");
  if (!promoButton) return;

  const defaultLabel = promoButton.textContent;
  const promoLabel = "Promo: Kopi Pagi Disc 15%!";
  let showingPromo = false;

  promoButton.addEventListener("click", () => {
    showingPromo = !showingPromo;
    promoButton.textContent = showingPromo ? promoLabel : defaultLabel;
    promoButton.setAttribute("aria-pressed", String(showingPromo));
    console.log(showingPromo ? "Promo Kopi Tan ditampilkan." : "Promo Kopi Tan disembunyikan.");
  });
})();