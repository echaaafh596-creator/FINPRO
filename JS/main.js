// SEARCH BAR
// membuat variabel dengan memanggil search id dan class menu
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// bikin function pencarian
function searchProduct() {
    // ngambil kata yang diketik / value
    const keyword = searchInput.value.toLowerCase(); // value untuk mengambil isi input html, toLowerCase biar semua huruf jadikecil jadi ga bedain kapital dan kecil.

    const menuCards = document.querySelectorAll(".menu-card")

    // ngecek semua card
    menuCards.forEach(card => { // foreach buat ngecek ulang setiap card. pakenya arrow function

        const productName = card.querySelector("h3").textContent.toLowerCase(); 
        // card.qs("h3") buat ngambil h3 di dlm card, textcontent ngambil teks di elemen, 

        //ngecek lagi namanya cocok ga pake if else
        if (productName.includes(keyword)) {
            //includes buat ngecek teks nya ada kata yang dicari apa ngga
            card.style.display = "block"; // ini kali if terpenuhi card nya block atau ditampilin
        } else {
            card.style.display = "none"; // ini kalo if ga terpenuhi card di none atau ga muncul
        }
    });
}

// ini buat tombol ketika diklik jalanin function search product tapi ga dipake buat contoh aja biar ga lupa
searchBtn.addEventListener("click", searchProduct);

// ini yang lebih praktis, ketik langsung muncul
searchInput.addEventListener("input", searchProduct);

// mau bikin filter

// manggil semua filter yang udah dibikin pake variabel
const filterButtons = document.querySelectorAll(".filter-btn");

// manggil menu card, tapi di atas udah jadi ga usah

// perulangan di tombol
filterButtons.forEach(button => {
    button.addEventListener("click", function() { // jadi kalo filter di klik, semua kode dlm function di
        // ngambil kategori di tombol yang diklik
        const selectedCategory = button.textContent //textcontent ini tugasnya ngambil teks di dlm elemen
            .trim() // dia tugasnya ngehapus semua spasi di awal dn akhir
            .toLowerCase() //dia sm kaya sbeleumnya ngubah huruf besar jd kecil
            .replace(/\s*&\s*/, "-")// dia ngubah bagian tertentu, jadi awalnya lauk & sayur akhirnya lauk-sayur, / / ini ga tau ktny bungkus pola, \s ini artinya spasi, * boleh ada, & y udh simbol dan, - ini teks pengganti nya
            .replace(/\s+/g, "-") //ini juga sama, dari spasi jadi tusuk sate, nasi paket jadi nasi-paket, \s spasi, + satu atau lebih, g maksudny global nyari smw yg cocok, "-" ini teks pengganti. 
            // pake dua replace karna biar teks tombol jadi sama formatny sm yg di data category, jujur kurang ngerti bagian ini
        
            // ambil menu card
            const menuCards = document.querySelectorAll(".menu-card")

        // ngecek menu card
        menuCards.forEach(card => {
            const menuCategory = card.dataset.category // ini dia ngambil nilai dary data-category di html, yg diambil isinya

            // ngecek kategori menu, 
            if (
                selectedCategory === "semua" || // === mastiin apakah selected category sm dg semua dari nilai dan tipe data, terus pake operator or, jadi pilih salah stau dari dua kondisi ini
                menuCategory === selectedCategory
            ) {
                card.style.display = "block"; //ini nampilin card
            } else {
                card.style.display = "none"; //ini nyembunyiin card
            }
        });

        // mindahin class active ke filter yang diklik
        filterButtons.forEach(btn => {
            btn.classList.remove("active"); // dia ngapus semua class active sebelumnya
        });

        button.classList.add("active"); // dia nambahin class active baru ke filter yang diklik
    })
})

// MAU BIKIN SLIDE CART BUAT FITUR KERANJANG
 
// bikin variabel buat icon, filter item2, nutup slide sm buka slide
const cartIcon = document.getElementById("cartIcon"); //ini icon keranjang
const cartDrawer = document.getElementById("cartDrawer") // ini slide ny
const cartOverlay = document.getElementById("cartOverlay") //ini si item-item filternya
const closeCart = document.getElementById("closeCart") // ini icon silang buat nutup slide

// skrg mau buka keranjang, pake addeventlistener
cartIcon.addEventListener("click", function() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
})

// skrg tutup keranjang, ini pke tombol silang
closeCart.addEventListener("click", function() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
})

// mau tutup krnjg juga, tpi mencet luar slide biar keren
cartOverlay.addEventListener("click", function() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active")
})