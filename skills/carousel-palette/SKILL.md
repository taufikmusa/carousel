---
name: carousel-palette
description: 'Carousel IG 1080x1350 gaya KAD PALET / SWISS EDITORIAL (rujukan "5 Color Palette to level up your design", 7 slaid). Latar kertas krim, NOMBOR WATERCOLOUR GERGASI di cover, tajuk Inter 900 super tebal rapat (2 warna: hitam + warna aksen), eyebrow huruf besar jarak lebar ("PALETTE 01"), tagline ringkas, kotak gambar lukisan/foto empat segi tepat, baris swatch 4 warna + kod hex mono, "SAVE THIS PALETTE" di bawah, CTA "SAVE IT FOR LATER." dengan potret outline putih atas coretan berus kering. Guna bila Taufik sebut "carousel palette", "gaya swiss", "gaya kad warna", "macam 5 color palette", atau attach gambar + copywriting dan minta 7 slaid gaya ni. Handle @taufik.pg. BERBEZA daripada carousel-editorial (nombor oren + tulisan tangan) dan carousel-thumbnail (gelap).'
---

# carousel-palette — krim, tipografi tebal, seni dilukis (1080x1350)

Rujukan gaya: `references/rujukan/01..07.jpg` (carousel @zbalosch, 7 slaid; gaya sahaja — jangan salin kandungan/burung).

## Resipi gaya
- **Kertas krim `#F3EFE7`** + grain halus. Dakwat `#121212`. Aksen ikut slaid (biru `#2A4BA0`, oren `#EE8130`, atau warna palet topik).
- **Header setiap slaid**: `02 / 07` kiri, `@taufik.pg` kanan (cover ada garis nipis di tengah). TIADA footer pil.
- **Tajuk**: Inter 900, tracking −4.5%, baris 1 hitam + baris 2 berwarna aksen (`"& CREAM"` gaya). Eyebrow di atas: `PALETTE 01` huruf besar, jarak lebar. Tagline 3 perkataan bertitik ("Calm. Grounded. Natural.") di bawah tajuk.
- **Gambar**: kotak segi tepat tajam (tiada bucu bulat/bayang), ~920×620, gaya lukisan/foto. Di bawahnya **4 swatch** + kod hex mono, kemudian `SAVE THIS PALETTE`.
- **Cover**: digit/perkataan watercolour pucat gergasi (bocor keluar kanvas), tajuk hitam besar bertindih digit, baris kecil dengan 2-3 perkataan oren, **cutout** (PNG lutsinar) di kanan bawah bertindih digit.
- **CTA (slaid terakhir)**: `SAVE IT` hitam / `FOR LATER.` biru, `Follow @taufik.pg`, coretan berus kering warna palet, **potret Taufik outline putih** di atasnya.

## Fail
```
assets/template/  engine.js (JANGAN EDIT) · slides.js (CONTOH — tulis semula) · index.html · render.js · fonts/
scripts/new_carousel.sh   salin template + jana potret sticker
references/rujukan/       7 tangkapan skrin rujukan
```

## Aliran kerja
1. `sh skills/carousel-palette/scripts/new_carousel.sh carousel-<topik> thumbs-up` (pose dari `assets/README.md`).
2. Gambar dari Taufik (attach) → simpan ke `carousel-<topik>/img/` (PNG lutsinar untuk cover cutout). Tiada gambar spesifik → `cp assets/emas/<fail>.jpg carousel-<topik>/img/` (baca `assets/README.md`).
3. Tulis `slides.js`: `var N`, `var ASSETS={key:'fail'}`, `var SLIDES=[fn(x,i)...]` — guna layout: `coverLayout`, `itemLayout`, `ctaLayout` (lihat contoh).
4. `cd carousel-<topik> && node render.js` → `out/01..0N.jpg` + `out/panorama.png`. Semak semua slaid (`montage`), betulkan teks terpotong/bertindih.
5. Hantar `out/0*.jpg` TERUS dalam chat (SendUserFile). Commit kod sahaja (out/ di-gitignore).

