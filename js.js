    
        //  Kodingan ini berfungsi untuk menunggu hingga seluruh konten DOM selesai dimuat sebelum menjalankan fungsi di dalamnya
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Kodingan ini berfungsi untuk mengambil elemen dengan id 'display', 'statusImage', dan semua elemen dengan kelas 'btn-calc'
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Kodingan ini berfungsi untuk menyimpan URL gambar yang akan digunakan untuk menampilkan status kalkulator
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Kodingan ini berfungsi untuk mengubah gambar status kalkulator berdasarkan state yang diberikan
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Kodingan ini berfungsi untuk mengubah gambar status kalkulator ke gambar normal
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Kodingan ini berfungsi untuk menghapus semua isi pada display kalkulator
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Kodingan ini berfungsi untuk menghapus karakter terakhir pada display kalkulator
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Kodingan ini berfungsi untuk menambahkan nilai ke display kalkulator
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Kodingan ini berfungsi untuk menghitung hasil dari ekspresi matematika yang ada di display kalkulator
             */
            function calculateResult() {
                //  Kodingan ini berfungsi untuk memeriksa apakah display kosong
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Kodingan ini berfungsi untuk membersihkan display setelah 1.5 detik
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Kodingan ini berfungsi untuk mengevaluasi ekspresi matematika yang ada di display kalkulator
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Kodingan ini berfungsi untuk mengganti simbol persen (%) dengan pembagian 100 agar dapat dihitung
                    ); 
                    
                    //  Kodingan ini berfungsi untuk memeriksa apakah hasil perhitungan adalah angka yang valid (finite)
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Kodingan ini berfungsi untuk mengubah gambar status kalkulator menjadi gambar sukses
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Kodingan ini berfungsi untuk mengubah gambar status kalkulator menjadi gambar error
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kodingan ini berfungsi untuk menambahkan event listener pada setiap tombol kalkulator
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Kodingan ini berfungsi untuk menangani aksi berdasarkan nilai tombol yang ditekan (value)
                    switch(value) {
                        case 'C':
                            //  Kodingan ini berfungsi untuk menghapus semua isi pada display kalkulator
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Kodingan ini berfungsi untuk menghapus karakter terakhir pada display kalkulator
                            deleteLastChar();
                            break;
                        case '=':
                            //  Kodingan ini berfungsi untuk menghitung hasil dari ekspresi matematika yang ada di display kalkulator
                            calculateResult();
                            break;
                        default:
                            //  Kodingan ini berfungsi untuk menangani input default pada kalkulator
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kodingan ini berfungsi untuk menambahkan event listener pada dokumen untuk menangani input dari keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    