/**
 * DỮ LIỆU & ENGINE TÍNH TOÁN CHÂN LINH NHÂN ĐỘN (Trang 6–25)
 * Bản cập nhật tích hợp đầy đủ:
 * 1. Tổng quan cung & Luận việc theo Khí đơn của Giờ (Trang 6–9)
 * 2. Hàm tính Tuổi Mụ & Can Chi (tuoiMu = (namXem - namSinh) + 1)
 * 3. Logic Bonus Cách 3: Tính quẻ chi tiết cho cá nhân (Tiên Thiên, Lạc Thư, Cung Phi, Hào Nguyên Đường, Hào Động) (Trang 9–11)
 * 4. Logic Bonus Cửu Diệu Tinh & Chân Linh Nhân Độn 4 Bước (Trang 12–14)
 * 5. Trọn vẹn 36 Cách Cục & Giảng giải mở rộng (Trang 6, 15–20)
 * 6. Thơ phú, luận giải chi tiết & kiêng kỵ 9 Sao Cửu Diệu (Phần P.V.C. sưu tầm thêm, Trang 21–25)
 * 7. Tự động gắn Form Nhập Tuổi & Bảng Kết Quả Bonus trực tiếp lên giao diện chan_linh_nhan_don.html
 */

window.CHAN_LINH_DATA = window.CHAN_LINH_DATA || {
  tongQuanCung: {},
  cachCuc36: {},
  giangGiaiTrang6: {},
  loaiViec: {
    cau_tai: {},
    cho_tin: {},
    xuat_hanh: {},
    hon_nhan: {},
    nguoi_den: {},
    tin_tuc: {},
    quy_nhan: {}
  }
};

// ==================== 1. TỔNG QUAN CUNG & CÁC LOẠI VIỆC (TRANG 6–9) ====================
window.CHAN_LINH_DATA.tongQuanCung["NGUYÊN CÁT"] =
  "Nguyên cát chủ sự đầy đủ phong mãn, sung túc ứng hợp với việc làm đại sự trong cuộc đời. Phép này các thầy địa lý dùng cho việc điểm huyệt (bước theo bước huyết thống chuẩn xác 85% - 90%, ý nghĩa còn chi phối bởi các quẻ của nó).";

window.CHAN_LINH_DATA.giangGiaiTrang6 = {
  "NGUYÊN CÁT - NGUYÊN CÁT":
    "Chỉ làm việc đại sự, không làm tiểu sự, chỉ hợp với bậc đại nhân. Không hợp với bậc tiểu nhân.",
  "NGUYÊN CÁT - ĐẠI AN":
    "Nguyên cát chủ về động, Đại an chủ về tĩnh. Trời đất động, cá nhân tĩnh. Bất hợp lý. Tai nạn. Không nên dùng, trừ khi dùng cho việc đấu tranh, đánh nhau.",
  "NGUYÊN CÁT - PHÁ BẠI":
    "Chủ về được những cái thực khí (không hợp với hội hè, đình đám, ăn uống chơi bời) vì đặc trưng Nguyên cát (Càn) có thể khắc chế được Phá bại (Khảm) nhưng vẫn chỉ sự trì trệ, chậm. Chờ đợi là lâu, chậm.",
  "NGUYÊN CÁT - CÔ THƯƠNG":
    "Nguyên cát không xử lý được Cô thương (Đoài). Cô thương chủ sự phá bại, đổ vỡ, thương tổn. Hôn nhân gia đình, làm ăn kỵ cách này. Cả hai đều động.",
  "NGUYÊN CÁT - THỤ ÁM":
    "Chủ có lợi vì Nguyên cát trị được Thụ ám, nhưng vẫn bị điều tiếng. Làm ăn mờ ám thì không bị điều tiếng. Chỉ làm tiểu sự, không làm đại sự.",
  "NGUYÊN CÁT - KHÔNG VONG":
    "Giờ Không vong làm không ra gì. Nhưng Nguyên cát lại biến Không vong trở thành hữu ích. Mình ngồi Không vong thì phải chọn giờ Nguyên cát thì sẽ thành công lớn, lợi lớn (Không vong là Cấn, Nguyên cát Càn là thổ sinh kim). Tốt cho các việc quan chức, hôn nhân gia đình làm kinh tế thành công lớn."
};

