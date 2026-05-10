
// === Formatter tiền ===
const formatterVND = new Intl.NumberFormat("vi-VN");
const formatterUSD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});


// BÀI 1: QUẢN LÝ TUYỂN SINH
function tinhDiemUuTienKhuVuc(khuVuc) {
  switch (khuVuc) {
    case "A": return 2;
    case "B": return 1;
    case "C": return 0.5;
    default: return 0;
  }
}

function tinhDiemUuTienDoiTuong(doiTuong) {
  switch (doiTuong) {
    case "1": return 2.5;
    case "2": return 1.5;
    case "3": return 1;
    default: return 0;
  }
}

function xuLyTuyenSinh() {
  const diemChuan = parseFloat(document.getElementById("diemChuan").value);
  const diemMon1 = parseFloat(document.getElementById("diemMon1").value);
  const diemMon2 = parseFloat(document.getElementById("diemMon2").value);
  const diemMon3 = parseFloat(document.getElementById("diemMon3").value);
  const khuVuc = document.getElementById("khuVuc").value;
  const doiTuong = document.getElementById("doiTuong").value;

  const resultBox = document.getElementById("ketQuaTuyenSinh");
  resultBox.classList.add("show");

  if (isNaN(diemChuan) || isNaN(diemMon1) || isNaN(diemMon2) || isNaN(diemMon3)) {
    resultBox.innerHTML = `<div class="result-label">Kết quả</div><span class="rot">⚠ Vui lòng nhập đầy đủ điểm chuẩn và điểm 3 môn.</span>`;
    return;
  }

  const diemKhuVuc = tinhDiemUuTienKhuVuc(khuVuc);
  const diemDoiTuong = tinhDiemUuTienDoiTuong(doiTuong);
  const tongDiem = diemMon1 + diemMon2 + diemMon3 + diemKhuVuc + diemDoiTuong;

  if (diemMon1 === 0 || diemMon2 === 0 || diemMon3 === 0) {
    resultBox.innerHTML = `
      <div class="result-label">Kết quả</div>
      <span class="rot">❌ Bạn đã rớt.</span> Do có môn bị điểm 0.<br>
      <div class="info-line"><span class="info-label">Tổng điểm</span><span class="info-value">${tongDiem}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên khu vực</span><span class="info-value">+${diemKhuVuc}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên đối tượng</span><span class="info-value">+${diemDoiTuong}</span></div>
    `;
    return;
  }

  if (tongDiem >= diemChuan) {
    resultBox.innerHTML = `
      <div class="result-label">Kết quả</div>
      <span class="dau">✅ Bạn đã đậu!</span><br>
      <div class="info-line"><span class="info-label">Tổng điểm</span><span class="info-value">${tongDiem}</span></div>
      <div class="info-line"><span class="info-label">Điểm chuẩn</span><span class="info-value">${diemChuan}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên khu vực</span><span class="info-value">+${diemKhuVuc}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên đối tượng</span><span class="info-value">+${diemDoiTuong}</span></div>
    `;
  } else {
    resultBox.innerHTML = `
      <div class="result-label">Kết quả</div>
      <span class="rot">❌ Bạn đã rớt.</span> Tổng điểm chưa đạt điểm chuẩn.<br>
      <div class="info-line"><span class="info-label">Tổng điểm</span><span class="info-value">${tongDiem}</span></div>
      <div class="info-line"><span class="info-label">Điểm chuẩn</span><span class="info-value">${diemChuan}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên khu vực</span><span class="info-value">+${diemKhuVuc}</span></div>
      <div class="info-line"><span class="info-label">Điểm ưu tiên đối tượng</span><span class="info-value">+${diemDoiTuong}</span></div>
    `;
  }
}


// BÀI 2: TÍNH TIỀN ĐIỆN
function tinhTienDien() {
  const tenKhachHang = document.getElementById("tenKhachHang").value.trim();
  const soKw = parseFloat(document.getElementById("soKw").value);

  const resultBox = document.getElementById("ketQuaTienDien");
  resultBox.classList.add("show");

  if (!tenKhachHang || isNaN(soKw) || soKw < 0) {
    resultBox.innerHTML = `<div class="result-label">Kết quả</div><span class="rot">⚠ Vui lòng nhập tên khách hàng và số kW hợp lệ.</span>`;
    return;
  }

  let tienDien = 0;

  if (soKw <= 50) {
    tienDien = soKw * 500;
  } else if (soKw <= 100) {
    tienDien = 50 * 500 + (soKw - 50) * 650;
  } else if (soKw <= 200) {
    tienDien = 50 * 500 + 50 * 650 + (soKw - 100) * 850;
  } else if (soKw <= 350) {
    tienDien = 50 * 500 + 50 * 650 + 100 * 850 + (soKw - 200) * 1100;
  } else {
    tienDien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKw - 350) * 1300;
  }

  resultBox.innerHTML = `
    <div class="result-label">Kết quả</div>
    <div class="info-line"><span class="info-label">Khách hàng</span><span class="info-value">${tenKhachHang}</span></div>
    <div class="info-line"><span class="info-label">Số kW tiêu thụ</span><span class="info-value">${formatterVND.format(soKw)} kW</span></div>
    <div class="info-line"><span class="info-label">Tiền điện</span><span class="info-value">${formatterVND.format(tienDien)}đ</span></div>
  `;
}