## Layout API
- `coverLayout(x,i,N,{num, numCol, numX, numY, numSize, lines:[{p:[[teks,warna]],size,lh}], titleY, im, imH, imBleed, imDrop})`
- `itemLayout(x,i,N,{eyebrow, title:[[baris1,warna],[baris2,warna]], size(=140), tagline, hl, im, fx, fy, sw:[{c,t,tc,line}], caption})` — tanpa `sw`, gambar jadi lebih tinggi. `sw` (swatch), `caption` & label hex `l` OPSYENAL — DEFAULT: TIADA. Taufik tak nak swatch, kod hex, atau "SAVE THIS PALETTE"; letak hanya jika diminta.
- `ctaLayout(x,i,N,{l1,l2,col,follow,sub,im,imH,size,strokes:[warna...]})  (sub = perenggan kecil bawah "follow")`
- Primitif: `header` `richLine` `titleStack` `eyebrow` `tagline` `caption` `ghost` `brushStroke` `artBox` `cutoutBR` `cutoutBC` `swatches` `txt` `tw`.
- `swatches` boleh jadi "chip" bukan warna sahaja: `t` = teks dalam kotak (cth `5g`), `l` = label bawah, `line:1` = garis halus untuk warna cerah.

## Tukar font tajuk
Default Inter 900. Untuk rupa lain, baris pertama `slides.js`: `var HEAD = {family:'BR', file:'BricolageGrotesque-800.ttf', w:800, ls:-.03};` (`family` nama bebas, `file` dari `assets/fonts/`, `ls` = jarak huruf × saiz). Pilihan menarik: Bricolage Grotesque, Archivo Black, Montserrat 900, Unbounded, Syne, Fraunces, DM Serif Display, Bebas Neue, Big Shoulders (lihat `assets/README.md`). Font kondens (Bebas/Oswald/Big Shoulders): `ls:0`, besarkan `size` ~25%. Font baru: `sh assets/add_font.sh "Nama Font"`.

## Peraturan
- **Highlight WAJIB**: dalam `tagline`/`sub`, bungkus 2–4 frasa penting dengan `*...*` (tebal + penanda highlighter warna `hl`, default oren). Elak mata bosan tengok perenggan kosong.
- 7 slaid default: 1 cover + 5 isi + 1 CTA (ikut N dari copywriting). Satu idea satu slaid.
- Warna aksen tajuk & swatch **selaras dengan gambar** slaid tu (macam rujukan: tiap slaid ada palet sendiri). Kalau swatch diminta: tanpa label hex kecuali diminta, warna mesti benar-benar dari gambar — ambil sampel dengan `convert img.jpg -resize 1x1 txt:` / kuantisasi kalau perlu.
- Potret Taufik HANYA di slaid CTA (outline putih wajib). Cover & isi tanpa potret.
- Ayat dari copywriting Taufik; jangan tambah fakta. Teks rekaan (tagline/caption) senaraikan dalam laporan. Angka/harga hanya dari Taufik atau sumber bertarikh.
- Bahasa Melayu Malaysia; istilah teknikal kekal English.

## WARNA — DEFAULT = Electric Studio (biru + lime)
**Peraturan Taufik:** bila dia beri copywriting TANPA sebut warna → guna palet DEFAULT **Electric Studio** (tiada `var PALETTE` perlu): `{bg:'#F5F5F0', ink:'#10121B', blue:'#3040FF', orange:'#C8E83A'}`, highlighter `#DFFF70`, digit cover `#AAB2FF`, berus CTA biru/lime/hitam/biru muda. Enjin sudah bawa nilai ini (`K` dalam engine.js).
Bila dia sebut NAMA WARNA sahaja ("warna quiet luxury", "plum & rose", "fresh signal", "cream coffee") → gaya/susun atur SAMA, tukar palet dengan meletak baris ini di atas slides.js, dan kekalkan semua variasi lain. Tangkapan skrin palet 4 hex → petakan: primary→blue, accent→orange/highlighter, dark→ink, light→bg.
Nota: `*kata*` di tagline = highlighter; baris tajuk 2 guna `blue`; bila `var PALETTE` dipakai, highlighter = `orange` (atau `hl` jika diberi), digit cover/berus lalai palet lama kecuali `ghost`/`brush`/`numCol`/`strokes` diberi.

