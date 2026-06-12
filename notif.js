const form = document.querySelector(".form-box");
const hasilKomentar = document.getElementById("hasilKomentar");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nama = form.querySelector('input[type="text"]').value;
    const alamat = form.querySelector('textarea').value;

    const tempatLahir =
    form.querySelectorAll('input[type="text"]')[1].value;

    const tanggalLahir =
    form.querySelector('input[type="date"]').value;

    const nohp =
    form.querySelector('input[type="tel"]').value;

    const email =
    form.querySelector('input[type="email"]').value;

    const password =
    form.querySelector('input[type="password"]').value;

    let jk = "";

    if(document.getElementById("laki").checked){
        jk = "Laki-laki";
    }
    else if(document.getElementById("perempuan").checked){
        jk = "Perempuan";
    }

    const agama = form.querySelector("select").value;

    let hobi = [];

    if(document.getElementById("membaca").checked){
        hobi.push("Membaca");
    }

    if(document.getElementById("olahraga").checked){
        hobi.push("Olahraga");
    }

    if(document.getElementById("gaming").checked){
        hobi.push("Gaming");
    }

    // Validasi data kosong
    if(
        nama.trim() === "" ||
        alamat.trim() === "" ||
        tempatLahir.trim() === "" ||
        tanggalLahir === "" ||
        nohp.trim() === "" ||
        email.trim() === "" ||
        password.trim() === ""
    ){
        alert("Semua data wajib diisi!");
        return;
    }

    // Validasi nomor HP hanya angka
    if(!/^\d+$/.test(nohp)){
        alert("Nomor HP hanya boleh berisi angka!");
        return;
    }

    if(jk === ""){
        alert("Pilih jenis kelamin!");
        return;
    }

    if(agama === ""){
        alert("Pilih agama!");
        return;
    }

    if(hobi.length === 0){
        alert("Pilih minimal satu hobi!");
        return;
    }

    alert("Data berhasil dikirim!");

    hasilKomentar.style.display = "block";
    hasilKomentar.innerHTML = "";

    const dataBaru = document.createElement("div");
    dataBaru.classList.add("data-box");

    dataBaru.innerHTML = `
        <h3>Data Pengguna</h3>
        <p><b>Nama:</b> ${nama}</p>
        <p><b>Alamat:</b> ${alamat}</p>
        <p><b>Tempat Lahir:</b> ${tempatLahir}</p>
        <p><b>Tanggal Lahir:</b> ${tanggalLahir}</p>
        <p><b>No HP:</b> ${nohp}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Kata Sandi:</b> ${"*".repeat(password.length)}</p>
        <p><b>Jenis Kelamin:</b> ${jk}</p>
        <p><b>Agama:</b> ${agama}</p>
        <p><b>Hobi:</b> ${hobi.join(", ")}</p>
    `;

    hasilKomentar.appendChild(dataBaru);

    form.reset();
});