// BÀI 3: TÍNH THUẾ THU NHẬP CÁ NHÂN
function tinhThueThuNhap() {
  const hoTen = document.getElementById("hoTen").value.trim();
  const tongThuNhapNam = parseFloat(document.getElementById("tongThuNhapNam").value);
  const soNguoiPhuThuoc = parseInt(document.getElementById("soNguoiPhuThuoc").value) || 0;

  const resultBox = document.getElementById("ketQuaThue");
  resultBox.classList.add("show");

  if (!hoTen || isNaN(tongThuNhapNam) || tongThuNhapNam < 0) {
    resultBox.innerHTML = `<div class="result-label">Kết quả</div><span class="rot">⚠ Vui lòng nhập đầy đủ họ tên và thu nhập hợp lệ.</span>`;
    return;
  }

  const GIAM_TRU_BAN_THAN = 4e+6;
  const GIAM_TRU_PHU_THUOC = 1.6e+6;

  const thuNhapChiuThue = tongThuNhapNam - GIAM_TRU_BAN_THAN - soNguoiPhuThuoc * GIAM_TRU_PHU_THUOC;

  let tienThue = 0;

  if (thuNhapChiuThue <= 0) {
    tienThue = 0;
  } else {
    const bacThue = [
      { moc: 60e+6, suat: 0.05 },
      { moc: 120e+6, suat: 0.10 },
      { moc: 210e+6, suat: 0.15 },
      { moc: 384e+6, suat: 0.20 },
      { moc: 624e+6, suat: 0.25 },
      { moc: 960e+6, suat: 0.30 },
      { moc: Infinity, suat: 0.35 },
    ];

    let thuNhapConLai = thuNhapChiuThue;
    let mocTruoc = 0;

    for (let i = 0; i < bacThue.length; i++) {
      const doRong = bacThue[i].moc - mocTruoc;

      if (thuNhapConLai <= 0) break;

      if (thuNhapConLai <= doRong) {
        tienThue += thuNhapConLai * bacThue[i].suat;
        thuNhapConLai = 0;
      } else {
        tienThue += doRong * bacThue[i].suat;
        thuNhapConLai -= doRong;
      }

      mocTruoc = bacThue[i].moc;
    }
  }

  resultBox.innerHTML = `
    <div class="result-label">Kết quả</div>
    <div class="info-line"><span class="info-label">Họ tên</span><span class="info-value">${hoTen}</span></div>
    <div class="info-line"><span class="info-label">Tổng thu nhập năm</span><span class="info-value">${formatterVND.format(tongThuNhapNam)}đ</span></div>
    <div class="info-line"><span class="info-label">Thu nhập chịu thuế</span><span class="info-value">${formatterVND.format(Math.max(thuNhapChiuThue, 0))}đ</span></div>
    <div class="info-line"><span class="info-label">Thuế TNCN phải trả</span><span class="info-value" style="color: ${tienThue > 0 ? '#f45c43' : '#38ef7d'}">${formatterVND.format(tienThue)}đ</span></div>
  `;
}

// BÀI 4: TÍNH TIỀN CÁP
function xuLyAnHienSoKetNoi() {
  const loai = document.getElementById("loaiKhachHang").value;
  const boxKetNoi = document.getElementById("boxSoKetNoi");

  if (loai === "doanhNghiep") {
    boxKetNoi.classList.remove("hidden");
  } else {
    boxKetNoi.classList.add("hidden");
  }
}

function tinhTienCap() {
  const maKH = document.getElementById("maKhachHang").value.trim();
  const loai = document.getElementById("loaiKhachHang").value;
  const soKenhCaoCap = parseInt(document.getElementById("soKenhCaoCap").value) || 0;

  const resultBox = document.getElementById("ketQuaTienCap");
  resultBox.classList.add("show");

  if (!maKH || !loai) {
    resultBox.innerHTML = `<div class="result-label">Kết quả</div><span class="rot">⚠ Vui lòng nhập mã khách hàng và chọn loại khách hàng.</span>`;
    return;
  }

  let tienCap = 0;
  let tenLoai = "";

  if (loai === "nhaDan") {
    tenLoai = "Nhà dân";
    tienCap = 4.5 + 20.5 + soKenhCaoCap * 7.5;
  } else if (loai === "doanhNghiep") {
    tenLoai = "Doanh nghiệp";
    const soKetNoi = parseInt(document.getElementById("soKetNoi").value) || 0;

    if (soKetNoi <= 0) {
      resultBox.innerHTML = `<div class="result-label">Kết quả</div><span class="rot">⚠ Vui lòng nhập số kết nối hợp lệ cho doanh nghiệp.</span>`;
      return;
    }

    let phiDichVuCoBan = 75;
    if (soKetNoi > 10) {
      phiDichVuCoBan = 75 + (soKetNoi - 10) * 5;
    }

    tienCap = 15 + phiDichVuCoBan + soKenhCaoCap * 50;
  }

  resultBox.innerHTML = `
    <div class="result-label">Kết quả</div>
    <div class="info-line"><span class="info-label">Mã khách hàng</span><span class="info-value">${maKH}</span></div>
    <div class="info-line"><span class="info-label">Loại khách hàng</span><span class="info-value">${tenLoai}</span></div>
    <div class="info-line"><span class="info-label">Tiền cáp</span><span class="info-value">${formatterUSD.format(tienCap)}</span></div>
  `;
}

window.onload = function () {
  document.getElementById("btnTuyenSinh").onclick = xuLyTuyenSinh;
  document.getElementById("btnTienDien").onclick = tinhTienDien;
  document.getElementById("btnTinhThue").onclick = tinhThueThuNhap;
  document.getElementById("btnTienCap").onclick = tinhTienCap;
  document.getElementById("loaiKhachHang").onchange = xuLyAnHienSoKetNoi;
};
