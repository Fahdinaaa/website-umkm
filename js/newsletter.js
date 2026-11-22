(() => {
  const STORAGE_KEY = "kopi-tan-newsletter";

  const form = document.querySelector("#form-newsletter");
  if (!form) return;

  const input = document.querySelector("#newsletter-email");
  const error = document.querySelector("#newsletter-error");
  const status = document.querySelector("#newsletter-status");

  function setStatus(pesan, sukses = true) {
    status.textContent = pesan;
    status.classList.toggle("success", Boolean(pesan) && sukses);
  }

  function getEmailError() {
    const validity = input.validity;

    if (validity.valueMissing) return "Email wajib diisi.";
    if (validity.typeMismatch) return "Format email belum benar, contoh: nama@email.com.";
    return "";
  }

  function validasiEmail() {
    input.setCustomValidity("");
    const pesan = getEmailError();

    input.setCustomValidity(pesan);
    input.setAttribute("aria-invalid", pesan ? "true" : "false");
    error.textContent = pesan;

    return pesan === "";
  }

  function simpanLangganan() {
    const data = { berlangganan: true, updatedAt: new Date().toISOString() };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (errorSimpan) {
      console.warn("Status newsletter tidak dapat disimpan.", errorSimpan);
      return false;
    }
  }

  function muatLangganan() {
    try {
      const tersimpan = localStorage.getItem(STORAGE_KEY);
      if (!tersimpan) return;

      const data = JSON.parse(tersimpan);
      if (data?.berlangganan === true) {
        setStatus("Browser ini sudah terdaftar untuk newsletter.");
      }
    } catch (errorBaca) {
      console.warn("Data newsletter tidak valid.", errorBaca);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (errorHapus) {
        console.warn("Data newsletter rusak tidak dapat dihapus.", errorHapus);
      }
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validasiEmail()) {
      setStatus("Periksa kembali alamat email.", false);
      input.focus();
      return;
    }

    const tersimpan = simpanLangganan();
    setStatus(
      tersimpan
        ? "Terima kasih, Anda terdaftar untuk newsletter."
        : "Pendaftaran tidak dapat disimpan di browser ini.",
      tersimpan
    );
    form.reset();
    input.setAttribute("aria-invalid", "false");
  });

  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validasiEmail();
  });

  muatLangganan();
})();