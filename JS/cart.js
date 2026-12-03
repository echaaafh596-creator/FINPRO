// bikin add to cart

let keranjang = JSON.parse(localStorage.getItem("keranjang")) || []
// 1. keranjang itu array nya, json.parse buat ngubah jenis data ke array, trus || [] artiny klo g ad data ya kosong

// bikin variabel buat manggil si keranjang, ini juga buat bikin nota yang 3 dibawah, yg 2 bawahny lagi buat bikin isi nota
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const confirmOrder = document.getElementById("confirmOrder"); // ini buat kalo udh bener pesen

//  bikin function add to cart ny
function tambahKeranjang(nama, harga) {
    // cek menunya ad g di keranjang
    const menuAda = keranjang.find(menu => menu.nama === nama)
    // find buat nyari ada menu ga di keranjang

    // bikin if else
    if (menuAda) {
        menuAda.jumlah++
        // kalo ad menu di keranjang, jumlah bertambah 
    } else {
        keranjang.push({
            nama: nama,
            harga: harga,
            jumlah: 1
        })
        // ini klo if g ad, jdi nambahin menu itu, mk
        // mksdny, klo udh klik skli, jdi nambah gitu loh
    }

    // terus simpen data ke local storage
    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    // nampilin si keranjang
    tampilkanKeranjang()
}

function tampilkanKeranjang() {
    cartItems.innerHTML = "";

    let total = 0;

    keranjang.forEach(menu => {
        total += menu.harga * menu.jumlah;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-top">
                    <h4>${menu.nama}</h4>
                    <span>Rp ${menu.harga.toLocaleString("id-ID")}</span>
                </div>

                <div class="cart-item-bottom">
                    <div class="cart-quantity">
                        <button class="kurang-menu" data-nama="${menu.nama}">−</button>
                        <span>${menu.jumlah}</span>
                        <button class="tambah-menu" data-nama="${menu.nama}">+</button>
                    </div>

                    <button class="hapus-menu" data-nama="${menu.nama}">Hapus</button>
                </div>
            </div>
        `;
    });

    cartTotal.textContent = `Total: Rp ${total.toLocaleString("id-ID")}`;
}

// nyambungin tombol add to cart
document.addEventListener("click", function (e) {
    // ktny e itu informasi ttg klik

    const button = e.target.closest(".menu-button")
    // e.target nunjuk elemen yg diklik, .closest nyari elemen yg pling deket, karna bisa aj yg diklik bukann tombol tpi isi tombol.

    if (button) {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        }).fire({
            icon: "success",
            title: "Berhasil ditambahkan!"
        });

        // ini ngambil nama sm harga yg di menu atas
        const nama = button.dataset.nama;
        const harga = Number(button.dataset.harga) // ini ngubah jenis data dri string ke number

        tambahKeranjang(nama, harga)
    }
})

tampilkanKeranjang()

// ini buat hapus menu yang g jdi di order
document.addEventListener("click", function (e) {
    const button = e.target.closest(".hapus-menu");

    if (button) {
        const nama = button.dataset.nama;

        keranjang = keranjang.filter(menu => menu.nama !== nama);

        localStorage.setItem("keranjang", JSON.stringify(keranjang));

        tampilkanKeranjang();
    }
});

// ini buat nambah kurang jumlah pesenan
document.addEventListener("click", function (e) {
    const button = e.target.closest(".tambah-menu, .kurang-menu");

    if (button) {
        const nama = button.dataset.nama;

        const menuAda = keranjang.find(menu => menu.nama === nama);

        if (button.classList.contains("tambah-menu")) {
            menuAda.jumlah++;
        } else if (menuAda.jumlah > 1) {
            menuAda.jumlah--;
        }

        localStorage.setItem("keranjang", JSON.stringify(keranjang));

        tampilkanKeranjang();
    }
});

// ini buat nota, ntar klo kosong ada alert 
checkoutBtn.addEventListener("click", function () {
    if (keranjang.length === 0) {

        // Tutup cart drawer
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");

        Swal.fire({
            target: "body",
            backdrop: true,
            icon: "error",
            title: "Oops...",
            text: "Keranjangmu masih kosong!",
            footer: "<a href=\"menu.html\">Lihat lebih banyak menu</a>",
            heightAuto: false,
        });
        return;
    }

    tampilkanCheckout()
    checkoutModal.classList.add("active");
});

// ini buat nutup si nota
closeCheckout.addEventListener("click", function () {
    checkoutModal.classList.remove("active");
});

// ini isi si nota, pke itung-itungan pokonya
function tampilkanCheckout() {
    checkoutItems.innerHTML = "";

    let total = 0;

    keranjang.forEach(menu => {
        const subtotal = menu.harga * menu.jumlah;
        total += subtotal;

        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <div>
                    <h4>${menu.nama}</h4>
                    <span>${menu.jumlah} x Rp ${menu.harga.toLocaleString("id-ID")}</span>
                </div>

                <p>Rp ${subtotal.toLocaleString("id-ID")}</p>
            </div>
        `;
    });

    checkoutTotal.textContent = `Total: Rp ${total.toLocaleString("id-ID")}`;
}

// ini buat konfirmasi pesanan
confirmOrder.addEventListener("click", function () {
    Swal.fire({
        title: "Pesanan sukses! ",
        text: "Terima kasih sudah mempercayakan rasa ke WARASA.",
        imageUrl: "assets/download (33).jpe",
        imageWidth: 300,
        imageHeight: 300,
        imageAlt: "Pesanan sukses! Terima kasih sudah mempercayakan rasa ke WARASA."
    });

    keranjang = [];

    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    tampilkanKeranjang();

    checkoutModal.classList.remove("active");
});