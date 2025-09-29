function hitung(operator) {
  let angka1Field = document.getElementById("angka1");
  let angka2Field = document.getElementById("angka2");
  let angka1 = parseFloat(angka1Field.value);
  let angka2 = parseFloat(angka2Field.value);
  let hasil = 0;

  let hasilElement = document.getElementById("hasil");

  // reset error style
  angka1Field.classList.remove("error");
  angka2Field.classList.remove("error");

  // validasi input angka
  if (isNaN(angka1) || isNaN(angka2)) {
    hasil = "Masukkan angka yang benar bos!";
    hasilElement.innerText = hasil;

    // tambahkan animasi error ke input yang salah
    if (isNaN(angka1)) {
      angka1Field.classList.add("error");
    }
    if (isNaN(angka2)) {
      angka2Field.classList.add("error");
    }

    return;
  }

  // operasi matematika
  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      hasil = angka2 !== 0 ? angka1 / angka2 : "Tidak bisa bagi 0";
      break;
  }

  hasilElement.innerText = hasil;

  // animasi pop hasil
  hasilElement.classList.add("animate");
  setTimeout(() => {
    hasilElement.classList.remove("animate");
  }, 300);
}
