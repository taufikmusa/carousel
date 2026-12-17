// carousel-palette VARIAN "Red Cherry". "Dividen ASB 6.00%: pengajaran kepelbagaian aset" (9 slaid, 1080x1350).
var PALETTE = { bg: '#FDF4F2', ink: '#2A0A10', blue: '#C2102E', orange: '#F7CFD3', hl: '#F9D5D8', ghost: '#F7DADC', muted: '#4a2a30', brush: ['#C2102E', '#F7CFD3', '#2A0A10', '#E4566B', '#8E0B22'] };
var N = 9;
var ASSETS = { cover: 'cover.jpg', asb: 'asb.jpg', a: 'a.jpg', b: 'b.jpg', c: 'c.jpg', d: 'd.jpg', e: 'e.jpg', f: 'f.jpg', g: 'g.jpg', me: 'thumbs-up.png' };
var CH = '#C2102E', DK = '#2A0A10';
var SLIDES = [
  function (x, i) {
    coverLayout(x, i, N, {
      num: '6',
      numCol: '#F7DADC',
      lines: [
        { p: [['Dividen ASB', DK]], size: 120 },
        { p: [['6.00%.', CH]], size: 190, lh: .9 },
        { p: [['Ada benda lain', DK]], size: 88, lh: 1.0 },
        { p: [['yang lebih menarik.', CH]], size: 88, lh: 1.0 },
      ],
      titleY: 440, im: 'cover', imH: 330,
    });
  },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Pengumuman PNB', title: [['6.00 SEN', DK], ['SEUNIT', CH]], tagline: 'Kadar *tertinggi dalam 7 tahun.* RM11.3 bilion untuk *11.9 juta pemegang unit.* Kelas B selepas zakat: 5.85 sen seunit.', im: 'asb', fit: true }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Realiti pasaran 2026', title: [['KLCI TURUN 8.8%,', DK], ['ASB TETAP 6.00%', CH]], tagline: 'FBM KLCI turun sekitar *8.8%* setakat 11 Dis. Biasanya pulangan terkesan. Tapi ASB tetap 6.00%, jauh meninggalkan purata FD 12 bulan *sekitar 1.95%.*', im: 'b' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Jawapannya', title: [['KEPELBAGAIAN', DK], ['(DIVERSIFICATION)', CH]], size: 84, tagline: 'Pelaburan luar negara PNB dinaikkan kepada *31.5%* (26.4% setahun lalu). Tak letak *semua telur dalam satu bakul:* bila pasaran tempatan perlahan, aset global bantu seimbangkan pulangan.', im: 'c' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Kewangan peribadi pun sama', title: [['JANGAN BERGANTUNG', DK], ['PADA SATU SUMBER', CH]], tagline: 'Gaji okey rasa selesa, satu pelaburan naik rasa semua lancar. Tapi *ekonomi ada kitaran,* pasaran ada musim naik dan turun.', im: 'd' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Pengajaran terbesar', title: [['BUKAN BERAPA', DK], ['KITA DAPAT', CH]], tagline: 'Tapi *cara PNB menguruskan risiko.* Tak tunggu pasaran jatuh baru kalut, tapi *meluaskan portfolio lebih awal* supaya bila satu bahagian teruji, yang lain menampung.', im: 'e' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Untuk kewangan keluarga', title: [['SUSUNAN YANG', DK], ['SEIMBANG', CH]], tagline: 'ASB, simpanan kecemasan tunai, harta tanah atau aset fizikal: yang penting ialah *susunan seimbang* dan *tak terlalu rapuh* bila ekonomi berubah.', im: 'g' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Tarikh penting', title: [['26 - 31 DISEMBER', DK], ['DIGANTUNG', CH]], tagline: 'Urus niaga ASB ditutup sementara 26 hingga 31 Dis 2026. Dividen *dikreditkan 1 Januari 2027.*', im: 'f' }); },
  function (x, i) { ctaLayout(x, i, N, { l1: 'KEWANGAN KITA', l2: 'CUKUP SEIMBANG?', col: CH, follow: 'Follow @taufik.pg', sub: 'Kalau “pasaran” hidup kita sendiri menguji tahun depan, adakah kewangan kita *tersusun dan seimbang?* Prestasi lalu bukan jaminan masa hadapan.', im: 'me', imH: 580, size: 104 }); },
];
