// carousel-palette DEFAULT (biru lime). "Dividen ASB 2026: 6.00 sen seunit" (9 slaid, 1080x1350).
var N = 9;
var ASSETS = { cover: 'cover.jpg', asb: 'asb.jpg', a: 'a.jpg', b: 'b.jpg', c: 'c.jpg', d: 'd.jpg', e: 'e.jpg', f: 'f.jpg', me: 'thumbs-up.png' };
var BL = '#3040FF', DK = '#10121B';
var SLIDES = [
  function (x, i) {
    coverLayout(x, i, N, {
      num: '6',
      lines: [
        { p: [['Dividen ASB 2026', DK]], size: 92 },
        { p: [['6.00 sen', BL]], size: 170, lh: .9 },
        { p: [['seunit.', BL]], size: 130, lh: .9 },
        { p: [['Tertinggi dalam 7 tahun.', DK]], size: 66, lh: 1.05 },
      ],
      titleY: 440, im: 'cover', imH: 330,
    });
  },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Pengumuman PNB', title: [['TAHUN KEWANGAN', DK], ['31 DISEMBER 2026', BL]], tagline: '*6.00 sen seunit,* naik 0.25 sen daripada 5.75 sen tahun lepas. Kelas B (selepas zakat): *5.85 sen seunit.*', im: 'asb', fit: true }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Skala pengagihan', title: [['RM11.3 BILION', DK], ['11.9 JUTA UNIT', BL]], tagline: 'Jumlah pengagihan dianggarkan *RM11.3 bilion,* memberi manfaat kepada kira-kira *11.9 juta pemegang unit* di seluruh negara.', im: 'e' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Konteks tahun 2026', title: [['PASARAN', DK], ['MENCABAR', BL]], tagline: 'FBM KLCI turun sekitar *8.8%* setakat 11 Dis, tapi ASB catat *6.00%,* jauh melepasi purata FD 12 bulan Maybank *1.95%.* Pelaburan luar negara dinaikkan kepada *31.5%* (26.4% tahun lepas).', im: 'b' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Untuk pemegang unit Muslim', title: [['KELAS B,', DK], ['SELEPAS ZAKAT', BL]], tagline: 'Bagi yang pilih potongan zakat kolektif (*Zakat al-Mustaghallat*), kadar pengagihan dianggarkan *5.85 sen seunit.*', im: 'f' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Bila masuk akaun?', title: [['BUKAN TUNAI,', DK], ['UNIT BAHARU', BL]], tagline: 'Dikreditkan sebagai unit ASB baharu pada *1 Januari 2027.* Transaksi ASB *digantung sementara 26 hingga 31 Disember 2026.*', im: 'd' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Cara pengiraan', title: [['PURATA BAKI', DK], ['MINIMUM BULANAN', BL]], tagline: 'Baki purata *RM10,000* x 6.00 sen = *RM600* (RM585 selepas zakat). Baki *RM200,000* = *RM12,000.* Ini contoh pengiraan, bergantung baki sebenar.', im: 'a' }); },
  function (x, i) { itemLayout(x, i, N, { eyebrow: 'Yang lebih penting', title: [['TAPAK SIMPANAN,', DK], ['BUKAN PERATUS', BL]], tagline: 'Kadar tinggi pun *tak besar kesannya* kalau tapak simpanan kecil atau bocor setiap bulan. *Biar sikit asalkan istiqamah,* dan guna instrumen ikut matlamat sendiri.', im: 'c' }); },
  function (x, i) { ctaLayout(x, i, N, { l1: 'TAHNIAH,', l2: 'KEKAL KONSISTEN.', col: BL, follow: 'Follow @taufik.pg', sub: 'Tahniah kepada semua yang *konsisten sepanjang 2026.* Prestasi lalu bukan jaminan prestasi masa hadapan. Moga bermanfaat.', im: 'me', imH: 580, size: 100 }); },
];
