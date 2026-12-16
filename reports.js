// ============================================================
//  DAFTAR REPORT — edit file ini saja untuk menambah / mengubah link.
//  url   : link Google Sheets (boleh link /edit biasa). Kosongkan "" jika belum ada.
//  gid   : (opsional) id tab yang langsung dibuka.
//  group : nama kelompok kartu di dashboard.
//  short : label pendek di menu tombol (mis. "November").
//  locked: true = terkunci, tidak bisa diklik.
//  Urutan: November dulu, lalu Desember.
// ============================================================
window.REPORTS = [
  {
    group: "Control Tower",
    title: "Control Tower November",
    short: "November",
    desc: "Sisa AWB incoming November yang belum end status per DP.",
    url: "https://docs.google.com/spreadsheets/d/1GgnJA_j-NzjWqsfXFAXBvKARq6ux2Tk9VR0xs-NXERk/edit",
    tag: "CT"
  },
  {
    group: "Control Tower",
    title: "Control Tower Desember",
    short: "Desember",
    desc: "AWB belum end status per DP (11 DP area MAX, termasuk KOTA) — incoming Desember, warna status & STUCK.",
    url: "https://docs.google.com/spreadsheets/d/1JujYVBPidH2d3I9AUvCasphnGFdd9dXqLZN7Igt5NsI/edit",
    tag: "CT"
  },
  {
    group: "Control Tower",
    title: "Control Tower KOTA",
    short: "KOTA",
    desc: "CT kota TTE07, TTE02, TTE08 (tab NOV / DES).",
    url: "https://docs.google.com/spreadsheets/d/1A7i2VLvPT6qzXT6YrtQObagEsCG0MKcS0-tcp5_NB_M/edit",
    tag: "CT"
  },
  {
    group: "Sprinter",
    title: "TTD Sprinter November",
    short: "November",
    desc: "Total DELIV & TTD harian per sprinter (tab TTD SPRINTER, Data Progress Rekrut Sprinter Nov 2026).",
    url: "https://docs.google.com/spreadsheets/d/1AYQQMxn4e5PJl-mTf-G4f4nPaYFK0OCWfwobE9XqQSs/edit",
    gid: "2",
    tag: "TTD"
  },
  {
    group: "Sprinter",
    title: "TTD Sprinter Desember",
    short: "Desember",
    desc: "Total DELIV & TTD harian per sprinter, tab per DP (Data Progress Rekrut Sprinter Des 2026).",
    url: "https://docs.google.com/spreadsheets/d/1jovDa0VEXfneh-c_l-WSW4FbFXytE350fF45ybAfDI4/edit",
    tag: "TTD"
  },
  {
    group: "Data Incoming per Hari",
    title: "Data Incoming per Hari November",
    short: "November",
    desc: "Rekap incoming AWB per hari, 11 DP — November 2026.",
    url: "https://docs.google.com/spreadsheets/d/1YS4SzCSJFR8_4byQvR0XCIq8kembaus4sqI9su3BUZY/edit",
    tag: "INCOMING"
  },
  {
    group: "Data Incoming per Hari",
    title: "Data Incoming per Hari Desember",
    short: "Desember",
    desc: "Rekap incoming AWB per hari, 11 DP — ringkasan + tab per DP.",
    url: "https://docs.google.com/spreadsheets/d/1eq5jlOV0ym0lJnllEUPO3wawFjbAC-XMu2hO7rOtX5I/edit",
    tag: "INCOMING"
  },
  {
    group: "CC",
    title: "Report CC",
    short: "Report CC",
    desc: "Rekap arbitrase / tiket CC per DP.",
    url: "",            // dikunci: link sengaja tidak dicantumkan di web publik
    locked: true,
    tag: "CC"
  }
];