Object.assign(window.CHAN_LINH_DATA.loaiViec.cau_tai, {
  "KHÔNG VONG": "Không có tài.",
  "NGUYÊN CÁT": "Có tài nhưng ban đầu khó khăn. Sau sẽ thành công (Tiền trở hậu cát).",
  "ĐẠI AN": "Có tài nhưng ban đầu khó khăn, rất ít và lại bị khẩu thiệt (vì Đại an là ngồi một chỗ).",
  "PHÁ BẠI": "Không có tài mà còn gặp tai hoạ vì việc cầu tài đó (Phá sản).",
  "THÔNG THIÊN": "Bị thiệt thòi, mất mát ban đầu. Nếu có đầu tư thì không sợ, sau phát tài.",
  "CÔ THƯƠNG": "Thất tài, bị thương tổn.",
  "THỤ ÁM": "Bị lừa đảo, mất mát thiệt thòi - Hao tổn ít (tiểu hao).",
  "ĐỊA LỢI": "Đại phát tài (Càn là Lộc tồn). Mở cửa hàng tốt."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.cho_tin, {
  "KHÔNG VONG": "Chưa có ý về do gặp nhiều chuyện bên ngoài (Không thể tin được, có chuyện mờ ám - tự ý không muốn trở về).",
  "NGUYÊN CÁT": "Bình yên sẽ trở về.",
  "ĐẠI AN": "Tuy chưa về nhưng cũng sẽ bình yên trở về (lý do chưa về gặp trở ngại khách quan).",
  "PHÁ BẠI": "Gặp sự cố bên ngoài (tai nạn, ốm đau).",
  "THÔNG THIÊN": "Chuẩn bị có ý về, nhưng chưa về, chưa có phương tiện, đang mua vé.",
  "CÔ THƯƠNG": "Chưa về vì đang gặp tai hoạ.",
  "THỤ ÁM": "Không có tin tức gì (cô hư). Không biết làm việc gì. Nói dối mình vẫn tin (che được mắt trời đất).",
  "ĐỊA LỢI": "Đang về, sắp về nhà."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.xuat_hanh, {
  "KHÔNG VONG": "Ra đi có sự cãi vã, thị phi, khẩu thiệt.",
  "NGUYÊN CÁT": "Ra đi gặp may mắn, thuận lợi.",
  "ĐẠI AN": "Tốt đẹp nhưng chậm (Nếu khí kép ra cung xấu thì giữa đường bị bệnh).",
  "PHÁ BẠI": "Gặp sự cố vì vướng mắc không đi được (Nếu chưa đi thì phải thay đổi lịch trình).",
  "THÔNG THIÊN": "Đi vui vẻ, gặp bạn (gặp bạn khác giới).",
  "CÔ THƯƠNG": "Đi giữa đường gặp đám ma thì xuất hành bình thường (Nếu không gặp đám ma thì sẽ gặp sự cố, tai hoạ), nhưng thông thường sẽ gặp đám ma. Nếu sinh giờ này hay gặp đám ma.",
  "THỤ ÁM": "Đi đường vẫn vui vẻ, nhưng không khéo thì sự vui vẻ đó làm mình gặp buồn phiền (tránh vui vẻ quá).",
  "ĐỊA LỢI": "Rất tốt đẹp, gặp nhiều may mắn."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.hon_nhan, {
  "KHÔNG VONG": "Bị bác, hôn nhân không thành có sự cản trở.",
  "NGUYÊN CÁT": "Cũng có sự cản trở của các bên gia đình, nhưng kết quả vẫn thành công tốt đẹp. HNGĐ vẫn được chấp thuận.",
  "ĐẠI AN": "Thành công nhưng bị thị phi khẩu thiệt, hai bên gia đình có thể có sự cãi vã.",
  "PHÁ BẠI": "Không thành.",
  "THÔNG THIÊN": "Rất tốt đẹp, vui vẻ, hoà thuận.",
  "CÔ THƯƠNG": "Nửa đường đứt gánh (chia tay hoặc chết).",
  "THỤ ÁM": "Khó thành, có sự lừa dối lẫn nhau.",
  "ĐỊA LỢI": "Tốt đẹp, lại còn được của hồi môn."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.nguoi_den, {
  "KHÔNG VONG": "Đến để thử ta (thử tài, thử nghề, trêu mình, không thật); hỏi vay.",
  "NGUYÊN CÁT": "Hỏi ý kiến, tham khảo, bàn việc chuyên môn. Hoặc xin thuốc.",
  "ĐẠI AN": "Để bàn công việc; hoặc để cúng tế; hoặc nêu những dự kiến, dự định.",
  "PHÁ BẠI": "Đến vì việc mua bán, kinh doanh.",
  "THÔNG THIÊN": "Hỏi việc văn thư, thông tin, giấy tờ hoặc những vấn đề liên quan đến thủ tục.",
  "CÔ THƯƠNG": "Đến chơi, đến tâm sự hoặc là chuyện ăn uống, xin ý kiến hỏi nhau... vui buồn (hiếu hỷ).",
  "THỤ ÁM": "Có thể đến để cầu hôn. Nhưng cũng có thể là đến vì việc quan sự, kiện cáo, cầu hoà.",
  "ĐỊA LỢI": "Đến vì mời mọc, vui vẻ, đi chơi, ăn uống. Tốt đẹp."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.tin_tuc, {
  "KHÔNG VONG": "Có sự lừa đảo, tin tức không thật.",
  "NGUYÊN CÁT": "Là tin thật.",
  "ĐẠI AN": "Những tin thật nhưng người ta có chủ ý (định làm một cái gì đó sau lưng mình).",
  "PHÁ BẠI": "Tin nửa hư, nửa thực.",
  "THÔNG THIÊN": "Tin thật, diễn biến rất nhanh (Thông thiên là thông tin).",
  "CÔ THƯƠNG": "Tin không thật.",
  "THỤ ÁM": "Có tin nhưng không thật. Sai sự thật, sự lừa dối.",
  "ĐỊA LỢI": "Tin có thật."
});

Object.assign(window.CHAN_LINH_DATA.loaiViec.quy_nhan, {
  "KHÔNG VONG": "Chủ nhà (quý nhân) đi vắng.",
  "NGUYÊN CÁT": "Chủ nhà có nhà.",
  "ĐẠI AN": "Chủ nhà đi vắng nhưng sắp về.",
  "PHÁ BẠI": "Chủ nhà có nhà nhưng nếu yết kiến chưa chắc đã được việc; hoặc họ không tiếp mình.",
  "THÔNG THIÊN": "Chủ nhà đi chơi vắng và chưa quyết định về.",
  "CÔ THƯƠNG": "Chủ nhà có nhà; gặp được, nhưng nhà họ đang có việc.",
  "THỤ ÁM": "Chủ nhà có nhà nhưng công việc giao dịch cũng khó phần hoàn thành (Nếu đi xin việc không ngại, cứ để quà lại, gặp vợ họ tốt hơn).",
  "ĐỊA LỢI": "Chủ nhà đi vắng."
});

// ==================== 2. HÀM HỖ TRỢ TÍNH TUỔI MỤ & CAN CHI ====================
/**
 * Tính tuổi mụ chuẩn từ năm sinh và năm hiện hành cần xem:
 * Ví dụ: năm sinh 2000, năm cần xem 2027 => 2027 - 2000 = 27; 27 + 1 = 28 tuổi mụ.
 */
window.tinhTuoiMu = function (namSinh, namXem) {
  const ySinh = parseInt(namSinh, 10);
  const yXem = parseInt(namXem, 10) || new Date().getFullYear();
  if (isNaN(ySinh)) return null;
  const hieuSo = yXem - ySinh;
  return hieuSo + 1;
};

window.tinhCanChiNam = function (nam) {
  const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const DIA_CHI   = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const y = parseInt(nam, 10);
  const can = THIEN_CAN[((y - 4) % 10 + 10) % 10];
  const chi = DIA_CHI[((y - 4) % 12 + 12) % 12];
  return { can, chi, full: can + " " + chi };
};

// ==================== 3. LOGIC BONUS: CÁCH 3 — TÍNH QUẺ CHI TIẾT CHO CÁ NHÂN (TRANG 9–11) ====================
window.CHAN_LINH_DATA.tienThienSo = {
  "Càn": 1, "Đoài": 2, "Ly": 3, "Chấn": 4,
  "Tốn": 5, "Khảm": 6, "Cấn": 7, "Khôn": 8
};

window.CHAN_LINH_DATA.lacThuByCung = {
  "Cấn": 8, "Chấn": 3, "Tốn": 4, "Ly": 9,
  "Khôn": 2, "Đoài": 7, "Càn": 6, "Khảm": 1
};

window.CHAN_LINH_DATA.quaiByLacThu = {
  1: "Khảm", 2: "Khôn", 3: "Chấn", 4: "Tốn",
  6: "Càn", 7: "Đoài", 8: "Cấn", 9: "Ly"
};

// Tính Cung Phi Bát Trạch theo Năm Sinh Âm Lịch & Giới Tính
window.tinhCungPhiMenhChu = function (namSinh, gioiTinh) {
  const ySinh = parseInt(namSinh, 10);
  let s = ySinh % 100;
  while (s > 9) {
    s = String(s).split("").reduce((a, b) => a + parseInt(b, 10), 0);
  }
  if (s === 0) s = 9;
  let so;
  if (ySinh >= 2000) {
    so = gioiTinh === "nam" ? (9 - s <= 0 ? 9 - s + 9 : 9 - s) : (6 + s > 9 ? 6 + s - 9 : 6 + s);
  } else {
    so = gioiTinh === "nam" ? (10 - s <= 0 ? 10 - s + 9 : 10 - s) : (5 + s > 9 ? 5 + s - 9 : 5 + s);
  }
  // Quy tắc Trang 10: nếu rơi vào số 5 thì Nam lấy Khôn (2), Nữ lấy Cấn (8)
  if (so === 5) so = gioiTinh === "nam" ? 2 : 8;
  return { so: so, quai: window.CHAN_LINH_DATA.quaiByLacThu[so] };
};

/**
 * Hàm tính trọn vẹn Cách 3 (Trang 9–11):
 * Input: { idxGio, chiNgay, gioChi, gioiTinh, namSinh, namXem (tùy chọn), chiMenh (tùy chọn), cungCanMenhName }
 */
window.tinhQueCaNhanCach3 = function (opts) {
  const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const RING_QUAI = ["Cấn", "Chấn", "Tốn", "Ly", "Khôn", "Đoài", "Càn", "Khảm"];
  const dir = opts.gioiTinh === "nam" ? 1 : -1;

  const namSinh = parseInt(opts.namSinh, 10);
  const namXem = opts.namXem ? parseInt(opts.namXem, 10) : new Date().getFullYear();
  const tuoiMu = window.tinhTuoiMu(namSinh, namXem);
  const chiMenh = opts.chiMenh || window.tinhCanChiNam(namSinh).chi;

  // Bước 1: Từ cung giờ xem đặt Chi ngày xem, chạy thuận (Nam) / nghịch (Nữ) đến Chi năm sinh Mệnh chủ
  const iChiNgay = DIA_CHI.indexOf(opts.chiNgay);
  const iChiMenh = DIA_CHI.indexOf(chiMenh);
  const stepChi = opts.gioiTinh === "nam"
    ? (iChiMenh - iChiNgay + 12) % 12
    : (iChiNgay - iChiMenh + 12) % 12;
  const idxCungChiMenh = (opts.idxGio + dir * stepChi + 96) % 8;
  const cungChiMenhName = RING_QUAI[idxCungChiMenh];

  // Bước 2: Lấy Cung Phi Mệnh chủ nhập trung cung chạy thuận (Nam) / nghịch (Nữ) tới vị trí cung Chi Mệnh
  const targetLacThu = window.CHAN_LINH_DATA.lacThuByCung[cungChiMenhName];
  const offsetFromCenter = (targetLacThu - 5 + 9) % 9;
  const cungPhi = window.tinhCungPhiMenhChu(namSinh, opts.gioiTinh);
  let haSo = ((cungPhi.so - 1 + dir * offsetFromCenter) % 9 + 9) % 9 + 1;
  if (haSo === 5) haSo = opts.gioiTinh === "nam" ? 2 : 8;
  const haQuai = window.CHAN_LINH_DATA.quaiByLacThu[haSo];

  // Bước 3: Quẻ Thượng lấy từ Can Mệnh chủ (Cách 2)
  const thuongQuai = opts.cungCanMenhName;

  // Bước 4: Tính Hào Nguyên Đường theo số Tiên Thiên (Trang 10–11)
  const soThuong = window.CHAN_LINH_DATA.tienThienSo[thuongQuai];
  const soHa = window.CHAN_LINH_DATA.tienThienSo[haQuai];
  const tongTT = soThuong + soHa;
  const haoNguyenDuong = tongTT % 6 === 0 ? 6 : tongTT % 6;

  // Bước 5: Coi Hào Nguyên Đường là cặp Tý-Ngọ, chạy thuận lên 6 hào đến Giờ xem là Hào Động
  const CAP_CHI_6_HAO = [
    ["Tý", "Ngọ"],
    ["Sửu", "Mùi"],
    ["Dần", "Thân"],
    ["Mão", "Dậu"],
    ["Thìn", "Tuất"],
    ["Tỵ", "Hợi"]
  ];
  let haoDong = 1;
  const ganChi6Hao = [];
  for (let h = 1; h <= 6; h++) {
    const stepHao = (h - haoNguyenDuong + 6) % 6;
    const cap = CAP_CHI_6_HAO[stepHao];
    ganChi6Hao.push({ hao: h, capChi: cap, laNguyenDuong: h === haoNguyenDuong });
    if (cap.includes(opts.gioChi)) {
      haoDong = h;
    }
  }

  return {
    namSinh: namSinh,
    namXem: namXem,
    tuoiMu: tuoiMu,
    chiMenh: chiMenh,
    cungChiMenh: cungChiMenhName,
    cungPhiMenhChu: cungPhi,
    thuongQuai: thuongQuai,
    haQuai: haQuai,
    soTienThien: { thuong: soThuong, ha: soHa, tong: tongTT },
    haoNguyenDuong: haoNguyenDuong,
    haoDong: haoDong,
    ganChi6Hao: ganChi6Hao,
    ghiChu: "Phép tính quẻ Cách 3 chỉ dùng cho con người (ví dụ xem 2 người đấu võ), không dùng cho các việc khác."
  };
};

// ==================== 4. LOGIC CỬU DIỆU TINH & CHÂN LINH NHÂN ĐỘN (TRANG 12–14) ====================
window.CHAN_LINH_DATA.cuuDieuBang = {
  1: { nam: "La Hầu",     nu: "Kế Đô" },
  2: { nam: "Thổ Tú",     nu: "Vân Hán" },
  3: { nam: "Thủy Diệu",  nu: "Mộc Đức" },
  4: { nam: "Thái Bạch",  nu: "Thái Âm" },
  5: { nam: "Thái Dương", nu: "Thổ Tú" },
  6: { nam: "Vân Hán",    nu: "La Hầu" },
  7: { nam: "Kế Đô",      nu: "Thái Dương" },
  8: { nam: "Thái Âm",    nu: "Thái Bạch" },
  9: { nam: "Mộc Đức",    nu: "Thủy Diệu" }
};

window.CHAN_LINH_DATA.cuuDieuTrenCung = [
  { quai: "Cấn",  ten: "NGUYÊN CÁT",  nam: "Thái Âm",   nu: "Thái Bạch" },
  { quai: "Chấn", ten: "ĐẠI AN",      nam: "Thủy Diệu", nu: "Mộc Đức" },
  { quai: "Tốn",  ten: "PHÁ BẠI",     nam: "Thái Bạch", nu: "Thái Âm" },
  { quai: "Ly",   ten: "THÔNG THIÊN", nam: "Mộc Đức",   nu: "Thủy Diệu" },
  { quai: "Khôn", ten: "CÔ THƯƠNG",   nam: "Thổ Tú",    nu: "Vân Hán" },
  { quai: "Đoài", ten: "THỤ ÁM",      nam: "Kế Đô",     nu: "Thái Dương" },
  { quai: "Càn",  ten: "ĐỊA LỢI",     nam: "Vân Hán",   nu: "Kế Đô" },
  { quai: "Khảm", ten: "KHÔNG VONG",  nam: "La Hầu",    nu: "Kế Đô" }
];

window.CHAN_LINH_DATA.cuuDieuTrungCung = { nam: "Thái Dương", nu: "Thổ Tú" };

window.CHAN_LINH_DATA.bangTraNhanhCuuCung = {
  1: { nam: "Khảm", nu: "Cấn" },
  2: { nam: "Ly",   nu: "Càn" },
  3: { nam: "Cấn",  nu: "Đoài" },
  4: { nam: "Đoài", nu: "Cấn" },
  5: { nam: "Càn",  nu: "Ly" },
  6: { nam: "Khôn", nu: "Khảm" },
  7: { nam: "Tốn",  nu: "Khôn" },
  8: { nam: "Chấn", nu: "Chấn" },
  9: { nam: "Khôn", nu: "Tốn" }
};

window.CHAN_LINH_DATA.canCuaCungPhi = {
  "Càn": "Giáp",
  "Đoài": "Đinh",
  "Khôn": "Ất",
  "Ly": "Nhâm",
  "Tốn": "Tân",
  "Chấn": "Canh",
  "Cấn": "Bính",
  "Khảm": "Quý"
};

/**
 * Hàm tính kết hợp Cửu Diệu với Chân Linh Nhân Độn (4 Bước — Trang 13–14)
 * Tự động tính tuổi mụ = (namXem - namSinh) + 1
 * Ví dụ: namSinh = 2000, gioiTinh = "nu", namXem = 2027 => tuoiMu = 28 => dư 9 = 1 => Kế Đô (Nữ)
 * Input: { namSinh, namXem, gioiTinh }
 */
window.tinhCuuDieuChanLinh = function (opts) {
  const CHI_TO_CUNG_IDX = {
    "Sửu": 0, "Dần": 0,
    "Mão": 1,
    "Thìn": 2, "Tỵ": 2,
    "Ngọ": 3,
    "Mùi": 4, "Thân": 4,
    "Dậu": 5,
    "Tuất": 6, "Hợi": 6,
    "Tý": 7
  };

  const namSinh = parseInt(opts.namSinh, 10);
  const namXem = parseInt(opts.namXem, 10) || new Date().getFullYear();
  const gioiTinh = opts.gioiTinh === "nu" ? "nu" : "nam";

  // Tính tuổi mụ: tổng a = namXem - namSinh; tuổi mụ = tổng a + 1
  const tongA = namXem - namSinh;
  const tuoiAm = window.tinhTuoiMu(namSinh, namXem);

  const canChiObj = window.tinhCanChiNam(namSinh);
  const canNamSinh = canChiObj.can;
  const chiNamSinh = canChiObj.chi;

  // Bước 1: Tính sao Cửu Diệu theo tuổi mụ (chia 9 lấy dư, dư 0 lấy 9)
  const du9 = ((tuoiAm % 9) + 9) % 9 || 9;
  const saoCuuDieuNam = window.CHAN_LINH_DATA.cuuDieuBang[du9][gioiTinh];
  const chiTietSaoCuuDieu = window.CHAN_LINH_DATA.cuuDieuLuanGiai[saoCuuDieuNam] || null;

  // Bước 2: Tính Cung Phi & Can đại diện của Cung Phi
  let tongNam = String(Math.abs(namSinh)).split("").reduce((a, b) => a + parseInt(b, 10), 0);
  while (tongNam > 9) {
    tongNam = String(tongNam).split("").reduce((a, b) => a + parseInt(b, 10), 0);
  }
  if (tongNam === 0) tongNam = 9;
  const cungPhiQuai = window.CHAN_LINH_DATA.bangTraNhanhCuuCung[tongNam][gioiTinh];
  const canCungPhi = window.CHAN_LINH_DATA.canCuaCungPhi[cungPhiQuai];

  // Bước 3: Đặt Can của Cung Phi vào Chi năm sinh, chạy thuận (Nam) / nghịch (Nữ) tới Can năm sinh
  const canGroups = gioiTinh === "nam"
    ? [["Giáp"], ["Ất"], ["Bính", "Mậu"], ["Đinh", "Kỷ"], ["Canh"], ["Tân"], ["Nhâm"], ["Quý"]]
    : [["Giáp", "Nhâm"], ["Ất", "Quý"], ["Bính"], ["Đinh"], ["Mậu"], ["Kỷ"], ["Canh"], ["Tân"]];
  const gStart = canGroups.findIndex(g => g.includes(canCungPhi));
  const gTarget = canGroups.findIndex(g => g.includes(canNamSinh));
  const dir = gioiTinh === "nam" ? 1 : -1;
  const stepCan = gioiTinh === "nam" ? (gTarget - gStart + 8) % 8 : (gStart - gTarget + 8) % 8;
  const idxChiSinh = CHI_TO_CUNG_IDX[chiNamSinh];
  const idxCungChieuMenh = (idxChiSinh + dir * stepCan + 64) % 8;
  const thongTinChieuMenh = window.CHAN_LINH_DATA.cuuDieuTrenCung[idxCungChieuMenh];
  const saoChieuMenh = thongTinChieuMenh[gioiTinh];

  // Bước 4: Đặt 1 tuổi mụ tại cung Can năm sinh vừa tìm được, chạy thuận (Nam) / nghịch (Nữ) tới tuổi mụ hiện tại
  const idxCungTuoiHienTai = (idxCungChieuMenh + dir * (tuoiAm - 1) + 6400) % 8;
  const thongTinTuoiHienTai = window.CHAN_LINH_DATA.cuuDieuTrenCung[idxCungTuoiHienTai];
  const saoTaiCungTuoi = thongTinTuoiHienTai[gioiTinh];

  return {
    namSinh: namSinh,
    namXem: namXem,
    gioiTinh: gioiTinh,
    tongA: tongA,
    tuoiAm: tuoiAm,
    tuoiMu: tuoiAm,
    du9: du9,
    canChiNamSinh: canChiObj.full,
    saoCuuDieuNam: saoCuuDieuNam,
    chiTietSaoCuuDieu: chiTietSaoCuuDieu,
    cungPhiQuai: cungPhiQuai,
    canCungPhi: canCungPhi,
    cungChieuMenh: {
      cung: thongTinChieuMenh.ten,
      quai: thongTinChieuMenh.quai,
      sao: saoChieuMenh,
      chiTietSao: window.CHAN_LINH_DATA.cuuDieuLuanGiai[saoChieuMenh] || null
    },
    cungTuoiHienTai: {
      cung: thongTinTuoiHienTai.ten,
      quai: thongTinTuoiHienTai.quai,
      sao: saoTaiCungTuoi,
      chiTietSao: window.CHAN_LINH_DATA.cuuDieuLuanGiai[saoTaiCungTuoi] || null
    },
    phepGiaiHan:
      "Cúng sao " + saoChieuMenh + " (Sao Chiếu Mệnh tại " + thongTinChieuMenh.ten + ") trước — " +
      "Cúng sao " + saoTaiCungTuoi + " (Sao tại cung tuổi mụ " + tuoiAm + " ở " + thongTinTuoiHienTai.ten + ") sau."
  };
};

// ==================== 5. TRỌN VẸN 36 CÁCH CỤC (TRANG 15–20 & GIẢNG THÊM TRANG 6) ====================
Object.assign(window.CHAN_LINH_DATA.cachCuc36, {
  "NGUYÊN CÁT - NGUYÊN CÁT":
    "1. Nguyên cát - Nguyên cát: cách \"Đào nguyên hội yến\" (dự yến tiệc ở đào nguyên)\n" +
    "• Vạn sự hanh thông — Vạn sự hanh thông\n" +
    "• Lập chí kiên định — Lập chí vững chắc\n" +
    "• Đắc quý nhân phù trợ — Có quý nhân giúp đỡ\n" +
    "• Nhi hậu lai đối lập — Về sau có thể có sự đối lập nhau\n" +
    "[Giảng thêm Tr.6]: Chỉ làm việc đại sự, không làm tiểu sự, chỉ hợp với bậc đại nhân. Không hợp với bậc tiểu nhân.",
  "NGUYÊN CÁT - ĐẠI AN":
    "2. Nguyên cát - Đại an: cách \"Vũ lý hoa khai\" (Hoa nở trong cơn mưa)\n" +
    "• Thuận cảnh tương quá nghịch cảnh lai — Từ thuận cảnh chuyển qua nghịch cảnh\n" +
    "• Khí lượng hiệp tiểu nan thành sự — Khí lượng hẹp hòi việc khó thành\n" +
    "• Nhược phùng thiên lý tri âm khách — Thà gặp người tri âm ở nơi xa ngàn dặm\n" +
    "• Thiên lý khai tôn phá tiểu nhan — Xa xôi mà lại có thể cùng nhau nở nụ cười\n" +
    "[Giảng thêm Tr.6]: Nguyên cát chủ về động, Đại an chủ về tĩnh. Trời đất động, cá nhân tĩnh. Bất hợp lý. Tai nạn. Không nên dùng, trừ khi dùng cho việc đấu tranh, đánh nhau.",
  "NGUYÊN CÁT - PHÁ BẠI":
    "3. Nguyên cát - Phá bại: \"Vân tinh đãi lộ\" (Đường mây đợi lối)\n" +
    "• Nghi tĩnh đãi thời lão vận hanh — Nên yên tĩnh đợi thời về cuối vận hanh thông\n" +
    "• Nguyệt chiếu mai hoa đắc thụ thành — Khi trăng chiếu trên hoa mai mọi sự ắt thành\n" +
    "• Tiếu ngạo tự tri thời thế sự — Hãy vui đùa vì đã biết rõ thời thế\n" +
    "• Tường đầu tu trúc tự thanh thanh — Bên góc tường cây trúc tự nhiên xanh tươi\n" +
    "[Giảng thêm Tr.6]: Chủ về được những cái thực khí (không hợp với hội hè, đình đám, ăn uống chơi bời) vì đặc trưng Nguyên cát (Càn) có thể khắc chế được Phá bại (Khảm) nhưng vẫn chỉ sự trì trệ, chậm. Chờ đợi là lâu, chậm.",
  "NGUYÊN CÁT - THÔNG THIÊN":
    "4. Nguyên cát - Thông thiên: cách \"Hữu tài tiên môn\" (Tài lộc vào cửa)\n" +
    "• Nhất sinh khoái lạc lợi danh toàn — Suốt đời sung sướng danh lợi đầy đủ\n" +
    "• Tiền hô hậu ủng vạn nhân khan — Tiền hô hậu ủng vạn người ngắm\n" +
    "• Thiên lý giang san thu lãm tận — Trăm dặm non sông thâu tóm hết\n" +
    "• Đăng lầu vọng nguyệt hưởng anh nhàn — Lên lầu ngắm trăng hưởng thanh nhàn",
  "NGUYÊN CÁT - CÔ THƯƠNG":
    "5. Nguyên cát - Cô thương: cách \"Thu phong lạc diệp\" (Gió thu làm rụng lá)\n" +
    "• Thu lộ lung sơn nhược phù vân — Sương nước mùa thu trên núi nổi như mây\n" +
    "• Mục tiền phú quý bất vi bằng — Giàu sang trước mắt chưa đủ tin cậy\n" +
    "• Vãn niên đa nạn, nan đối sự — Đến tuổi già gặp nhiều tai nạn khó chống đỡ\n" +
    "• Viên hạc tương y bất bằng nhàn — Nên tìm đến nơi vượn hót hạc kêu để hưởng nhàn\n" +
    "[Giảng thêm Tr.6]: Nguyên cát không xử lý được Cô thương (Đoài). Cô thương chủ sự phá bại, đổ vỡ, thương tổn. Hôn nhân gia đình, làm ăn kỵ cách này. Cả hai đều động.",
  "NGUYÊN CÁT - THỤ ÁM":
    "6. Nguyên cát - Thụ ám: cách \"Lộ nhập bình pha\" (Đường đi bằng phẳng)\n" +
    "• Tiền hành tận xứ thuận cảnh — Công việc ban đầu rất thuận lợi\n" +
    "• Tác sự vô căn cố bất năng kỳ cửu — Làm việc thiếu căn bản nên không lâu dài\n" +
    "• Khả vọng tiêu khang nhi bất năng vọng đại phú — Có hy vọng khá giả nhưng không thể giàu có lớn được\n" +
    "[Giảng thêm Tr.6]: Chủ có lợi vì Nguyên cát trị được Thụ ám, nhưng vẫn bị điều tiếng. Làm ăn mờ ám thì không bị điều tiếng. Chỉ làm tiểu sự, không làm đại sự.",
  "NGUYÊN CÁT - ĐỊA LỢI":
    "7. Nguyên cát - Địa lợi: cách \"Thiềm cung chiết quế\" (Bẻ cành quế ở cung trăng)\n" +
    "• Phụng các long lâu hữu phận an — Gác phụng lầu rồng phượng đã an\n" +
    "• Yêu kim y tử thượng kinh san — Áo gấm đai vàng thượng kinh san\n" +
    "• Thiên linh vững mệnh tề tùng bách — Trời cho thọ mệnh như tùng bách\n" +
    "• Tứ quý thương thương phong nguyệt nhàn — Non xanh nhà tảng bốn mùa an",
  "NGUYÊN CÁT - KHÔNG VONG":
    "8. Nguyên cát - Không vong: cách \"Long tàng hổ phục\" (Rồng ẩn hổ phục)\n" +
    "• Tiên nan hậu dị chỉ sự thành — Trước khó sau dễ nhưng sự việc tất thành\n" +
    "• Thao thủ kiên cố đại hữu sinh — Bản lĩnh vững chắc cơ hội lớn sẽ tới\n" +
    "• Ân cần cải hoán tầm cơ hội — Nên biết cách thay đổi hiện tại để tìm cơ hội\n" +
    "• Chỉ điểm cơ mưu định khứ trình — Phải biết tính toán cơ mưu đường đi rõ ràng\n" +
    "[Giảng thêm Tr.6]: Giờ Không vong làm không ra gì. Nhưng Nguyên cát lại biến Không vong trở thành hữu ích. Mình ngồi Không vong thì phải chọn giờ Nguyên cát thì sẽ thành công lớn, lợi lớn (Không vong là Cấn, Nguyên cát Càn là thổ sinh kim). Tốt cho các việc quan chức, hôn nhân gia đình làm kinh tế thành công lớn.",
  "ĐẠI AN - ĐẠI AN":
    "9. Đại an - Đại an: cách \"Song hoa phổ phát\" (Hai hoa cùng trổ)\n" +
    "• Mục tiền hữu trở hung tai sự — Trước mắt có cản trở và có việc hung\n" +
    "• Lang hổ tranh cường cận thú khai — Hổ báo tranh đoạt mối nguy mở ra ngay bên cạnh\n" +
    "• Nhất giang yên thuỷ thiên chu trạo — Nhưng hãy như người lái đò bên sông nước lặng cất mái mái chèo\n" +
    "• Vô tình hỷ sự tự nhiên lai — Không định mà điều mừng tự nhiên đến",
  "ĐẠI AN - PHÁ BẠI":
    "10. Đại an - Phá bại: cách \"Nghịch lãng võng lân\" (Thả lưới bắt cá lân ngược sóng)\n" +
    "• Truân ư nghịch cảnh nan vọng đắc — Vất vả gian nan khó mong cầu\n" +
    "• Sơ dục tâm hoài, vãn cảnh khan — Ước vọng chìm vào đáy biển sâu\n" +
    "• Thuỷ tri đương niên đa nguy hiểm — Ai hay năm đó nhiều nguy hiểm\n" +
    "• Nhất trường bất trắc dữ đa sầu — Bao nhiêu bất trắc bấy nhiêu sầu",
  "ĐẠI AN - THÔNG THIÊN":
    "11. Đại an - Thông thiên: cách \"Tạc thạch kiến ngọc\" (Đẽo đá thấy ngọc)\n" +
    "• Đáo xứ vi gia thị vị gia — Nơi đến coi là nhà nhưng chưa phải là nhà\n" +
    "• Nguyệt lạc cô vân trục mộ nha — Trăng lặn mây đơn như đuổi qua chiều\n" +
    "• Tá thế nhân nhân hành đại sự — Mượn thế nhờ người mà tiến hành việc lớn\n" +
    "• Trung niên dĩ hậu lộc hoành đa — Đến tuổi trung niên về sau sẽ hoạch phát nhiều",
  "ĐẠI AN - CÔ THƯƠNG":
    "12. Đại an - Cô thương: cách \"Thiên nhai tẩu mã\" (Ngựa chạy đường trời)\n" +
    "• Thiếu niên hoạt bát cảnh ngộ bình bình — Thiếu niên tính tình hoạt bát, cảnh ngộ bình thường\n" +
    "• Bộ bộ cao thăng tiệm nhập giai cảnh — Dần dần lên cao sẽ gặp cảnh tốt đẹp\n" +
    "• Trung niên dĩ hậu khả đắc viên mãn chi kết quả — Sau tuổi trung niên được hưởng kết quả đầy đủ",
  "ĐẠI AN - THỤ ÁM":
    "13. Đại an - Thụ ám: cách \"Vật phụ tài phong\" (tài vật đầy đủ)\n" +
    "• Sinh lai bất toại bình sinh chí — Cả đời chẳng được thoả chí bình sinh\n" +
    "• Thất đắc tâm cơ bất thảnh thơi — Được mất toan tính chẳng lúc nào thảnh thơi\n" +
    "• Doanh cầu đa lợi đa thành bại — Kinh doanh được nhiều lợi cũng nhiều thành bại\n" +
    "• Đường lệ hoa khai phong vũ thời — Hoa đường lệ sẽ nở lúc mưa to gió lớn",
  "ĐẠI AN - ĐỊA LỢI":
    "14. Đại an - Địa lợi: cách \"Vãng tịch Tương giang\" (Chiều xuống trên sông Tương)\n" +
    "• Vãng lai tịch mịch tương giang thượng — Cảnh chiều tịch mịch trên sông Tương\n" +
    "• Bạch thú du du thuỷ toại tâm — Đầu bạc lơ phơ mới thoả lòng\n" +
    "• Duy hữu phùng thời phong thế hảo — Phải đợi đến thời gió mới mạnh\n" +
    "• Giai ư cảnh tức tại mục tiền — Khi ấy cảnh đẹp mới hiện ra trước mắt",
  "ĐẠI AN - KHÔNG VONG":
    "15. Đại an - Không vong: cách \"Sa địa tài quỳ\" (Trồng hoa trên đất cát)\n" +
    "• Căn cơ tuy hảo bất đắc thời — Căn cơ tuy tốt nhưng không gặp thời\n" +
    "• Thiên chu quá hải mộng ba sinh — Thuyền nhỏ vượt biển mộng lớn lao\n" +
    "• Hảo chí kiên tâm tiến trình sự — Có chí vững tâm với sự việc phía trước\n" +
    "• Cập bến trung niên phương tiện hành — Đến tuổi trung niên mới cập bến",
  "PHÁ BẠI - PHÁ BẠI":
    "16. Phá bại - Phá bại: cách \"Bối minh hướng ám\" (Lưng sáng mặt quay về tối)\n" +
    "• Nhất sinh đa nhất ý chi sự — Một đời gặp toàn chuyện không vừa ý\n" +
    "• Ngộ thực tha hương ly biệt xứ — Phải xa quê hương cầu thực\n" +
    "• Uyên ương lưỡng các đối phân chi — Phu phụ đôi ngả chia lìa\n" +
    "• Cánh bồi âm đức phù trì lực — Nên tích âm đức để được sự phù trì",
  "PHÁ BẠI - THÔNG THIÊN":
    "17. Phá bại - Thông thiên: cách \"Miên miên bất tuyệt\" (Lâu dài không dứt)\n" +
    "• Nhất sinh hưng phế nhược ba đào — Một đời trăm lúc suy lúc thịnh\n" +
    "• Kinh qua khổ nạn phương hữu hảo — Trải qua bao khổ nạn mới gặp được điều tốt\n" +
    "• Thiếu niên lập đức chí thượng kiên — Tuổi trẻ cần phải lập đức và lập chí vững chắc\n" +
    "• Vãn cảnh thư lai ngưu miên thảo — Cuối đời mới được thấy cảnh trâu ngủ trong đồng cỏ",
  "PHÁ BẠI - CÔ THƯƠNG":
    "18. Phá bại - Cô thương: cách \"Khô mộc khai hoa\"\n" +
    "• Phu thê công danh hữu thịnh — Vợ chồng công danh vẫn thành\n" +
    "• Nhị hựu đa tử tức — Muộn mằn nhưng đông con nhiều cháu\n" +
    "• Sự nghiệp thường thường ích tiến — Sự nghiệp tiến triển bình thường",
  "PHÁ BẠI - THỤ ÁM":
    "19. Phá bại - Thụ ám: cách \"Hồng nhạn thất quần\" (Hồng nhạn lạc đàn)\n" +
    "• Thu thâm nhạn quá giang biên viễn — Cuối thu nhạn liệng qua sông thẳm\n" +
    "• Phượng dực thành song hựu các phi — Sắp hợp thành đôi lại chia lìa\n" +
    "• Môn đình hoán cải bôn ba kỷ — Nhà cửa đổi dời bôn ba phận\n" +
    "• Tích nhật tương y lộc tự kỳ — Nương tựa cùng nhau phúc lộc sinh",
  "PHÁ BẠI - ĐỊA LỢI":
    "20. Phá bại - Địa lợi: \"Cao sơn mộ vân\" (Mây chiều trên núi cao)\n" +
    "• Tảo tuế an nhàn lai nhật nan — Tuổi trẻ an nhàn sau vất vả\n" +
    "• Toạ sơn hướng thuỷ ổn xứ an — Toạ sơn hướng thuỷ là nơi sống yên ổn\n" +
    "• Tận lực cơ mưu chung hanh thái — Hết sức cơ mưu cuối cùng mới hanh thông\n" +
    "• Tề vân ánh nhật phản quan san — Ánh sáng qua mây sẽ soi sáng đường",
  "PHÁ BẠI - KHÔNG VONG":
    "21. Phá bại - Không vong: cách \"Nhất sinh mê lộ\" (Một đời đường mê)\n" +
    "• Nhất sinh mê lộ sự nghiệp vô — Một đời đường mê sự nghiệp không\n" +
    "• Hàn giang nguyệt ánh nhất chu cô — Thuyền trăng một mảnh soi sông lạnh\n" +
    "• Cơ đồ phú quý nhi vọng tưởng — Phú quý cơ đồ bao vọng tưởng\n" +
    "• Lãnh thượng bạch vân như hoạ đồ — Chỉ là đám mây nắng trên đỉnh núi như trong tranh vẽ",
  "THÔNG THIÊN - THÔNG THIÊN":
    "22. Thông thiên - Thông thiên: cách \"Vũ lý phù bình\" (Bèo nổi trong mưa)\n" +
    "• Đức trọng ân thâm thuỷ cửu trường — Có đức nặng ân sâu mới được lâu bền\n" +
    "• Thu cúc xuân lan hảo tương liên — Cúc mùa thu lan mùa xuân cùng nhau rất tốt\n" +
    "• Đăng lầu vọng nguyệt tiệm giai cảnh — Lên lầu ngắm trăng dần tới cảnh đẹp\n" +
    "• An phận thủ kỷ vô ưu phiền — Yên phận giữ mình không lo ưu phiền",
  "THÔNG THIÊN - CÔ THƯƠNG":
    "23. Thông thiên - Cô thương: cách \"Cách cố đinh tân\" (Thay cũ đổi mới)\n" +
    "• Cách cố đinh tân thuỷ kiến thành — Thay cũ đổi mới rồi mới thành, hanh thông\n" +
    "• Lợi danh khước hữu lưỡng tam tranh — Danh lợi phải đôi ba lần tranh đoạt\n" +
    "• Vạn lý giang san quy đáo để — Muôn dặm non sông sẽ trở lại\n" +
    "• Lưỡng trùng sơn ngoại thuỷ thành danh — Qua hai tầng núi mới nên danh",
  "THÔNG THIÊN - THỤ ÁM":
    "24. Thông thiên - Thụ ám: cách \"Bình nội mai hoa\" (Hoa mai trong bình)\n" +
    "• Đắc ngộ quý nhân y thực vô ưu — Gặp được quý nhân khỏi lo cơm áo\n" +
    "• Bão thực an cư nhất sinh khoái lạc — Cơm no sống yên ổn suốt đời sung sướng\n" +
    "• Lập thân thanh khiết bất vong kỳ bản — Giữ thân trong sạch không quên nguồn gốc",
  "THÔNG THIÊN - ĐỊA LỢI":
    "25. Thông thiên - Địa lợi: cách \"Vĩnh đại cát xương\" (Tốt lành lâu dài)\n" +
    "• Nhân duyên cố kết thi vi viễn — Nhân duyên bền vững thật vẹn tuyền\n" +
    "• Tử tôn kế thế chiếm bảng nguyên — Cháu con nối dõi thảy làm nên\n" +
    "• Gia môn tài bạch giai hưng thịnh — Cửa nhà của cải đều hưng thịnh\n" +
    "• Phu thê phúc lộc tự như tiên — Vợ chồng phúc lộc sướng như tiên",
  "THÔNG THIÊN - KHÔNG VONG":
    "26. Thông thiên - Không vong: cách \"Hoa lạc thu thâm\" (Hoa rụng cuối thu)\n" +
    "• Cô thân viễn xuất đáo hậu quy — Một thân xa xứ đến già mới trở về\n" +
    "• Nhân sự sâm thương mộng đoạn thì — Người xa cách như sao sâm, thương khi dứt mộng\n" +
    "• Ái xứ phồn hoa chi cảnh dã — Thích sống nơi phồn hoa đô thị\n" +
    "• Cao sơn lưu thuỷ thiểu nhân tri — Núi cao nước chảy ít kẻ tri âm",
  "CÔ THƯƠNG - CÔ THƯƠNG":
    "27. Cô thương - Cô thương: cách \"Lưu oanh thiên mộc\" (Chim oanh rời cành)\n" +
    "• Duy hữu âm công tương bảo hựu — Nhờ có âm đức cùng che chở\n" +
    "• Thanh tùng thuý trúc khả tương y — Tùng xanh cúc biếc có thể nương tựa vào nhau\n" +
    "• Kỷ phiên mưu toán không lao lực — Bao phen toan tính luống nhọc sức\n" +
    "• Tam biến kinh doanh thuỷ ngộ thì — Phải trải qua 3 lần kinh doanh đổ vỡ mới gặp thời",
  "CÔ THƯƠNG - THỤ ÁM":
    "28. Cô thương - Thụ ám: cách \"Canh tàn vọng nguyệt\" (Canh tàn nhìn trăng)\n" +
    "• Nhất sinh phòng hữu ưu hoạn nạn — Một đời phải đề phòng hoạn nạn\n" +
    "• Cùng khốn chi thời tu dưỡng tâm — Gặp lúc cùng khốn càng nên tu dưỡng tâm\n" +
    "• Thâm sơn lưu thuỷ ngân hà tại — Non sâu nước xiết không thấy người ở đâu\n" +
    "• Hoàng đồng bạch phát ngộ tri âm — Tuổi xanh tóc bạc kết làm bạn tri âm",
  "CÔ THƯƠNG - ĐỊA LỢI":
    "29. Cô thương - Địa lợi: cách \"Hoa gian khai yến\" (Bày tiệc dưới hoa)\n" +
    "• Kim châu bảo bối các tương sinh — Vàng ngọc của báu đều cùng sinh\n" +
    "• Cập chí trung niên sự tự phân — Đến tuổi trung niên mọi việc tự phân ra\n" +
    "• Hữu chí bất phương trùng kiến lập — Nhưng nếu vững chí thì có thể xây dựng lại\n" +
    "• Tang du mậu thịnh nguyệt ly vân — Như vườn dâu xanh tươi trăng lìa mây lại sáng",
  "CÔ THƯƠNG - KHÔNG VONG":
    "30. Cô thương - Không vong: cách \"Khuyết nguyệt trùng viên\" (Trăng khuyết lại tròn)\n" +
    "• Tiền hung hậu cát nan sự tiên — Trước xấu sau tốt khởi sự ban đầu vất vả\n" +
    "• Mãn tải nhi quy thị nãi tiền — Một xe trở về đúng là đầy tiền\n" +
    "• Lộc kế thiên chung thu bất tận — Lộc kể ngàn chung dùng không hết\n" +
    "• Nhất lôi chấn động hữu lương duyên — Một tiếng sét rền có nhân duyên",
  "THỤ ÁM - THỤ ÁM":
    "31. Thụ ám - Thụ ám: cách \"Hàn đàm ngộ võng\" (Đầm lạnh gặp mưa)\n" +
    "• Nhất cổ điệu cầm khước đoạn huyền — Khúc đàn vừa gẩy thì đã đứt dây\n" +
    "• Phân phi nam bắc tái đoàn viên — Chia lìa nam bắc rồi lại đoàn viên\n" +
    "• Lưu thuỷ lạc hoa xuân tịch mịch — Nước trôi hoa rụng xuân phẳng lặng\n" +
    "• Tàn khai hàn lĩnh nhất chi tiên — Đã nở hết chỉ còn lại một bông trên núi lạnh",
  "THỤ ÁM - ĐỊA LỢI":
    "32. Thụ ám - Địa lợi: cách \"Vãng tiết hoàng hoa\" (Hoa cúc vào tiết muộn)\n" +
    "• Tiền vận hốt ưu hốt hỷ đắc thất vô thường — Tiền vận chợt lo chợt mừng được mất vô thường\n" +
    "• Hậu vận thành gia lập nghiệp vãn cảnh ưu du — Hậu vận xây dựng được cơ nghiệp cảnh già được thong thả\n" +
    "• Lập mệnh cường ngạch khủng phòng khắc thê — Lập mệnh cứng rắn e hình khắc vợ",
  "THỤ ÁM - KHÔNG VONG":
    "33. Thụ ám - Không vong: cách \"Nguyệt ánh phù vân\" (Trăng chiếu mây nổi)\n" +
    "• Sự đa trở ngại hữu chí nan — Việc nhiều trở ngại có chí cũng khó thành\n" +
    "• Xử thế quy mô yếu phóng khoan — Xử thế nên cần rộng cái tâm\n" +
    "• Duy hữu âm công tài bồi lực — Chỉ có âm đức vun đắp hộ trì cho\n" +
    "• Nhân sinh hữu mệnh mạc mai oan — Con người có mệnh đừng oán trách làm gì",
  "ĐỊA LỢI - ĐỊA LỢI":
    "34. Địa lợi - Địa lợi: cách \"Xuân nhật mẫu đơn\" (Ngày xuân hoa nở)\n" +
    "• Lại hữu tổ tông dư ấm. Thiếu niên phát đạt trực thượng thanh vân — Nhờ có phúc ấm của tổ tiên. Tuổi trẻ đã phát đạt lên thẳng mây xanh\n" +
    "• Thông minh tự dụng phòng nhập mê đồ — Tự cho là thông minh nên đề phòng lầm lẫn vào đường mê hoặc\n" +
    "• Trung niên dĩ hậu hữu suy bại chi tượng dã — Trung niên trở về sau có biểu tượng suy bại",
  "ĐỊA LỢI - KHÔNG VONG":
    "35. Địa lợi - Không vong: cách \"Phi vân khán nguyệt\" (Rẽ mây nhìn trăng)\n" +
    "• Tân khổ nhân hữu danh vô thực — Khốn khổ vì người chỉ có danh không thực\n" +
    "• Hảo cảnh bất thường uổng tâm cơ — Cảnh tốt bất thường uổng phí tâm cơ\n" +
    "• Lập thân hữu nghĩa trung vi bản — Lập thân có nghĩa lấy trung làm gốc\n" +
    "• Lạc tri thiên mệnh thế vô cầu — Biết mệnh mình vui với đạo trời thường không lo buồn",
  "KHÔNG VONG - KHÔNG VONG":
    "36. Không vong - Không vong: cách \"Thạch thượng tài liên\" (Trồng sen trên đá)\n" +
    "• Nhất sinh tân khổ sở đắc vô — Một đời gian khổ chẳng có gì\n" +
    "• Long lâu phượng các bán mê đồ — Lầu rồng gác phượng nửa đường mê\n" +
    "• Thu lai hoa lạc đa phong vũ — Thu về hoa rụng gặp mưa gió\n" +
    "• Thiên biên lưỡng nhạn nhất chích cô — Lưng trời đôi chim nhạn một con lẻ loi"
});

// ==================== 6. PHẦN P.V.C. SƯU TẦM THÊM: 9 SAO CỬU DIỆU (TRANG 21–25) ====================
window.CHAN_LINH_DATA.cuuDieuLuanGiai = {
  "La Hầu": {
    ten: "1. LA HẦU (Mộc)",
    tho:
      "La hầu sao ấy nặng thay,\n" +
      "Tháng giêng Tháng bảy kỵ ngay chẳng hiền\n" +
      "Môn trung đổ bác hao tiền\n" +
      "Tửu, sắc, tài khí đảo điên những là\n" +
      "Đàn ông nặng hơn đàn bà\n" +
      "Nữ nhân khẩu thiệt sanh mà giận nhau\n" +
      "Hao tài tốn của ốm đau\n" +
      "Sinh ra ẩu đả lao đao chẳng hiền\n" +
      "Đàn ông bản mệnh chẳng yên\n" +
      "Tai nạn phản phúc của tiền tổn hao\n" +
      "Ăn ở ngay thẳng không sao\n" +
      "Rủi bị nguy hiểm ốm đau nhẹ nhàng",
    luanGiai:
      "Hung tinh thuộc Mộc mạng Kim và Mộc rất kỵ. Biểu hiện sự trói buộc, thường đem đến sự buồn rầu tai nạn, tang sự thưa kiện, thân bại danh liệt, mất chân tay Tai nạn giao thông. Đàn ông gặp sao này mà vợ có thai thì lại may làm ăn phát đạt và vợ sinh sản cũng bình an. Nếu cần thay đổi nghề nghiệp nên tiến hành vì cơ hội tốt đang chờ đợi.",
    kiengKy:
      "Hạn chế mặc toàn đồ đen. Không qua sông khi sóng to gió lớn, dễ bị thuỷ tai, đừng mưu lợi về đường thuỷ. Đi ra ngoài gặp người đàn bà xoã tóc nên quay về vì có thể sẽ gặp tai nạn."
  },
  "Thổ Tú": {
    ten: "2. THỔ TÚ",
    tho:
      "Thổ tú sao ấy phải lo\n" +
      "Tuy là ít nặng giữ cho vẹn toàn\n" +
      "Tháng tư, tháng tám chẳng an\n" +
      "Kỵ hai tháng đó thiếp chàng bi ai\n" +
      "Làm ăn thì cũng có tài\n" +
      "Khiến cho đau ốm khỏi rầy ốm đau\n" +
      "Mang lời chịu tiếng biết bao\n" +
      "Bán buôn phải giữ kẻo hao mất đồ\n" +
      "Tham tài dục lợi của vô\n" +
      "Đưa ra thì bị hung đồ đoạt đi\n" +
      "Tin người ngon ngọt phải nguy\n" +
      "Thi ân tích đức việc gì cũng qua",
    luanGiai:
      "Hợp cho người mệnh thổ, nhưng có nỗi buồn man mác, không có chủ định vững vàng, hay hoài nghi công việc làm ăn, không hăng hái song không gặp tai hoạ, già cả bị bệnh hoạn thì khó khoẻ được. Gia đạo sẽ được đoàn tụ, người đi xa trở về. Đi thi có nhiều triển vọng đỗ đạt. Biểu thị nhà đất, béo, chửa, vùng bụng, hay có giấc mộng dữ dội. Phòng ốm đau, cảm cúm nặng.",
    kiengKy:
      "Tháng kỵ kiêng mua đồ nữ trang do người mang đến tận nơi bán lại. Bất ngờ lúc sáng sớm (mặt trời chưa mọc) có những người thân thích đến nhà rủ đến nơi có đồi đất thì nên tìm cách từ chối."
  },
  "Thủy Diệu": {
    ten: "3. THUỶ DIỆU (thuộc về thuỷ tinh)",
    tho:
      "Thuỷ diệu thuộc về thuỷ tinh\n" +
      "Trong năm nhịn nhục chống kình hiểm nguy\n" +
      "Đạo tặc phản phúc có khi\n" +
      "Huyền vũ chiếu mạng làm thì tà gian\n" +
      "Nam nữ vận mệnh chẳng an\n" +
      "Tháng tư, tháng tám luỵ toàn bi ai\n" +
      "Văn thư khẩu thiệt có hoài\n" +
      "Noi hành dụm miệng lo bày kế mưu\n" +
      "Tang khó chẳng khởi sầu ưu\n" +
      "Mất đồ hao của phiêu lưu giữ gìn\n" +
      "Gặp người quen lạ chớ tin\n" +
      "Bạc tiền mượn hỏi chớ khinh mà lầm",
    luanGiai:
      "Hợp người mệnh Mộc và Kim. Đem đến sự bất ngờ, sự may mắn trong làm ăn buôn bán. Đàn bà có thai cũng được tốt và bình an. Mạng Hoả sẽ gặp đôi phần trở ngại. Nên cẩn ngôn dè dặt chớ gắt gỏng, nếu không gia đình không yên. Biểu thị đau các khớp, đốt xương, thận, có hoạ ở ao, hồ, biển, bồn tắm, cầu phà, vào mùa mưa xấu.",
    kiengKy:
      "Tháng kỵ nếu đang mưu bàn công việc hay xuất hành mà bất ngờ thấy trời báo mây mưa đó là điềm báo việc tính thất bại ra đi gặp nạn không may. Ngoài ra nếu có ai đem gửi món đồ có hình thức thon dài thì không nên nhận, cũng không mua lại đồ cũ có màu sắc đen."
  },
  "Thái Bạch": {
    ten: "4. THÁI BẠCH (Kim tinh Bạch Hổ)",
    tho:
      "Thái bạch sao ấy nặng thay,\n" +
      "Nam nữ máu huyết kỵ rày gươm đao.\n" +
      "Kim tinh Bạch hổ vì sao\n" +
      "Cữ mặc đồ trắng chiếu vào Tây phương.\n" +
      "Cưới gả tạo lập gia đường,\n" +
      "Tháng 5 kỵ lắm, tổn thương chẳng hiền,\n" +
      "Bi ai tang khó hao tiền,\n" +
      "Không tai cũng bệnh trung niên khỏi nào.\n" +
      "Có người cũng nhẹ không sao,\n" +
      "Có kẻ bị vướng tù lao giam cầm,\n" +
      "Bởi do tích đức thiện tâm,\n" +
      "Quý nhân cứu giúp ai đâm được mình.",
    luanGiai:
      "Sao hung tợn (có khi hơn cả La hầu). Ai thuộc mệnh Kim và Hoả đều đại kỵ. Tai nạn đao kiếm, phẫu thuật, tù tội, mất chức... kỵ cả cưới gả làm nhà cửa. Mất máu, chảy máu, tiêu tốn tiền của (nếu bố thí, tiêu tiền thì sẽ không xảy ra sự mất máu). Nếu người thuộc Hoả lục cục thì không nên mổ xẻ vì dễ nhiễm trùng, khó cầm máu, sau phẫu thuật phải chú ý giữ gìn. dễ mất bộ phận trên người.",
    kiengKy:
      "Tháng kỵ gặp lúc mặt trời vừa lặn, bất ngờ có người mời đi dự tiệc hoặc bày trò cờ bạc là điềm phá sản, tai nạn ngã gây thương tích. Nếu toan mưu định việc gì về thương mại vừa ra ngoài trông thấy người đàn bà đội khăn tang là điềm bất lợi."
  },
  "Thái Dương": {
    ten: "5. THÁI DƯƠNG",
    tho:
      "Thái dương chiếu mạng tuổi ta,\n" +
      "Tháng 10, tháng 6 có mà tiền vô,\n" +
      "Cầu Trời, lạy Phật nam mô,\n" +
      "Sao tốt ở phải cây khô ra chồi,\n" +
      "Sao tốt vận xấu than ôi,\n" +
      "Thái dương, Thái bạch đi đôi khác gì,\n" +
      "Hạn nặng phải tránh kẻo nguy,\n" +
      "Chớ ỷ sao tốt mắc thì vạ lây.\n" +
      "Thái dương gặp Mộc là cây\n" +
      "Mùa thu bị khắc hoạ lây đến mình.\n" +
      "Ăn ở ngay thẳng thật tình,\n" +
      "Làm ăn tấn phát quang minh đắc tài",
    luanGiai:
      "Mặt trời, hoan lạc, hồi sinh, dục tính. Dễ hỏng thận, đứt mạch máu não.\n" +
      "Nam giới thường làm ăn phát đạt, may mắn về làm ăn buôn bán, thăng quan tiến chức.\n" +
      "Nữ giới có nhiều sự hân hoan, bạn hữu giúp đỡ, nhiều tiền bạc làm ăn thịnh vượng. Chưa chồng có thể thành hôn trong năm. Có thai thì cũng bình an, trẻ sinh ra khoẻ mạnh, dễ nuôi. Người già đau ốm nhẹ cũng khó qua khỏi được.",
    kiengKy:
      "Đề phòng say mê đắm đuối tình ái lãng mạn. Là sao phá binh: phá những gì đã có. Người có tướng lùn chú ý phòng kỵ. Cầu mưu việc gì cũng không nên chung hùn. Tháng kỵ không nên đeo ngọc thạch trong người, không giữ ngoại tệ, đi ra ngoài thấy cành cây gãy rơi bên vệ đường là điềm nạn. Không biết giữ gìn dễ hỏng thận, não do quá hỷ sinh bi."
  },
  "Vân Hán": {
    ten: "6. VÂN HỚN (Vân Hán — Hỏa Đức)",
    tho:
      "Vận hớn cũng nhẹ không sao,\n" +
      "Mãn năm khẩu thiệt lao đao sơ sài,\n" +
      "Đầu năm đổ bác bạc bài,\n" +
      "Thua nhiều ăn ít hao tài chẳng an,\n" +
      "Văn thư khẩu thiệt đa đoan,\n" +
      "Mang lời chịu tiếng bị quan quở hành.\n" +
      "Hoả Đức chiếu mạng chẳng lành,\n" +
      "Dằn tính nóng nảy tụng tranh chẳng hiền,\n" +
      "Tháng tư, tháng 8 phải kiêng,\n" +
      "Kỵ trong hai tháng chẳng yên gia đình,\n" +
      "Gặp ai gây gổ làm thinh,\n" +
      "Nhịn nhục qua khỏi thì mình chẳng sao.",
    luanGiai:
      "Lửa, điện, bugi, nhiệt độ, sự nóng nảy, sự đấu tranh, mất mát, bực bội. Kẻ tiểu nhân hãm hại. Giấy tờ, chữ ký, đơn từ, cái miệng. Hai con mắt.",
    kiengKy:
      "Đề phòng việc củi lửa trước khi ra khỏi nhà, cấm con em đến những nơi phát hoả, không cho chơi đèn lửa. Lúc trưa bất ngờ có ai đến bàn bạc rủ làm việc tư lợi thì đó là điềm báo bất lợi. Khi ra đi bất ngờ thấy máu đỏ là điềm báo nạn nên quay về. Phòng điện, cháy nổ, cẩn thận việc phát ngôn \"Bệnh tòng khẩu nhập, hoạ tòng khẩu xuất\". Biểu hiện nhịp não, nhịp đời sống."
  },
  "Kế Đô": {
    ten: "7. KẾ ĐÔ",
    tho:
      "Kế đô chiếu mạng năm nay,\n" +
      "Tháng 3, tháng 9 bi ai khóc ròng.\n" +
      "Đàn bà vận mạng long đong,\n" +
      "Ốm đau hao tán hạn trong năm này.\n" +
      "Như trời u ám kéo mây,\n" +
      "Đàn ông tuy nhẹ cũng lây như nàng.\n" +
      "Phúc lớn qua khỏi đặng yên,\n" +
      "Không thì tai hoạ vướng mang có ngày,\n" +
      "Phòng ngừa làm vấp rủi thay,\n" +
      "Thi ân bố đức thẳng ngay nhẹ nhàng.\n" +
      "Tham tài dục lợi chẳng an,\n" +
      "Thương người phải mắc chớ than chớ buồn",
    luanGiai:
      "Cái mưu, mẹo, thủ đoạn. Kiện tụng, thù hằn, hãm hại, chia cắt, ly dị... Hung tinh thường đem đến sự buồn bã chán nản, thờ ơ. Sao tài lộc sinh nở, thăng quan tiến chức nhưng cũng lại là triệt phá tinh: vật tổn, tang phế gia bần, người thân vô cớ mang buồn đến cho ta.\n" +
      "Đàn ông hiếu sắc dễ bị con gái làm nhục. Đàn bà gặp sao này có thai lại may lạ thường cho cả người chồng và khi sinh nở cũng được yên lành. Đàn bà không có thai nghén thì lao đao lận đận lắm, làm ăn gặp nhiều trở ngại chẳng có lợi gì cả.\n" +
      "Trong gia đình mua sắm được đồ đạc hay đồ trang trí nhà cửa.",
    kiengKy:
      "Kiêng mặc đồ toàn trắng, kiêng đeo kim cương, trang sức quý. Ra đi bất ngờ trông thấy người đàn bà xoã tóc, khóc lể lễ là điềm không hay. Xẩm tối có người đến xin ngủ nhờ nên từ chối tuyệt đối."
  },
  "Thái Âm": {
    ten: "8. THÁI ÂM",
    tho:
      "Thái âm chiếu mạng năm nay,\n" +
      "Khỏi bị đau mắt trặc tay trẹo giò.\n" +
      "Đàn ông ít nặng nhẹ lo\n" +
      "Đàn bà khẩu thiệt đôi co rày rà,\n" +
      "Thân nhân lân cận chẳng hoà,\n" +
      "Nói hành nói lén vậy mà sau lưng,\n" +
      "Ốm đau qua khỏi thì mừng,\n" +
      "Hao tài tổn sức ta đừng có than,\n" +
      "Bản mệnh chẳng vững không an,\n" +
      "Phòng người phản phúc vu oan cho mình\n" +
      "Đất bằng sóng dậy thình lình\n" +
      "Câu trận chiếu mạng chống kình chẳng nên.",
    luanGiai:
      "Làm chủ tài sản, bất động sản, nhà cửa có may, được kẻ khác đề cao những chức vụ quan trọng. Trái lại lại có tang tóc. Nữ nhân đầm ấm vui vẻ, thoả nguyện ước mơ, khoái cảm. Nam do duyên kỳ ngộ có thể gặp người tình hoặc sẽ lấy vợ. Hoan lạc, hồi xuân, dục tính.",
    kiengKy:
      "Cố tránh những cuộc đứng chung hay đảm bảo những gì có tính trách nhiệm cho tương lai. Không nên đi xem xác chết. Ngồi trên ô tô trông thấy mèo hay chó trắng băng qua đường thì nên quay về. Nếu ai mang đồ vật không hoá đơn đến nhà bán hoặc nhờ giới thiệu thì nên từ chối."
  },
  "Mộc Đức": {
    ten: "9. MỘC ĐỨC",
    tho:
      "Mộc đức nhằm tuổi năm nay,\n" +
      "Tháng 10, tháng chạp đặng hay tin mừng,\n" +
      "Có kẻ trợ giúp không chừng,\n" +
      "Bạc tiền vay hỏi đem dưng lẹ làng.\n" +
      "Thanh long chiếu mạng vững vàng,\n" +
      "Có người rủ bảo chỉ đường làm ăn,\n" +
      "Cũng như trời tối gặp trăng,\n" +
      "Cá kia gặp nước làm ăn có đường.\n" +
      "Sao tốt Mộc đức, Thái dương,\n" +
      "Nếu gặp hạn nặng bình thường chẳng nên,\n" +
      "Ăn ở ngay thẳng gặp hên,\n" +
      "Lòng ở bạc ác bề trên quở hành.",
    luanGiai:
      "Danh giá vẻ vang, giấy tờ phong thăng, tiền của. Làm quan được thăng quan, người thường được quý nhân phù trợ. Việc sở cầu đều được xứng ý. Nhưng cũng có tiểu nhân hãm hại, không được đến nơi có cãi vã.",
    kiengKy:
      "Người ốm đến xin ở nhờ nhà đi lấy thuốc nên từ chối. Ra đi bất ngờ gặp con vật có lông màu xanh nằm chết thì đó là điềm nạn. Nếu có việc thì lẳng lặng mà làm đừng đem kể với người khác mà chuốc lấy bực mình. Nữ nhân đừng có ghen bóng ghen gió."
  }
};

// ==================== 7. TỰ ĐỘNG TÍCH HỢP GIAO DIỆN BONUS LÊN TRANG CHÍNH ====================
(function () {
  "use strict";

  const DIA_CHI_LIST = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const RING_QUAI = ["Cấn", "Chấn", "Tốn", "Ly", "Khôn", "Đoài", "Càn", "Khảm"];
  const RING_CUNG_TEN = ["NGUYÊN CÁT", "ĐẠI AN", "PHÁ BẠI", "THÔNG THIÊN", "CÔ THƯƠNG", "THỤ ÁM", "ĐỊA LỢI", "KHÔNG VONG"];
  const LUC_THAP_TU_QUAI = {
    "Càn-Càn": "Bát Thuần Càn", "Càn-Đoài": "Thiên Trạch Lý", "Càn-Ly": "Thiên Hỏa Đồng Nhân", "Càn-Chấn": "Thiên Lôi Vô Vọng",
    "Càn-Tốn": "Thiên Phong Cấu", "Càn-Khảm": "Thiên Thủy Tụng", "Càn-Cấn": "Thiên Sơn Độn", "Càn-Khôn": "Thiên Địa Bĩ",
    "Đoài-Càn": "Trạch Thiên Quải", "Đoài-Đoài": "Bát Thuần Đoài", "Đoài-Ly": "Trạch Hỏa Cách", "Đoài-Chấn": "Trạch Lôi Tùy",
    "Đoài-Tốn": "Trạch Phong Đại Quá", "Đoài-Khảm": "Trạch Thủy Khốn", "Đoài-Cấn": "Trạch Sơn Hàm", "Đoài-Khôn": "Trạch Địa Tụy",
    "Ly-Càn": "Hỏa Thiên Đại Hữu", "Ly-Đoài": "Hỏa Trạch Khuê", "Ly-Ly": "Bát Thuần Ly", "Ly-Chấn": "Hỏa Lôi Phệ Hạp",
    "Ly-Tốn": "Hỏa Phong Đỉnh", "Ly-Khảm": "Hỏa Thủy Vị Tế", "Ly-Cấn": "Hỏa Sơn Lữ", "Ly-Khôn": "Hỏa Địa Tấn",
    "Chấn-Càn": "Lôi Thiên Đại Tráng", "Chấn-Đoài": "Lôi Trạch Quy Muội", "Chấn-Ly": "Lôi Hỏa Phong", "Chấn-Chấn": "Bát Thuần Chấn",
    "Chấn-Tốn": "Lôi Phong Hằng", "Chấn-Khảm": "Lôi Thủy Giải", "Chấn-Cấn": "Lôi Sơn Tiểu Quá", "Chấn-Khôn": "Lôi Địa Dự",
    "Tốn-Càn": "Phong Thiên Tiểu Súc", "Tốn-Đoài": "Phong Trạch Trung Phu", "Tốn-Ly": "Phong Hỏa Gia Nhân", "Tốn-Chấn": "Phong Lôi Ích",
    "Tốn-Tốn": "Bát Thuần Tốn", "Tốn-Khảm": "Phong Thủy Hoán", "Tốn-Cấn": "Phong Sơn Tiệm", "Tốn-Khôn": "Phong Địa Quan",
    "Khảm-Càn": "Thủy Thiên Nhu", "Khảm-Đoài": "Thủy Trạch Tiết", "Khảm-Ly": "Thủy Hỏa Ký Tế", "Khảm-Chấn": "Thủy Lôi Truân",
    "Khảm-Tốn": "Thủy Phong Tỉnh", "Khảm-Khảm": "Bát Thuần Khảm", "Khảm-Cấn": "Thủy Sơn Kiển", "Khảm-Khôn": "Thủy Địa Tỷ",
    "Cấn-Càn": "Sơn Thiên Đại Súc", "Cấn-Đoài": "Sơn Trạch Tổn", "Cấn-Ly": "Sơn Hỏa Bí", "Cấn-Chấn": "Sơn Lôi Di",
    "Cấn-Tốn": "Sơn Phong Cổ", "Cấn-Khảm": "Sơn Thủy Mông", "Cấn-Cấn": "Bát Thuần Cấn", "Cấn-Khôn": "Sơn Địa Bác",
    "Khôn-Càn": "Địa Thiên Thái", "Khôn-Đoài": "Địa Trạch Lâm", "Khôn-Ly": "Địa Hỏa Minh Di", "Khôn-Chấn": "Địa Lôi Phục",
    "Khôn-Tốn": "Địa Phong Thăng", "Khôn-Khảm": "Địa Thủy Sư", "Khôn-Cấn": "Địa Sơn Khiêm", "Khôn-Khôn": "Bát Thuần Khôn"
  };

  const LOAI_VIEC_LABELS = {
    cau_tai: "1. Cầu Tài — Kinh Doanh (Trang 6–7)",
    cho_tin: "2. Chờ Tin — Người Đi Xa (Trang 7)",
    xuat_hanh: "3. Xuất Hành — Đi Xa (Trang 7)",
    hon_nhan: "4. Hôn Nhân — Gia Đạo (Trang 7–8)",
    nguoi_den: "5. Người Đến Nhà — Mục Đích (Trang 8)",
    tin_tuc: "6. Tin Tức — Hư Thực (Trang 8)",
    quy_nhan: "7. Gặp Quý Nhân — Yết Kiến (Trang 8–9)"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function timThongTinCungTuTrang() {
    // Cố gắng đọc trạng thái hiện tại từ DOM của chan_linh_nhan_don.html
    const textBody = document.body ? document.body.innerText : "";
    let cungGio = null;
    let cungMenh = null;
    const matchTh = textBody.match(/Thượng quái\s*\(Khí Giờ[^)]*\):\s*([A-ZÀ-Ỹ\s]+)\s*\(([^)]+)\)/i);
    const matchHa = textBody.match(/Hạ quái\s*\(Cung Mệnh[^)]*\):\s*([A-ZÀ-Ỹ\s]+)\s*\(([^)]+)\)/i);
    if (matchTh) {
      cungGio = { ten: matchTh[1].trim().toUpperCase(), quai: matchTh[2].trim() };
    }
    if (matchHa) {
      cungMenh = { ten: matchHa[1].trim().toUpperCase(), quai: matchHa[2].trim() };
    }

    // Đọc các select có sẵn trên form chính (nếu có)
    const selects = Array.from(document.querySelectorAll("select"));
    let gioiTinh = "nu";
    let gioChi = "Mão";
    let chiNgay = "Tý";

    selects.forEach(sel => {
      const val = (sel.value || "").trim();
      const txt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : "";
      if (val === "nam" || /Nam/i.test(txt)) gioiTinh = "nam";
      else if (val === "nu" || /Nữ/i.test(txt)) gioiTinh = "nu";

      const mChi = txt.match(/Giờ\s+(Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi)/i);
      if (mChi) gioChi = mChi[1];
      else if (DIA_CHI_LIST.includes(val) && /ngày|chi/i.test((sel.id || "") + (sel.name || "") + (sel.previousElementSibling ? sel.previousElementSibling.innerText : ""))) {
        chiNgay = val;
      }
    });

    return { cungGio, cungMenh, gioiTinh, gioChi, chiNgay };
  }

  function injectBonusStyles() {
    if (document.getElementById("cl-bonus-style")) return;
    const style = document.createElement("style");
    style.id = "cl-bonus-style";
    style.textContent = `
      #cl-bonus-wrapper {
        margin: 22px auto;
        max-width: 960px;
        background: linear-gradient(180deg, rgba(20, 26, 42, 0.96) 0%, rgba(13, 18, 30, 0.98) 100%);
        border: 1px solid rgba(234, 179, 8, 0.42);
        border-radius: 14px;
        padding: 18px 20px;
        color: #f1f5f9;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        box-shadow: 0 10px 30px rgba(0,0,0,0.45);
      }
      .cl-bonus-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        border-bottom: 1px dashed rgba(234, 179, 8, 0.35);
        padding-bottom: 12px;
        margin-bottom: 16px;
      }
      .cl-bonus-title {
        font-size: 1.05rem;
        font-weight: 700;
        color: #facc15;
        letter-spacing: 0.3px;
        margin: 0;
      }
      .cl-bonus-subtitle {
        font-size: 0.8rem;
        color: #94a3b8;
        margin-top: 3px;
      }
      .cl-bonus-toggle {
        background: rgba(234, 179, 8, 0.16);
        color: #fde047;
        border: 1px solid rgba(234, 179, 8, 0.45);
        border-radius: 8px;
        padding: 6px 12px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
      }
      .cl-bonus-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
        gap: 12px;
        margin-bottom: 14px;
      }
      .cl-bonus-field label {
        display: block;
        font-size: 0.78rem;
        color: #cbd5e1;
        margin-bottom: 5px;
        font-weight: 600;
      }
      .cl-bonus-field input, .cl-bonus-field select {
        width: 100%;
        box-sizing: border-box;
        background: #0f172a;
        border: 1px solid rgba(148, 163, 184, 0.35);
        color: #f8fafc;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 0.9rem;
      }
      .cl-bonus-field input:focus, .cl-bonus-field select:focus {
        outline: none;
        border-color: #facc15;
      }
      .cl-bonus-btn {
        width: 100%;
        background: linear-gradient(90deg, #d97706, #eab308);
        color: #0f172a;
        font-weight: 800;
        border: none;
        border-radius: 9px;
        padding: 11px 16px;
        font-size: 0.92rem;
        cursor: pointer;
        margin-bottom: 16px;
        transition: opacity 0.2s;
      }
      .cl-bonus-btn:hover { opacity: 0.92; }
      .cl-bonus-card {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 14px;
      }
      .cl-bonus-card h4 {
        margin: 0 0 10px 0;
        font-size: 0.95rem;
        color: #fde047;
        border-left: 3px solid #eab308;
        padding-left: 9px;
      }
      .cl-bonus-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .cl-badge {
        background: rgba(234, 179, 8, 0.14);
        border: 1px solid rgba(234, 179, 8, 0.35);
        color: #fef08a;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 600;
      }
      .cl-badge-blue {
        background: rgba(56, 189, 248, 0.14);
        border-color: rgba(56, 189, 248, 0.35);
        color: #bae6fd;
      }
      .cl-badge-red {
        background: rgba(248, 113, 113, 0.15);
        border-color: rgba(248, 113, 113, 0.38);
        color: #fecaca;
      }
      .cl-tho-box {
        background: rgba(30, 41, 59, 0.75);
        border-left: 3px solid #38bdf8;
        padding: 10px 12px;
        border-radius: 6px;
        font-style: italic;
        white-space: pre-line;
        line-height: 1.55;
        font-size: 0.86rem;
        color: #e2e8f0;
        margin: 8px 0;
      }
      .cl-text-block {
        font-size: 0.87rem;
        line-height: 1.58;
        color: #cbd5e1;
        white-space: pre-line;
        margin: 6px 0;
      }
      .cl-hao-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 8px;
        font-size: 0.83rem;
      }
      .cl-hao-table th, .cl-hao-table td {
        border: 1px solid rgba(148, 163, 184, 0.22);
        padding: 6px 8px;
        text-align: center;
      }
      .cl-hao-table th {
        background: rgba(30, 41, 59, 0.9);
        color: #fde047;
      }
      .cl-hao-active {
        background: rgba(234, 179, 8, 0.18);
        font-weight: 700;
        color: #fef08a;
      }
    `;
    document.head.appendChild(style);
  }

  function renderBonusResults() {
    const outEl = document.getElementById("cl_bonus_output");
    if (!outEl) return;

    const namSinh = parseInt(document.getElementById("cl_b_namSinh").value, 10) || 2000;
    const namXem = parseInt(document.getElementById("cl_b_namXem").value, 10) || 2027;
    const gioiTinh = document.getElementById("cl_b_gioiTinh").value;
    const loaiViec = document.getElementById("cl_b_loaiViec").value;
    const chiNgay = document.getElementById("cl_b_chiNgay").value;
    const gioChi = document.getElementById("cl_b_gioChi").value;

    // 1. Tính Cửu Diệu Tinh & Chân Linh Nhân Độn (Trang 12–14 + 21–25)
    const cd = window.tinhCuuDieuChanLinh({ namSinh, namXem, gioiTinh });
    const gioiTinhLabel = gioiTinh === "nu" ? "Nữ Mệnh" : "Nam Mệnh";

    // Lấy dữ liệu sao chính (theo tuổi mụ) và sao chiếu mệnh trên địa bàn
    const saoChinhInfo = cd.chiTietSaoCuuDieu;
    const saoChieuMenhInfo = cd.cungChieuMenh.chiTietSao;
    const saoTuoiCungInfo = cd.cungTuoiHienTai.chiTietSao;

    // 2. Tính Quẻ Cá Nhân Cách 3 (Trang 9–11)
    const pageInfo = timThongTinCungTuTrang();
    const idxGio = Math.max(0, RING_QUAI.indexOf(pageInfo.cungGio ? pageInfo.cungGio.quai : "Càn"));
    const cungCanMenhName = pageInfo.cungMenh ? pageInfo.cungMenh.quai : cd.cungPhiQuai;

    const c3 = window.tinhQueCaNhanCach3({
      idxGio,
      chiNgay,
      gioChi,
      gioiTinh,
      namSinh,
      namXem,
      chiMenh: window.tinhCanChiNam(namSinh).chi,
      cungCanMenhName
    });
    const tenQueCach3 = LUC_THAP_TU_QUAI[c3.thuongQuai + "-" + c3.haQuai] || (c3.thuongQuai + " / " + c3.haQuai);

    // 3. Luận 7 Loại Việc theo Khí Giờ (Trang 6–9)
    const tenCungGio = pageInfo.cungGio ? pageInfo.cungGio.ten : RING_CUNG_TEN[idxGio];
    const luanViecText = (window.CHAN_LINH_DATA.loaiViec[loaiViec] && window.CHAN_LINH_DATA.loaiViec[loaiViec][tenCungGio]) || "Chưa có dữ liệu.";

    let html = "";

    // KHỐI A: CỬU DIỆU TINH THEO TUỔI MỤ & CHÂN LINH NHÂN ĐỘN (TRANG 12–14 & 21–25)
    html += `
      <div class="cl-bonus-card">
        <h4>I. Cửu Diệu Tinh Theo Tuổi Mụ & Chân Linh Nhân Độn (Trang 12–14 & 21–25)</h4>
        <div class="cl-bonus-badges">
          <span class="cl-badge">Năm sinh: ${cd.namSinh} (${cd.canChiNamSinh}) · ${gioiTinhLabel}</span>
          <span class="cl-badge cl-badge-blue">Năm xem ${cd.namXem}: ${cd.namXem} − ${cd.namSinh} = ${cd.tongA} → Tuổi mụ: ${cd.tuoiMu} tuổi</span>
          <span class="cl-badge">Cung Phi: ${cd.cungPhiQuai} (Can đại diện: ${cd.canCungPhi})</span>
        </div>
        <div class="cl-text-block">
          • <strong>Sao Cửu Diệu lưu niên (theo tuổi mụ ${cd.tuoiMu}, dư ${cd.du9}):</strong> <span style="color:#facc15;font-weight:700;">${escapeHtml(cd.saoCuuDieuNam)}</span><br>
          • <strong>Sao Chiếu Mệnh trên Địa Bàn Chân Linh:</strong> Cung <strong>${escapeHtml(cd.cungChieuMenh.cung)}</strong> (${escapeHtml(cd.cungChieuMenh.quai)}) → Sao <span style="color:#38bdf8;font-weight:700;">${escapeHtml(cd.cungChieuMenh.sao)}</span><br>
          • <strong>Sao tại Cung Tuổi Mụ ${cd.tuoiMu}:</strong> Cung <strong>${escapeHtml(cd.cungTuoiHienTai.cung)}</strong> (${escapeHtml(cd.cungTuoiHienTai.quai)}) → Sao <span style="color:#f87171;font-weight:700;">${escapeHtml(cd.cungTuoiHienTai.sao)}</span><br>
          • <strong>Phép Giải Hạn (Trang 14):</strong> ${escapeHtml(cd.phepGiaiHan)}
        </div>
    `;

    if (saoChinhInfo) {
      html += `
        <div style="margin-top:12px; border-top:1px solid rgba(148,163,184,0.2); padding-top:10px;">
          <div style="font-weight:700; color:#fde047; font-size:0.9rem;">
            ★ Chi Tiết Sao Lưu Niên Tuổi Mụ ${cd.tuoiMu}: ${escapeHtml(saoChinhInfo.ten)}
          </div>
          <div class="cl-tho-box">${escapeHtml(saoChinhInfo.tho)}</div>
          <div class="cl-text-block"><strong>• Luận giải tính chất:</strong> ${escapeHtml(saoChinhInfo.luanGiai)}</div>
          <div class="cl-text-block" style="color:#fecaca;"><strong>• Kiêng kỵ & Điềm báo:</strong> ${escapeHtml(saoChinhInfo.kiengKy)}</div>
        </div>
      `;
    }

    if (saoChieuMenhInfo && cd.cungChieuMenh.sao !== cd.saoCuuDieuNam) {
      html += `
        <div style="margin-top:12px; border-top:1px solid rgba(148,163,184,0.2); padding-top:10px;">
          <div style="font-weight:700; color:#7dd3fc; font-size:0.9rem;">
            ★ Chi Tiết Sao Chiếu Mệnh Trên Địa Bàn: ${escapeHtml(saoChieuMenhInfo.ten)}
          </div>
          <div class="cl-tho-box">${escapeHtml(saoChieuMenhInfo.tho)}</div>
          <div class="cl-text-block"><strong>• Luận giải tính chất:</strong> ${escapeHtml(saoChieuMenhInfo.luanGiai)}</div>
          <div class="cl-text-block" style="color:#fecaca;"><strong>• Kiêng kỵ & Điềm báo:</strong> ${escapeHtml(saoChieuMenhInfo.kiengKy)}</div>
        </div>
      `;
    }

    if (saoTuoiCungInfo && cd.cungTuoiHienTai.sao !== cd.saoCuuDieuNam && cd.cungTuoiHienTai.sao !== cd.cungChieuMenh.sao) {
      html += `
        <div style="margin-top:12px; border-top:1px solid rgba(148,163,184,0.2); padding-top:10px;">
          <div style="font-weight:700; color:#fca5a5; font-size:0.9rem;">
            ★ Chi Tiết Sao Tại Cung Tuổi Mụ ${cd.tuoiMu}: ${escapeHtml(saoTuoiCungInfo.ten)}
          </div>
          <div class="cl-tho-box">${escapeHtml(saoTuoiCungInfo.tho)}</div>
          <div class="cl-text-block"><strong>• Luận giải tính chất:</strong> ${escapeHtml(saoTuoiCungInfo.luanGiai)}</div>
          <div class="cl-text-block" style="color:#fecaca;"><strong>• Kiêng kỵ & Điềm báo:</strong> ${escapeHtml(saoTuoiCungInfo.kiengKy)}</div>
        </div>
      `;
    }

    html += `</div>`;

    // KHỐI B: LUẬN CHI TIẾT 7 LOẠI VIỆC THEO KHÍ ĐƠN CỦA GIỜ (TRANG 6–9)
    html += `
      <div class="cl-bonus-card">
        <h4>II. Luận Chi Tiết Loại Việc Theo Khí Đơn Của Giờ (Trang 6–9)</h4>
        <div class="cl-bonus-badges">
          <span class="cl-badge">Khí Giờ đang xét: ${escapeHtml(tenCungGio)}</span>
          <span class="cl-badge cl-badge-blue">${escapeHtml(LOAI_VIEC_LABELS[loaiViec])}</span>
        </div>
        <div class="cl-text-block">${escapeHtml(luanViecText)}</div>
      </div>
    `;

    // KHỐI C: CÁCH 3 — TÍNH QUẺ CHI TIẾT CHO CÁ NHÂN (TRANG 9–11)
    html += `
      <div class="cl-bonus-card">
        <h4>III. Cách 3: Tính Quẻ Chi Tiết Cho Cá Nhân (Trang 9–11)</h4>
        <div class="cl-bonus-badges">
          <span class="cl-badge">Quẻ Kép Cá Nhân: ${escapeHtml(tenQueCach3)} (${escapeHtml(c3.thuongQuai)} / ${escapeHtml(c3.haQuai)})</span>
          <span class="cl-badge cl-badge-blue">Hào Nguyên Đường: Hào ${c3.haoNguyenDuong} (Tổng Tiên Thiên = ${c3.soTienThien.tong})</span>
          <span class="cl-badge cl-badge-red">Hào Động (Giờ ${escapeHtml(gioChi)}): Hào ${c3.haoDong}</span>
        </div>
        <div class="cl-text-block">
          • <strong>Cung Chi Mệnh (${escapeHtml(c3.chiMenh)}):</strong> ${escapeHtml(c3.cungChiMenh)} · <strong>Cung Phi Bát Trạch:</strong> ${escapeHtml(c3.cungPhiMenhChu.quai)} (Số ${c3.cungPhiMenhChu.so})<br>
          • <strong>Ghi chú sách gốc:</strong> ${escapeHtml(c3.ghiChu)}
        </div>
        <table class="cl-hao-table">
          <thead>
            <tr>
              <th>Vị Trí Hào</th>
              <th>Cặp Địa Chi An Hào</th>
              <th>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            ${c3.ganChi6Hao.slice().reverse().map(item => {
              const isDong = item.hao === c3.haoDong;
              const tags = [];
              if (item.laNguyenDuong) tags.push("Hào Nguyên Đường (Tý-Ngọ)");
              if (isDong) tags.push("⚡ HÀO ĐỘNG (Giờ " + gioChi + ")");
              return `
                <tr class="${isDong ? "cl-hao-active" : ""}">
                  <td>Hào ${item.hao}</td>
                  <td>${item.capChi.join(" – ")}</td>
                  <td>${tags.length ? tags.join(" · ") : "Hào Tĩnh"}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    outEl.innerHTML = html;
  }

  function mountBonusUI() {
    if (document.getElementById("cl-bonus-wrapper")) return;
    injectBonusStyles();

    const pageInfo = timThongTinCungTuTrang();
    const currentYear = new Date().getFullYear();

    const wrapper = document.createElement("section");
    wrapper.id = "cl-bonus-wrapper";
    wrapper.innerHTML = `
      <div class="cl-bonus-header">
        <div>
          <h3 class="cl-bonus-title">✦ PHẦN MỞ RỘNG (TRANG 6–25): TUỔI MỤ · CỬU DIỆU TINH · QUẺ CÁ NHÂN CÁCH 3</h3>
          <div class="cl-bonus-subtitle">Tự động tính Tuổi Mụ = (Năm cần xem − Năm sinh) + 1 · Luận 9 Sao Cửu Diệu, 7 Loại Việc & Quẻ Cách 3</div>
        </div>
        <button type="button" id="cl_bonus_toggle" class="cl-bonus-toggle">▲ Thu gọn</button>
      </div>

      <div id="cl_bonus_body">
        <div class="cl-bonus-grid">
          <div class="cl-bonus-field">
            <label for="cl_b_namSinh">Năm sinh (Âm lịch)</label>
            <input type="number" id="cl_b_namSinh" value="2000" min="1900" max="2100" placeholder="VD: 2000">
          </div>
          <div class="cl-bonus-field">
            <label for="cl_b_namXem">Năm hiện hành cần xem</label>
            <input type="number" id="cl_b_namXem" value="${currentYear === 2026 ? 2027 : currentYear}" min="1900" max="2150" placeholder="VD: 2027">
          </div>
          <div class="cl-bonus-field">
            <label for="cl_b_gioiTinh">Giới tính Mệnh chủ</label>
            <select id="cl_b_gioiTinh">
              <option value="nu" ${pageInfo.gioiTinh === "nu" ? "selected" : ""}>Nữ Mệnh (Đi nghịch)</option>
              <option value="nam" ${pageInfo.gioiTinh === "nam" ? "selected" : ""}>Nam Mệnh (Đi thuận)</option>
            </select>
          </div>
          <div class="cl-bonus-field">
            <label for="cl_b_loaiViec">Loại việc cần luận (Tr.6–9)</label>
            <select id="cl_b_loaiViec">
              ${Object.entries(LOAI_VIEC_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div class="cl-bonus-field">
            <label for="cl_b_chiNgay">Chi Ngày xem (Cách 3)</label>
            <select id="cl_b_chiNgay">
              ${DIA_CHI_LIST.map(c => `<option value="${c}" ${c === pageInfo.chiNgay ? "selected" : ""}>Ngày ${c}</option>`).join("")}
            </select>
          </div>
          <div class="cl-bonus-field">
            <label for="cl_b_gioChi">Giờ xem (Cách 3)</label>
            <select id="cl_b_gioChi">
              ${DIA_CHI_LIST.map(c => `<option value="${c}" ${c === pageInfo.gioChi ? "selected" : ""}>Giờ ${c}</option>`).join("")}
            </select>
          </div>
        </div>

        <button type="button" id="cl_bonus_calc_btn" class="cl-bonus-btn">⚡ LUẬN TUỔI MỤ · CỬU DIỆU TINH & QUẺ CÁ NHÂN (TRANG 6–25)</button>

        <div id="cl_bonus_output"></div>
      </div>
    `;

    // Chèn vào cuối vùng nội dung chính (trước footer nếu có)
    const mainContainer = document.querySelector("main, .container, .wrapper") || document.body;
    const footer = mainContainer.querySelector("footer");
    if (footer) {
      mainContainer.insertBefore(wrapper, footer);
    } else {
      mainContainer.appendChild(wrapper);
    }

    // Sự kiện thu gọn / mở rộng
    const toggleBtn = document.getElementById("cl_bonus_toggle");
    const bodyEl = document.getElementById("cl_bonus_body");
    toggleBtn.addEventListener("click", function () {
      const isHidden = bodyEl.style.display === "none";
      bodyEl.style.display = isHidden ? "block" : "none";
      toggleBtn.textContent = isHidden ? "▲ Thu gọn" : "▼ Mở rộng";
    });

    // Sự kiện tính toán khi bấm nút hoặc đổi giá trị
    document.getElementById("cl_bonus_calc_btn").addEventListener("click", renderBonusResults);
    ["cl_b_namSinh", "cl_b_namXem", "cl_b_gioiTinh", "cl_b_loaiViec", "cl_b_chiNgay", "cl_b_gioChi"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", renderBonusResults);
    });

    // Đồng bộ tự động nếu người dùng đổi select ở form chính phía trên
    document.querySelectorAll("select").forEach(sel => {
      if (!sel.id.startsWith("cl_b_")) {
        sel.addEventListener("change", function () {
          setTimeout(renderBonusResults, 60);
        });
      }
    });

    // Tính ngay lần đầu khi mở trang (mặc định hiển thị ví dụ 2000 - Nữ - 2027 = 28 tuổi mụ)
    renderBonusResults();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBonusUI);
  } else {
    mountBonusUI();
  }
})();
