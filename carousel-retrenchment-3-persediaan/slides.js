// carousel-palette VARIAN WARNA "Black Metallic" (hitam arang + perak gunmetal). "Retrenchment: 3 Persediaan" (7 slaid, 1080x1350).
var PALETTE = { bg: '#0E1013', ink: '#F2F4F7', blue: '#A9B2BE', orange: '#4A525D', hl: '#3A414B', ghost: '#1A1E24', muted: '#C9CFD7', brush: ['#2B3038', '#6C7580', '#A9B2BE', '#E3E7EC', '#14171B'] };
var N = 7;
var ASSETS = { cover: 'cover.jpg', a: 'a.jpg', b: 'b.jpg', c: 'c.jpg', d: 'd.jpg', e: 'e.jpg', me: 'thumbs-up.png' };
var DK = '#F2F4F7', ST = '#A9B2BE';
var SLIDES = [
  function (x, i) {
    coverLayout(x, i, N, {
      num: '3', numSize: 1100, numX: 200,
      lines: [
        { p: [['Bukan satu dua', DK]], size: 112 },
        { p: [['syarikat sahaja', DK]], size: 112, lh: .94 },
        { p: [['yang buang pekerja.', ST]], size: 100, lh: .94 },
        { p: [['Ini perubahan besar dalam dunia kerja.', DK]], size: 48, lh: 1.3 },
      ],
      titleY: 400, im: 'cover', imH: 560, imBleed: 120,
    });
  },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Apa yang berlaku', title: [['SYARIKAT', DK], ['KECILKAN OPERASI', ST]], size: 118, tagline: 'Ada yang mahu *kurangkan kos.* Ada yang *susun semula organisasi.* Ada yang mahu naikkan produktiviti dengan bantuan *AI* dan automation.', im: 'a' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Realitinya', title: [['GAJI TETAP', DK], ['BUKAN JAMINAN', ST]], size: 128, tagline: 'Walaupun kita pekerja yang bagus, keputusan restructuring *tak semestinya bergantung pada prestasi individu.* Keputusan syarikat boleh berubah bila-bila masa.', im: 'b' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Persediaan 01', title: [['JANGAN BERHENTI', DK], ['BELAJAR', ST]], size: 118, tagline: 'Tingkatkan kemahiran dan *belajar guna teknologi baharu,* termasuk *AI.* Jenis kemahiran yang majikan perlukan sedang berubah.', im: 'c', fit: false }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Persediaan 02', title: [['BINA PENDAPATAN', DK], ['TAMBAHAN', ST]], size: 118, tagline: 'Jangan terlalu bergantung pada *satu sumber pendapatan* sahaja.', im: 'd' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Persediaan 03', title: [['BINA DANA', DK], ['KECEMASAN', ST]], size: 128, tagline: 'Sediakan *emergency fund* supaya ada *ruang bernafas* kalau berlaku sesuatu yang tak dijangka.', im: 'e' }); },
  function (x, i) { ctaLayout(x, i, N, { l1: 'JANGAN TUNGGU', l2: 'SURAT RETRENCH.', col: ST, size: 96, follow: 'Follow @taufik.pg', sub: 'Kita tak boleh kawal keputusan syarikat atau hentikan teknologi. Tapi kita *boleh kawal bagaimana kita bersedia.* Mula bina simpanan dari sekarang.', im: 'me', imH: 560, strokes: ['#2B3038', '#6C7580', '#A9B2BE', '#E3E7EC', '#14171B'] }); },
];
