// ============================================================
//  DAFTAR REPORT — edit file ini saja untuk menambah / mengubah link.
//  url  : link Google Sheets (boleh link /edit biasa). Kosongkan "" jika belum ada.
//  gid  : (opsional) id tab yang langsung dibuka.
//  group: nama kelompok kartu di dashboard.
// ============================================================
window.REPORTS = [
  {
    group: "Control Tower",
    title: "Control Tower Desember",
    desc: "AWB belum end status per DP (8 DP area MAX) — incoming Desember, warna status & STUCK.",
    url: "https://docs.google.com/spreadsheets/d/1JujYVBPidH2d3I9AUvCasphnGFdd9dXqLZN7Igt5NsI/edit",
    tag: "CT"
  },
  {
    group: "Control Tower",
    title: "Control Tower November",
    desc: "Sisa AWB incoming November yang belum end status per DP.",
    url: "https://docs.google.com/spreadsheets/d/1GgnJA_j-NzjWqsfXFAXBvKARq6ux2Tk9VR0xs-NXERk/edit",
    tag: "CT"
  },
  {
    group: "Control Tower",
    title: "Control Tower KOTA",
    desc: "CT kota TTE07, TTE02, TTE08 (tab NOV / DES).",
    url: "https://docs.google.com/spreadsheets/d/1A7i2VLvPT6qzXT6YrtQObagEsCG0MKcS0-tcp5_NB_M/edit",
    tag: "CT"
  },
  {
    group: "Sprinter",
    title: "TTD Sprinter Desember",
    desc: "Total DELIV & TTD harian per sprinter, tab per DP (Data Progress Rekrut Sprinter Des 2026).",
    url: "https://docs.google.com/spreadsheets/d/1jovDa0VEXfneh-c_l-WSW4FbFXytE350fF45ybAfDI4/edit",
    tag: "TTD"
  },
  {
    group: "Progress Paket",
    title: "Progress Paket Harian Desember",
    desc: "Rekap incoming AWB per hari, 8 DP — ringkasan + tab per DP.",
    url: "https://docs.google.com/spreadsheets/d/1eq5jlOV0ym0lJnllEUPO3wawFjbAC-XMu2hO7rOtX5I/edit",
    tag: "HARIAN"
  },
  {
    group: "Progress Paket",
    title: "Progress Paket Harian November",
    desc: "Rekap incoming AWB per hari, 8 DP — November 2026.",
    url: "https://docs.google.com/spreadsheets/d/1YS4SzCSJFR8_4byQvR0XCIq8kembaus4sqI9su3BUZY/edit",
    tag: "HARIAN"
  },
  {
    group: "Progress Paket",
    title: "Longtail KPI MAX",
    desc: "AWB belum END STATUS ≥ 6 hari.",
    url: "https://docs.google.com/spreadsheets/d/1J5Zo0Jktvl-omUC_b9igZrXS2Z1YKu1sutFHmerT7x0/edit",
    tag: "KPI"
  },
  {
    group: "Customer Care",
    title: "Report CC",
    desc: "Rekap arbitrase / tiket CC per DP.",
    url: "https://docs.google.com/spreadsheets/d/1bj0k8sR1_c_UKWaaqD8EDf7W6AYODWKf3exaSOeXyY8/edit",
    tag: "CC"
  }
];
