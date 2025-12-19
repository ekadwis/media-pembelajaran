const slides = [
  {
    image: "assets/images/materi1.jpg",
    judul: 'Dipengaruhi Hal Lain',
    text: "Pada kondisi tertentu suatu zat benda yakni padat, cair, dan gas mengalami perubahan wujud karena zat benda tersebut dalam kondisi tertentu yang di pengaruhi oleh panas, suhu, kelembapan, dan sebagainya",
  },
  {
    image: "assets/images/materi2.jpg",
    judul: 'Karakteristik Sifat Benda Padat',
    text: `
      Benda padat mempunyai sifat:
      <ol>
        <li>Dapat dipindahkan / di pegang tanpa mengubah bentuk asli</li>
        <li>Dapat diubah dengan perlakuan : diberi tekanan, digunting, di lipat, disobek dsb.</li>
        <li>Volumenya tetap, bentuk tetap.</li>
        <li>Contoh: pensil, buku, tas, meja dan lain-lain.</li>
      </ol>
    `,
  },
  {
    image: "assets/images/materi3.jpg",
    judul: 'Karakteristik Sifat Benda Cair',
    text: `
      Benda cair mempunyai sifat:
      <ol>
        <li>Bentuknya dapat berubah mengikuti wadahnya</li>
        <li>Mengalir dari tempat lebih tinggi ke tempat lebih rendah.</li>
        <li>Merambat melalui serat-serat.</li>
        <li>Volume tetap.</li>
        <li>Mengalir ke tempat yang lebih rendah.</li>
        <li>Contoh: air, minyak tanah, bensin dan lain-lain.</li>
      </ol>
    `,
  },
  {
    image: "assets/images/materi4.jpg",
    judul: 'Karakteristik Sifat Benda Gas',
    text: `
      Benda gas mempunyai sifat:
      <ol>
        <li>Dapat dirasakan tetapi tidak dapat dipegang.</li>
        <li>Jika dipindahkan, bentuknya menyerupai wadahnya.</li>
        <li>Volume dan bentuk berubah-ubah.</li>
        <li>Menekan ke segala arah.</li>
        <li>Contoh: uap air, uap minyak wangi, uap bensin dan lain-lain.</li>
      </ol>
    `,
  },
  {
    image: "assets/images/materi5.jpg",
    judul: 'Macam Macam Perubahan Wujud Benda (1)',
    text: `
      <ol>
        <li>Mencair <br> Mencair adalah bentuk perubahan wujud yang terjadi pada
        benda padat menjadi benda cair. Agar dapat terjadi perubahan
        wujud mencair maka memerlukan panas atau kalor yang
        mempengaruhi zat benda tersebut.
        </li>
        <li>Membeku <br> Membeku adalah bentuk perubahan wujud yang terjadi pada
        benda cair menjadi benda padat. Perubahan wujud membeku
        bisa dibilang kebalikan dari mencair. Itu artinya proses
        perubahan wujud dengan membekuakan melepaskan panas
        pada suhu yang dingin, berkebalikan dari mencair.
        </li>
      </ol>
    `,
  },
  {
    image: "assets/images/materi6.jpg",
    judul: 'Macam Macam Perubahan Wujud Benda (2)',
    text: `
      <ol>
        <li>Menguap <br> Menguap adalah bentuk perubahan wujud yang terjadi pada
        benda cair menjadi zat gas. Menguap adalah perubahan
        wujud yang memerlukan kalor atau pemanasan.
        </li>
        <li>Mengembun <br> Mengembun adalah bentuk perubahan wujud yang terjadi pada
        benda gas menjadi benda cair. Pengembunanterjadi pada gas di
        udara yang dingin atau suhu rendah menjadi butiran-butiran air.
        </li>
      </ol>
    `,
  },
  {
    image: "assets/images/materi7.jpg",
    judul: 'Macam Macam Perubahan Wujud Benda (3)',
    text: `
      <ol>
        <li>Menyublim <br> Menyublim adalah bentuk perubahan wujud yang terjadi pada
        benda padat menjadi material gas. Proses perubahan wujud
        dengan menyublim membutuhkan kalor atau energi panas agar
        benda padat tersebut bisa berubah menjadi molekul gas di udara.
        </li>
        <li>Mengkristal <br> Mengkristal adalah bentuk perubahan wujud yang terjadi
        pada material gas menjadi material yang lebih padat. Proses
        perubahan wujud ini terjadi karena adanya pelepasan energi
        panas atau kalor pada suhu yang lebih rendah dari benda.        
        </li>
      </ol>
    `,
  }
  // Tambahkan materi lainnya
];
  let currentSlide = 0;
  
  const imageContainer = document.querySelector('.image-container img');
  const judulContainer = document.querySelector('.content-container h2');
  const contentContainer = document.querySelector('.content-container p');
  const nextBtn = document.querySelector('#next-btn');
  
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
  
    // Update content
    imageContainer.src = slides[currentSlide].image;
    judulContainer.textContent = slides[currentSlide].judul;
  
    // Gunakan innerHTML untuk mendukung tag HTML di text
    contentContainer.innerHTML = slides[currentSlide].text;
  
    // Animasi gsap
    gsap.fromTo(imageContainer, { opacity: 0 }, { opacity: 1, duration: 1 });
  });