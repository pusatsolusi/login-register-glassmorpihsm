var x = document.getElementById("login-form");
var y = document.getElementById("register-form");
var z = document.getElementById("btn-slider");
var btns = document.querySelectorAll(".toggle-btn");

// Ganti nama fungsi untuk menghindari konflik
function js_register() {
  x.style.left = "-110%";
  y.style.left = "0";
  z.style.transform = "translateX(100%)";

  btns[0].classList.remove("active");
  btns[1].classList.add("active");
}

function js_login() {
  x.style.left = "0";
  y.style.left = "110%";
  z.style.transform = "translateX(0%)";

  btns[1].classList.remove("active");
  btns[0].classList.add("active");
}

// Fungsi dummy untuk menangani submit agar tidak reload
function handleLogin(e) {
  e.preventDefault(); // Mencegah reload
  alert("Tombol Login Berhasil Diklik! \n(Silakan hubungkan ke Backend)");
}

function handleRegister(e) {
  e.preventDefault(); // Mencegah reload
  alert("Tombol Daftar Berhasil Diklik! \n(Data siap dikirim ke Backend)");
}
