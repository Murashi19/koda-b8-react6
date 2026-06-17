export const articles = [
    {
        id: 1,
        username: "fahrulseptiana",
        slug: "bootstrapping-project-codeigniter4-menggunakan-docker",
        title: "Bootstrapping Project CodeIgniter4 menggunakan Docker",
        body: `Docker merupakan platform containerization yang membantu developer menjalankan aplikasi dalam lingkungan yang konsisten di berbagai sistem operasi.\n\nPada pengembangan aplikasi CodeIgniter4, Docker dapat digunakan untuk mengurangi masalah perbedaan konfigurasi antar komputer developer maupun server production.\n\nMengapa Menggunakan Docker?\n\nBeberapa keuntungan menggunakan Docker:\n- Environment development yang konsisten\n- Setup project lebih cepat\n- Mudah dibagikan ke tim\n- Mengurangi konflik dependency\n- Proses deployment lebih terstruktur\n\n # Persiapan Project\nSebelum memulai, pastikan sudah menginstall:\n- Docker Desktop\n- Docker Compose\n- Git\n- Composer\nStruktur project yang digunakan:\nproject/\n├── app/\n├── public/\n├── writable/\n├── Dockerfile\n└── docker-compose.yml\n# Membuat Dockerfile\nDockerfile digunakan untuk mendefinisikan environment PHP yang akan digunakan oleh aplikasi CodeIgniter4.\nContainer akan melakukan:\n- Install PHP\n- Install extension yang dibutuhkan\n- Menyalin source code\n- Menjalankan web server\n\n # Konfigurasi Docker Compose\nDocker Compose membantu menjalankan beberapa service sekaligus seperti:\n- PHP Application\n- Nginx\n- MySQL\nDengan satu perintah:\ndocker compose up -d\nseluruh service dapat dijalankan secara otomatis.\n\n # Menjalankan Aplikasi\nSetelah container berhasil dibuat:\n1. Build image Docker\n2. Jalankan container\n3. Akses aplikasi melalui browser\n4. Pastikan seluruh service berjalan normal\n\n # Kesimpulan\nDocker membuat proses pengembangan CodeIgniter4 lebih mudah, konsisten, dan mudah dipindahkan antar lingkungan development maupun production.\n`
    }


];