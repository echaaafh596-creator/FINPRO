// membuat looping card menu
// membuat data menu

const daftarMenu = [
    {
        nama: "Paket ayam kremes",
        harga: 20000,
        gambar: "assets/download (22).jpe",
        kategori: "nasi-paket"
    },
    {
        nama: "Paket lele goreng",
        harga: 18000,
        gambar: "assets/download (23).jpe",
        kategori: "nasi-paket"
    },
    {
        nama: "Cah kangkung",
        harga: 15000,
        gambar: "assets/image.png",
        kategori: "lauk-sayur"
    },
    {
        nama: "Es jeruk",
        harga: 8000,
        gambar: "assets/Es jeruk.jpe",
        kategori: "minuman"
    },
    {
        nama: "Gurame bakar",
        harga: 45000,
        gambar: "assets/download (25).jpe",
        kategori: "lauk-sayur"
    },
    {
        nama: "Teh kampul",
        harga: 5000,
        gambar: "assets/es teh krampul.jpe",
        kategori: "minuman"
    },
    {
        nama: "Nasi goreng",
        harga: 19000,
        gambar: "assets/nasi goreng.jpe",
        kategori: "nasi-paket"
    },
    {
        nama: "Telur balado",
        harga: 5000,
        gambar: "assets/telor balado.jpe",
        kategori: "lauk-sayur"
    },
    {
        nama: "Nasi putih",
        harga: 3000,
        gambar: "assets/Nasi putih yang sempurna_.jpe",
        kategori: "lauk-sayur"
    },
    {
        nama: "Orek tempe",
        harga: 3000,
        gambar: "assets/download (27).jpe",
        kategori: "lauk-sayur"
    },
    {
        nama: "Ayam geprek",
        harga: 3000,
        gambar: "assets/Ayam Geprek.jpe",
        kategori: "lauk-sayur"
    },
    {
        nama: "Paket nasi uduk",
        harga: 10000,
        gambar: "assets/download (28).jpe",
        kategori: "nasi-paket"
    },
    {
        nama: "Vanilla Latte",
        harga: 15000,
        gambar: "assets/Vanilla Latte.jpe",
        kategori: "minuman"
    },
    {
        nama: "Matcha Latte",
        harga: 15000,
        gambar: "assets/download (32).jpe",
        kategori: "minuman"
    },
    {
        nama: "Paket ayam katsu",
        harga: 15000,
        gambar: "assets/image.jpg",
        kategori: "nasi-paket"
    },
]

// manggil container buat naro menu-card
const menuContainer = document.getElementById("menuContainer");

// bikin function tampil menu
function tampilkanMenu(jumlah) {

    // ngecek container kosong pa kaga
    menuContainer.innerHTML = ""

    const menuDitampilkan = jumlah
        ? daftarMenu.slice(0, jumlah)
        : daftarMenu;

    // looping menu nya jadi banyak
    menuDitampilkan.forEach(menu => {

        // bikin card menunya
        menuContainer.innerHTML += `
        <div class="menu-card" data-category="${menu.kategori}">
                    <div class="menu-image">
                        <img src="${menu.gambar}" alt="${menu.nama}">
                    </div>

                    <div class="menu-info">
                        <span class="menu-category">${menu.harga.toLocaleString("id-ID")}</span>
                        <h3>${menu.nama}</h3>
                    </div>
                    <button class="menu-button" 
                        data-nama="${menu.nama}" 
                        data-harga="${menu.harga}">
                        add to cart
                    </button>
                </div>`
    })
}