Salin-tampal (nama → baris PALETTE):
| Nama | Baris untuk slides.js |
|---|---|
| **Electric Studio (DEFAULT, biru lime)** | tiada — tak perlu `var PALETTE` |
| **Quiet Luxury** (merah tua + emas, topik emas/premium) | `var PALETTE = { bg:'#F4EDE3', ink:'#222022', blue:'#630002', orange:'#BDA174', muted:'#3b3639' };` CTA strokes `[RD,GD,DK,'#E4D7BE','#8a1a1c']`, `numCol:'#E4D7BE'` |
| **Fresh Signal** (hijau + koral) | `var PALETTE = { bg:'#F8F5EC', ink:'#006638', blue:'#FF784F', orange:'#C6CE76' };` digit `#D6DB9C` |
| **Cream & Dark Coffee** | `var PALETTE = { bg:'#FFFEC5', ink:'#39241F', blue:'#8A5A44', orange:'#E8DB7E' };` |
| **Plum & Rose** (kahwin/wanita) | `var PALETTE = { bg:'#F5EEE8', ink:'#1a1220', blue:'#462B52', orange:'#E7C9D2', muted:'#3a2f40' };` baris tambahan `#A77B9E`, strokes `[PL,MV,RS,'#6b4a7a','#d9b3c0']` |
| **Lime Cream & Vintage Grape** (palet Taufik: lime #DDEA78 + ungu anggur #433455) | `var PALETTE = { bg:'#DDEA78', ink:'#433455', blue:'#6B4F8F', orange:'#F2F8B8', hl:'#F2F8B8', ghost:'#CBDB5C', muted:'#4e4062', brush:['#433455','#F2F8B8','#6B4F8F','#9A86B5','#2B2138'] };` CTA `strokes` sama dengan `brush` |
| **Gold** (ivori + emas + coklat gelap; Taufik sebut "palette gold" tanpa gambar, jadi aku reka: boleh ubah bila dia beri hex) | `var PALETTE = { bg:'#FBF7EC', ink:'#1F1A10', blue:'#A8780F', orange:'#E9CF7A', hl:'#F3E3A5', ghost:'#F0E2B0', muted:'#3a3220', brush:['#A8780F','#E9CF7A','#1F1A10','#CDA24A','#F3E3A5'] };` |
| **Gold Shining** (krim hangat + kuning emas terang berkilau + coklat gelap; Taufik sebut "gold yellow shining" tanpa gambar, jadi aku reka; lebih terang daripada Gold) | `var PALETTE = { bg:'#FFF8DC', ink:'#2A1D00', blue:'#C98A00', orange:'#FFD84D', hl:'#FFE680', ghost:'#FFE98A', muted:'#4a3a10', brush:['#E8A900','#FFD84D','#2A1D00','#FFEFA0','#B87A00'] };` CTA `strokes` sama dengan `brush`. Contoh: 3 posisi dunia emas |
| **Purple Metallic** (lavender perak + ungu violet + ungu gelap + berus perak; Taufik sebut "purple shining metallic" tanpa gambar, jadi aku reka; lebih berkilau daripada Purple) | `var PALETTE = { bg:'#EFEAF8', ink:'#1A0F2E', blue:'#5B2BB8', orange:'#B9A4EE', hl:'#D9CCF7', ghost:'#DCD2F2', muted:'#3a2f55', brush:['#5B2BB8','#B9A4EE','#1A0F2E','#C9CED6','#8C6BE0'] };` CTA `strokes` sama dengan `brush`. Contoh: emas vs ASB vs Tabung Haji |
| **White Metallic** (putih perak + kelabu keluli + berus perak; Taufik sebut "white metallic" tanpa gambar, jadi aku reka; lebih putih daripada Metallic Silver) | `var PALETTE = { bg:'#FAFBFC', ink:'#15181E', blue:'#4A5568', orange:'#D5DAE1', hl:'#E1E5EB', ghost:'#E9ECF1', muted:'#2f343d', brush:['#9AA3B0','#D5DAE1','#15181E','#5A6270','#EEF1F5'] };` CTA `strokes` sama dengan `brush`. Contoh: pekerja kilang simpan emas |
| **Black Metallic** (hitam arang + perak gunmetal + berus kelabu; Taufik sebut "hitam metallic" tanpa gambar, jadi aku reka; latar GELAP, teks cerah) | `var PALETTE = { bg:'#0E1013', ink:'#F2F4F7', blue:'#A9B2BE', orange:'#4A525D', hl:'#3A414B', ghost:'#1A1E24', muted:'#C9CFD7', brush:['#2B3038','#6C7580','#A9B2BE','#E3E7EC','#14171B'] };` CTA `strokes` sama dengan `brush`; tetapkan `DK='#F2F4F7'`, `ST='#A9B2BE'`. Contoh: retrenchment 3 persediaan |
| **Gold Luxury** (champagne ivory + emas antik + espresso + berus emas; Taufik sebut "gold luxury" tanpa gambar, jadi aku reka; lebih matang/gelap daripada Gold) | `var PALETTE = { bg:'#F6EFDD', ink:'#1B1409', blue:'#9C6B0E', orange:'#C9A24B', hl:'#EAD59A', ghost:'#EBDDB5', muted:'#3a2f18', brush:['#7A5208','#C9A24B','#1B1409','#E8CE85','#B08328'] };` CTA `strokes` sama dengan `brush`. Contoh: tiada jalan pintas |
| **Hitam Metallic Exclusive** (latar hitam, teks silver, tajuk champagne; latar GELAP) | `var PALETTE = { bg:'#0E0E10', ink:'#ECEDEF', blue:'#CDB87A', orange:'#3A3C42', hl:'#3A3C42', ghost:'#1C1D21', muted:'#C7CAD1', brush:['#B9BEC7','#CDB87A','#ECEDEF','#6E727B','#3A3C42'] };` `ctaLayout` `strokes` sama dengan `brush`. Contoh: ansuran kereta |
| **Red Cherry** (ceri merah + burgundy gelap + blush; Taufik sebut "red cherry" tanpa gambar, jadi aku reka) | `var PALETTE = { bg:'#FDF4F2', ink:'#2A0A10', blue:'#C2102E', orange:'#F7CFD3', hl:'#F9D5D8', ghost:'#F7DADC', muted:'#4a2a30', brush:['#C2102E','#F7CFD3','#2A0A10','#E4566B','#8E0B22'] };` Contoh: kad Pokémon |
| **Purple** (violet + lavender; Taufik sebut "purple" tanpa gambar, jadi aku reka; Plum & Rose pula ungu gelap + ros) | `var PALETTE = { bg:'#F5F1FB', ink:'#1E1433', blue:'#6B3FD4', orange:'#CDB8F5', hl:'#E3D6FA', ghost:'#E6DCF7', muted:'#3b2f55', brush:['#6B3FD4','#CDB8F5','#1E1433','#9B7CE8','#3E2380'] };` |
| **Pink** (pink lembut, sesuai topik anak/keluarga; Taufik sebut "pink nice for child" tanpa gambar, jadi aku reka) | `var PALETTE = { bg:'#FFF3F6', ink:'#3A1B2A', blue:'#E0457B', orange:'#FFC9D9', hl:'#FFD9E5', ghost:'#FFE1EA', muted:'#5a3446', brush:['#E0457B','#FFC9D9','#3A1B2A','#F59BB8','#B02358'] };` Contoh: anak tiru teladan |
| **Metallic Silver** (kelabu perak + arang; Taufik sebut "metallic silver" tanpa gambar, jadi aku reka) | `var PALETTE = { bg:'#EEF0F3', ink:'#1B1E24', blue:'#5A6270', orange:'#C9CED6', hl:'#D9DDE4', ghost:'#E1E4E9', muted:'#343942', brush:['#8E96A3','#C9CED6','#1B1E24','#5A6270','#E4E7EC'] };` Contoh: silver vs emas |
| **Bright Yellow** (kuning terang + arang; baris tajuk 2 coklat emas kerana PUTIH tak terbaca atas kuning; Taufik tanpa gambar, jadi aku reka) | `var PALETTE = { bg:'#FFE94A', ink:'#15130A', blue:'#7A5A00', orange:'#FFF7B0', hl:'#FFF7B0', ghost:'#FFD91F', muted:'#2a2610', brush:['#15130A','#FFF7B0','#FFFFFF','#B8A100','#3a3412'] };` |
| **Krim Biru Oren (asal)** | `var PALETTE = { bg:'#F3EFE7', ink:'#121212', blue:'#2A4BA0', orange:'#EE8130', muted:'#3a3a3a' };` |
Palet baru daripada Taufik → tambah baris dalam jadual ini + commit.

Contoh projek: KWSP, kos kahwin, duit anak (Quiet Luxury), dealer pasif, harga rumah (default).

## Tangkapan skrin / graf Taufik
`itemLayout(..., { im:'graf', fit:true })` = paparan CONTAIN (tak dipotong) atas kotak putih. Guna untuk screenshot harga GAP dan graf emas (potong dahulu ruang kosong/dropdown dengan PIL supaya lebih besar). Letak sumber + tarikh dalam tagline; data bertarikh.
