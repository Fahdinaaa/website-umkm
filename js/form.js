(() => {
  const STORAGE_KEY = "kopi-tan-preferensi-kontak";
  const PREVIEW_AWAL = "Data form akan muncul setelah tombol dikirim.";

  const form = document.querySelector("#form-kontak");
  if (!form) return;

  const preview = document.querySelector("#preview-form");
  const formFeedback = document.querySelector("#form-feedback");
  const preferensiStatus = document.querySelector("#preferensi-status");
  const tombolSimpan = document.querySelector("#simpan-preferensi");
  const tombolHapus = document.querySelector("#hapus-preferensi");

  const fields = ["nama", "email", "paket", "whatsapp", "pesan", "setuju"].map((id) =>
    document.querySelector(`#${id}`)
  );
  const grupRadio = ["topik", "waktu-kontak"];

  console.log("Field form P12:", fields);

  const PESAN_FIELD = {
    nama: {
      valueMissing: "Nama wajib diisi.",
      tooShort: "Nama minimal 3 karakter.",
    },
    email: {
      valueMissing: "Email wajib diisi.",
      typeMismatch: "Format email belum benar, contoh: nama@email.com.",
    },
    whatsapp: {
      valueMissing: "Nomor WhatsApp wajib diisi.",
      patternMismatch: "Format nomor belum sesuai. Contoh: 6281234567890 (tanpa spasi).",
    },
    paket: {
      valueMissing: "Pilih paket yang diminati.",
    },
    pesan: {
      valueMissing: "Pesan wajib diisi.",
      tooShort: "Pesan minimal 20 karakter.",
    },
    setuju: {
      valueMissing: "Konfirmasi persetujuan wajib dicentang.",
    },
  };

  const PESAN_GRUP = {
    topik: "Pilih topik pertanyaan.",
    "waktu-kontak": "Pilih waktu kontak yang disukai.",
  };

  function getFieldError(field) {
    const pesan = PESAN_FIELD[field.id] ?? {};
    const validity = field.validity;

    if (validity.valueMissing) return pesan.valueMissing ?? "Bagian ini wajib diisi.";
    if (validity.typeMismatch) return pesan.typeMismatch ?? "Format data belum sesuai.";
    if (validity.tooShort) return pesan.tooShort ?? `Isi minimal ${field.minLength} karakter.`;
    if (validity.patternMismatch) return pesan.patternMismatch ?? "Format belum sesuai contoh yang diminta.";
    return "";
  }

  function setStatus(elemen, pesan, sukses = true) {
    elemen.textContent = pesan;
    elemen.classList.toggle("success", Boolean(pesan) && sukses);
  }


  function tampilkanError(field, pesan) {
    const error = document.querySelector(`#${field.id}-error`);

    field.setCustomValidity(pesan);
    field.setAttribute("aria-invalid", pesan ? "true" : "false");

    if (error) {
      error.textContent = pesan;
    }
  }

  function validasiField(field) {
    field.setCustomValidity("");
    const pesan = getFieldError(field);
    tampilkanError(field, pesan);
    return pesan === "";
  }

  function ambilRadio(nama) {
    return Array.from(form.querySelectorAll(`input[name="${nama}"]`));
  }

  function validasiGrup(nama) {
    const radios = ambilRadio(nama);
    const terpilih = radios.some((radio) => radio.checked);
    const pesan = terpilih ? "" : PESAN_GRUP[nama];
    const error = document.querySelector(`#${nama}-error`);

    if (radios[0]) radios[0].setCustomValidity(pesan);
    if (error) error.textContent = pesan;
    radios[0]?.closest("fieldset")?.classList.toggle("field-group--invalid", !terpilih);

    return terpilih;
  }
  function validasiSemua() {
    const hasilField = fields.map((field) => validasiField(field));
    const hasilGrup = grupRadio.map((nama) => validasiGrup(nama));
    return [...hasilField, ...hasilGrup].every(Boolean);
  }


  function tampilkanPreview() {
    const data = new FormData(form);

    preview.textContent = [
      `Nama: ${data.get("nama")}`,
      `Email: ${data.get("email")}`,
      `Paket: ${data.get("paket")}`,
      `Topik: ${data.get("topik")}`,
      `WhatsApp: ${data.get("whatsapp")}`,
      `Waktu kontak: ${data.get("waktu-kontak")}`,
      `Pesan: ${data.get("pesan")}`,
    ].join("\n");

    setStatus(formFeedback, "Form valid. Preview berhasil dibuat.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const valid = validasiSemua() && form.checkValidity();

    if (!valid) {
      setStatus(formFeedback, "Periksa kembali bagian yang ditandai.", false);
      preview.textContent = PREVIEW_AWAL;
      form.reportValidity();
      // Hanya kontrol (bukan fieldset) agar fokus selalu jatuh ke elemen yang bisa difokuskan.
      form.querySelector("input:invalid, select:invalid, textarea:invalid")?.focus();
      return;
    }

    tampilkanPreview();
  });

  function cekUlang(event) {
    const target = event.target;

    if (fields.includes(target) && target.getAttribute("aria-invalid") === "true") {
      validasiField(target);
    }

    if (grupRadio.includes(target.name)) {
      const fieldset = target.closest("fieldset");
      if (fieldset?.classList.contains("field-group--invalid")) validasiGrup(target.name);
    }
  }

  form.addEventListener("input", cekUlang);
  form.addEventListener("change", cekUlang);

  function pilihRadio(nama, nilai) {
    const radio = ambilRadio(nama).find((item) => item.value === nilai);
    if (radio) radio.checked = true;
  }

  function simpanPreferensi() {
    const data = new FormData(form);
    const preferensi = {
      paket: data.get("paket") || "",
      topik: data.get("topik") || "",
      waktuKontak: data.get("waktu-kontak") || "",
      updatedAt: new Date().toISOString(),
    };

    if (!preferensi.paket && !preferensi.topik && !preferensi.waktuKontak) {
      setStatus(preferensiStatus, "Pilih paket, topik, atau waktu kontak sebelum menyimpan.", false);
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
      setStatus(preferensiStatus, "Preferensi disimpan di browser ini.");
    } catch (error) {
      console.warn("Preferensi tidak dapat disimpan.", error);
      setStatus(preferensiStatus, "Preferensi tidak dapat disimpan di browser ini.", false);
    }
  }

  function muatPreferensi() {
    try {
      const tersimpan = localStorage.getItem(STORAGE_KEY);
      if (!tersimpan) return;

      const preferensi = JSON.parse(tersimpan);
      if (typeof preferensi !== "object" || preferensi === null) {
        throw new Error("Isi preferensi bukan object.");
      }

      const paket = document.querySelector("#paket");
      if (Array.from(paket.options).some((opsi) => opsi.value === preferensi.paket)) {
        paket.value = preferensi.paket;
      }
      pilihRadio("topik", preferensi.topik);
      pilihRadio("waktu-kontak", preferensi.waktuKontak);

      setStatus(preferensiStatus, "Preferensi sebelumnya dimuat.");
    } catch (error) {
      console.warn("Preferensi tidak valid.", error);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (errorHapus) {
        console.warn("Preferensi rusak tidak dapat dihapus.", errorHapus);
      }
      setStatus(preferensiStatus, "Data preferensi rusak dan telah dihapus. Silakan simpan ulang.", false);
    }
  }

  function hapusPreferensi() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn("Preferensi tidak dapat dihapus.", error);
    }

    document.querySelector("#paket").value = "";
    [...ambilRadio("topik"), ...ambilRadio("waktu-kontak")].forEach((radio) => {
      radio.checked = false;
    });

    setStatus(preferensiStatus, "Preferensi dihapus.");
  }

  tombolSimpan?.addEventListener("click", simpanPreferensi);
  tombolHapus?.addEventListener("click", hapusPreferensi);

  muatPreferensi();
})();