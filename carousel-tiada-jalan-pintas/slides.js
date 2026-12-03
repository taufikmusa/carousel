// carousel-palette VARIAN WARNA "Gold Luxury" (champagne ivory + emas antik + espresso). "Tiada jalan pintas untuk berjaya" (7 slaid, 1080x1350).
var PALETTE = { bg: '#F6EFDD', ink: '#1B1409', blue: '#9C6B0E', orange: '#C9A24B', hl: '#EAD59A', ghost: '#EBDDB5', muted: '#3a2f18', brush: ['#7A5208', '#C9A24B', '#1B1409', '#E8CE85', '#B08328'] };
var N = 7;
var ASSETS = { cover: 'cover.jpg', a: 'a.jpg', b: 'b.jpg', c: 'c.jpg', d: 'd.jpg', e: 'e.jpg', me: 'thumbs-up.png' };
var DK = '#1B1409', ST = '#9C6B0E';
var SLIDES = [
  function (x, i) {
    coverLayout(x, i, N, {
      num: '24', numSize: 760, numX: 120, numY: 1130,
      lines: [
        { p: [['Tiada jalan pintas', DK]], size: 112 },
        { p: [['untuk berjaya.', ST]], size: 128, lh: .94 },
        { p: [['Kisah Tun Dr. Mahathir', DK]], size: 48, lh: 1.3 },
        { p: [['ketika jadi doktor pelatih.', DK]], size: 48, lh: 1.1 },
      ],
      titleY: 400, im: 'cover', imH: 560, imBleed: 120,
    });
  },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Perkongsian 3 Disember 2026', title: [['DOKTOR PELATIH', DK], ['DI PULAU PINANG', ST]], size: 118, tagline: 'Tun Dr. Mahathir berkongsi di Facebook, latihan setahun: *enam bulan perubatan,* *enam bulan pembedahan.* Elaun hanya *400 dolar sebulan.*', im: 'a' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Latihan', title: [['24 JAM SEHARI,', DK], ['SELAMA SEMINGGU', ST]], size: 118, tagline: 'Tidur tak menentu, kerja siang dan malam. Tapi *beliau tak mengeluh.* Latihan mencabar itu dilihat sebagai *pengalaman yang membentuk diri.*', im: 'b' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Proses', title: [['DISIPLIN DAN', DK], ['KETAHANAN', ST]], size: 128, tagline: 'Menurut beliau, itulah yang *menyediakan dirinya* memikul tanggungjawab sebagai *menteri* dan akhirnya *Perdana Menteri.*', im: 'c' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Kita hari ini', title: [['TERLALU FOKUS', DK], ['PADA HASIL', ST]], size: 128, tagline: 'Mahu cepat pandai, cepat berjaya, cepat naik pangkat. Lupa bahawa *setiap kemahiran perlukan latihan,* *setiap pengalaman perlukan masa.*', im: 'd' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Ingat', title: [['KESUSAHAN BUKAN', DK], ['SIA-SIA', ST]], size: 128, tagline: 'Ada pengalaman yang nampak kecil hari ini, tapi *sedang membentuk kemampuan kita* untuk tanggungjawab yang lebih besar.', im: 'e' }); },
  function (x, i) { ctaLayout(x, i, N, { l1: 'TIADA JALAN', l2: 'PINTAS.', col: ST, size: 128, follow: 'Follow @taufik.pg', sub: 'Apa yang kita lalui hari ini *sedang mempersiapkan kita* untuk sesuatu yang lebih besar esok. Hargai proses, *teruskan menyimpan emas.*', im: 'me', imH: 560, strokes: ['#7A5208', '#C9A24B', '#1B1409', '#E8CE85', '#B08328'] }); },
];
