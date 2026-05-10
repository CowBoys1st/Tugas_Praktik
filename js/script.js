new Vue({
  el: "#app",
  data: {
    email: "",
    password: "",
    modal: null,
    forgotEmail: "",
    registerName: "",
    registerEmail: "",
    registerPassword: "",
  },
  methods: {
    // handle login
    login() {
      const user = dataPengguna.find(
        (u) => u.email === this.email && u.password === this.password,
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        window.location.href = "dashboard.html";
      } else {
        alert("Email/password salah");
      }
    },
    showModal(type) {
      this.modal = type;
    },
    forgotPassword() {
      if (!this.forgotEmail) {
        alert("Silahkan masukkan alamat email");
        return;
      }

      alert(`Permintaan reset password telah dikirim ke ${this.forgotEmail}`);
      this.closeModal();
    },
    register() {
      if (!this.registerName || !this.registerEmail || !this.registerPassword) {
        alert("Silahkan isi semua data pendaftaran.");
        return;
      }

      alert(
        `Akun SITTA untuk ${this.registerName} telah dibuat, Silahkan login`,
      );
      this.closeModal();
    },
    closeModal() {
      this.modal = null;
      this.forgotEmail = "";
      this.registerName = "";
      this.registerEmail = "";
      this.registerPassword = "";
    },
  },
});
