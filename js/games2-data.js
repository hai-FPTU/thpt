/* =========================================================
   DỮ LIỆU CHO 4 TRÒ CHƠI MỚI (sửa trực tiếp tại đây)
   - obstacle : Vượt chướng ngại vật (đoán hình + từ khoá)
   - crossword: Giải ô chữ
   - rebus    : Đuổi hình bắt chữ (biểu tượng cảm xúc)
   - robot    : Lập trình robot tìm đường
   ========================================================= */
window.G2 = {

/* ---------- VƯỢT CHƯỚNG NGẠI VẬT ----------
   5 mảnh ghép (4 góc + trung tâm) che một bức hình. Trả lời đúng câu hỏi để mở mảnh.
   Đoán từ khoá càng sớm càng nhiều điểm. */
obstacle: [
  { key: 'DEEPFAKE', show: 'DEEPFAKE', note: 'Nội dung giả mạo hình ảnh, giọng nói người thật do AI tạo ra.',
    svg: '<rect width="400" height="300" fill="#0b1736"/><g opacity=".25" stroke="#38bdf8"><path d="M0 60h400M0 120h400M0 180h400M0 240h400M80 0v300M160 0v300M240 0v300M320 0v300"/></g>' +
      '<rect x="20" y="18" width="360" height="264" rx="14" fill="none" stroke="#f43f5e" stroke-width="4" stroke-dasharray="14 10"/><circle cx="46" cy="42" r="8" fill="#f43f5e"/><text x="60" y="48" fill="#fda4af" font-family="Arial" font-weight="700" font-size="16">REC</text>' +
      '<path d="M200 62c-52 0-80 38-80 86 0 56 34 98 80 98z" fill="#fcd9b6"/><path d="M200 62c52 0 80 38 80 86 0 56-34 98-80 98z" fill="#0e7490"/>' +
      '<g stroke="#67e8f9" stroke-width="2" fill="none"><path d="M200 62l40 30 40 56-40 42-40 56M240 92l-40 56 40 42M200 148h80M240 190l40-42"/></g>' +
      '<g fill="#67e8f9"><rect x="252" y="112" width="10" height="10"/><rect x="266" y="126" width="10" height="10"/><rect x="246" y="208" width="10" height="10"/><rect x="214" y="226" width="8" height="8"/></g>' +
      '<ellipse cx="172" cy="138" rx="12" ry="8" fill="#1e293b"/><ellipse cx="230" cy="138" rx="12" ry="8" fill="#22d3ee"/><path d="M160 196q20 18 40 4" stroke="#9f1239" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M200 200q18 12 38-6" stroke="#22d3ee" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(300 200)"><path d="M0 30c0-24 16-34 34-34s34 10 34 34c0 22-16 38-34 38S0 52 0 30z" fill="#fde68a"/><circle cx="22" cy="24" r="6" fill="#0b1736"/><circle cx="46" cy="24" r="6" fill="#0b1736"/><path d="M20 48q14 10 28 0" stroke="#0b1736" stroke-width="4" fill="none"/></g>' +
      '<g transform="translate(40 210)" stroke="#a78bfa" stroke-width="5" stroke-linecap="round"><path d="M0 30v-8M14 38v-24M28 44v-36M42 36v-20M56 30v-8M70 40v-28"/></g>',
    q: [
      { q: 'AI có thể nhân bản giọng nói của một người chỉ từ…', o: ['Vài giây ghi âm', 'Khi gặp trực tiếp', 'Không thể làm được'], a: 0, e: 'Chỉ vài giây ghi âm trên mạng xã hội đã đủ để AI bắt chước giọng.' },
      { q: 'Dấu hiệu nghi ngờ một video bị làm giả:', o: ['Khẩu hình lệch với tiếng nói', 'Video có phụ đề', 'Video quay ban ngày'], a: 0, e: 'Soi khẩu hình, ánh sáng da, viền tóc, chớp mắt; quan trọng nhất là kiểm chứng nguồn.' },
      { q: 'Gặp video giật gân chưa rõ nguồn, em nên:', o: ['Chia sẻ ngay', 'Kiểm chứng ở nguồn chính thức', 'Bình luận chê bai'], a: 1, e: 'Không lan truyền khi chưa kiểm chứng.' },
      { q: 'Nội dung AI mô phỏng người thật, sự kiện thật cần:', o: ['Được gắn nhãn nhận biết', 'Đăng ẩn danh', 'Xoá sau một ngày'], a: 0, e: 'Luật Trí tuệ nhân tạo yêu cầu gắn nhãn nội dung do AI tạo.' },
      { q: 'Từ khoá ghép từ “deep” (học sâu) và một từ tiếng Anh nghĩa là “giả”:', o: ['fake', 'face', 'fast'], a: 0, e: '“Fake” nghĩa là giả.' }
    ] },
  { key: 'CHATBOT', show: 'CHATBOT', note: 'Chương trình trò chuyện với con người bằng ngôn ngữ tự nhiên.',
    svg: '<rect width="400" height="300" fill="#ecfeff"/><circle cx="330" cy="50" r="70" fill="#cffafe"/><circle cx="60" cy="260" r="80" fill="#e0e7ff"/>' +
      '<line x1="150" y1="40" x2="150" y2="70" stroke="#334155" stroke-width="6"/><circle cx="150" cy="34" r="10" fill="#f97316"/>' +
      '<rect x="80" y="70" width="140" height="120" rx="28" fill="#2563eb"/><rect x="98" y="92" width="104" height="66" rx="16" fill="#0b1736"/><circle cx="128" cy="124" r="11" fill="#67e8f9"/><circle cx="172" cy="124" r="11" fill="#67e8f9"/><path d="M132 146q18 10 36 0" stroke="#67e8f9" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<rect x="66" y="112" width="14" height="40" rx="6" fill="#1d4ed8"/><rect x="220" y="112" width="14" height="40" rx="6" fill="#1d4ed8"/><rect x="100" y="196" width="100" height="64" rx="16" fill="#3b82f6"/><circle cx="150" cy="228" r="12" fill="#fde68a"/>' +
      '<path d="M250 60h110a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16h-70l-24 20v-20h-16a16 16 0 0 1-16-16V76a16 16 0 0 1 16-16z" fill="#fff" stroke="#94a3b8" stroke-width="2"/><text x="268" y="102" font-family="Arial" font-weight="700" font-size="20" fill="#0f172a">Xin chào!</text>' +
      '<path d="M262 170h96a14 14 0 0 1 14 14v32a14 14 0 0 1-14 14h-60l-20 18v-18h-16a14 14 0 0 1-14-14v-32a14 14 0 0 1 14-14z" fill="#f97316"/><circle cx="290" cy="200" r="7" fill="#fff"/><circle cx="312" cy="200" r="7" fill="#fff"/><circle cx="334" cy="200" r="7" fill="#fff"/>' +
      '<g transform="translate(250 252)" fill="#cbd5e1"><rect width="22" height="16" rx="3"/><rect x="26" width="22" height="16" rx="3"/><rect x="52" width="22" height="16" rx="3"/><rect x="78" width="22" height="16" rx="3"/><rect x="104" width="22" height="16" rx="3"/></g>',
    q: [
      { q: 'Prompt là gì?', o: ['Câu lệnh em gửi cho AI', 'Mật khẩu tài khoản', 'Một loại virus'], a: 0, e: 'Prompt rõ vai trò, nhiệm vụ, bối cảnh, định dạng thì kết quả tốt hơn.' },
      { q: 'AI trả lời rất trôi chảy nghĩa là:', o: ['Chắc chắn đúng', 'Vẫn có thể sai', 'Đã được kiểm chứng'], a: 1, e: 'Trôi chảy không có nghĩa là đúng. Luôn kiểm chứng.' },
      { q: 'Thông tin KHÔNG nên nhập vào AI:', o: ['Số căn cước, địa chỉ nhà', 'Câu hỏi lịch sử', 'Đề bài đã bỏ tên lớp'], a: 0, e: 'Dữ liệu cá nhân có thể bị lưu và lộ.' },
      { q: 'Khi AI bịa ra thông tin nghe như thật, ta gọi là:', o: ['Ảo giác AI', 'Tường lửa', 'Sao lưu'], a: 0, e: 'AI có thể bịa tên sách, số liệu, trích dẫn rất tự tin.' },
      { q: 'Mô hình ngôn ngữ lớn tạo câu trả lời bằng cách dự đoán…', o: ['Từ tiếp theo', 'Thời tiết', 'Giá vàng'], a: 0, e: 'Nó chọn từ tiếp theo có xác suất cao, từng từ một.' }
    ] },
  { key: 'MATKHAU', show: 'MẬT KHẨU', note: 'Chuỗi ký tự bí mật bảo vệ tài khoản: dài, khó đoán, không dùng lại.',
    svg: '<rect width="400" height="300" fill="#fff7ed"/><circle cx="70" cy="70" r="60" fill="#ffedd5"/><circle cx="340" cy="250" r="70" fill="#fee2e2"/>' +
      '<path d="M140 120v-30a60 60 0 0 1 120 0v30" stroke="#64748b" stroke-width="18" fill="none"/><rect x="110" y="118" width="180" height="140" rx="22" fill="#f59e0b"/><circle cx="200" cy="176" r="18" fill="#7c2d12"/><rect x="193" y="186" width="14" height="40" rx="5" fill="#7c2d12"/>' +
      '<rect x="24" y="24" width="190" height="44" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><text x="40" y="56" font-family="Arial" font-size="30" fill="#0f172a" letter-spacing="4">••••••••</text>' +
      '<g transform="translate(300 40) rotate(35)"><circle cx="0" cy="0" r="22" fill="none" stroke="#0d9488" stroke-width="10"/><rect x="18" y="-6" width="70" height="12" rx="4" fill="#0d9488"/><rect x="66" y="6" width="10" height="16" fill="#0d9488"/><rect x="80" y="6" width="8" height="12" fill="#0d9488"/></g>' +
      '<g transform="translate(36 190)"><path d="M40 0l40 14v30c0 26-18 44-40 52C18 88 0 70 0 44V14z" fill="#16a34a"/><path d="M22 46l13 13 24-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>' +
      '<g transform="translate(310 150)"><rect width="60" height="96" rx="12" fill="#1e293b"/><rect x="8" y="12" width="44" height="60" rx="4" fill="#38bdf8"/><text x="11" y="50" font-family="Arial" font-weight="700" font-size="15" fill="#0b1736">2FA</text></g>',
    q: [
      { q: 'Một mật khẩu mạnh nên:', o: ['Dài, khó đoán, không dùng lại', 'Là ngày sinh của em', 'Là 123456'], a: 0, e: 'Dùng cụm từ dài, riêng cho từng tài khoản.' },
      { q: 'Mã OTP gửi về điện thoại của em:', o: ['Không đưa cho bất kỳ ai', 'Đọc cho “nhân viên ngân hàng” gọi tới', 'Đăng lên nhóm lớp'], a: 0, e: 'Ai hỏi OTP đều là dấu hiệu lừa đảo.' },
      { q: 'Xác thực 2 lớp giúp em:', o: ['Vẫn an toàn khi lộ một lớp bảo vệ', 'Tăng tốc mạng', 'Tiết kiệm pin'], a: 0, e: 'Kẻ gian cần thêm lớp thứ hai (mã trên điện thoại) mới vào được.' },
      { q: 'Đường link “taikhoan-truong.vn.xacminh.top” thật ra thuộc tên miền:', o: ['xacminh.top', 'taikhoan-truong.vn', 'truong.vn'], a: 0, e: 'Tên miền thật là phần cuối cùng trước đường dẫn.' },
      { q: 'Phần mềm giúp ghi nhớ an toàn nhiều mật khẩu khác nhau gọi là:', o: ['Trình quản lý mật khẩu', 'Trình chơi nhạc', 'Trình sửa ảnh'], a: 0, e: 'Trình quản lý mật khẩu tạo và lưu mật khẩu mạnh cho từng tài khoản.' }
    ] },
  { key: 'DULIEU', show: 'DỮ LIỆU', note: '“Sách giáo khoa” của AI. Dữ liệu lệch thì AI lệch.',
    svg: '<rect width="400" height="300" fill="#f0fdf4"/><g font-family="Courier New" font-size="16" fill="#86efac"><text x="14" y="30">0101 1100 0110</text><text x="250" y="290">1011 0010</text><text x="290" y="40">0110</text></g>' +
      '<g transform="translate(140 60)"><ellipse cx="60" cy="20" rx="60" ry="20" fill="#0d9488"/><path d="M0 20v40c0 11 27 20 60 20s60-9 60-20V20c0 11-27 20-60 20S0 31 0 20z" fill="#14b8a6"/><path d="M0 70v40c0 11 27 20 60 20s60-9 60-20V70c0 11-27 20-60 20S0 81 0 70z" fill="#0d9488"/><path d="M0 120v40c0 11 27 20 60 20s60-9 60-20v-40c0 11-27 20-60 20S0 131 0 120z" fill="#14b8a6"/></g>' +
      '<g transform="translate(24 120)"><rect width="96" height="80" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="14" y="50" width="12" height="20" fill="#f97316"/><rect x="32" y="34" width="12" height="36" fill="#2563eb"/><rect x="50" y="20" width="12" height="50" fill="#16a34a"/><rect x="68" y="40" width="12" height="30" fill="#db2777"/></g>' +
      '<g transform="translate(290 90)"><rect width="88" height="70" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="26" cy="26" r="10" fill="#facc15"/><path d="M8 62l24-24 18 16 14-12 18 20z" fill="#22c55e"/></g>' +
      '<g transform="translate(296 186)"><path d="M10 0h50l16 16v56H10z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M22 28h40M22 42h40M22 56h28" stroke="#94a3b8" stroke-width="4"/></g>' +
      '<g transform="translate(150 250)" fill="#a7f3d0"><rect width="16" height="16" rx="3"/><rect x="24" width="16" height="16" rx="3"/><rect x="48" width="16" height="16" rx="3"/><rect x="72" width="16" height="16" rx="3"/></g>',
    q: [
      { q: 'AI nhận diện giọng nói kém một vùng miền chủ yếu vì:', o: ['Thiếu giọng vùng đó khi huấn luyện', 'Micro bị hỏng', 'AI ghét vùng đó'], a: 0, e: 'Thiếu đa dạng khi huấn luyện dẫn tới sai lệch.' },
      { q: 'Thông tin sức khoẻ của một người thuộc loại:', o: ['Thông tin cá nhân nhạy cảm', 'Thông tin công khai', 'Không quan trọng'], a: 0, e: 'Cần được bảo vệ đặc biệt theo luật.' },
      { q: 'Ứng dụng vẽ ảnh đòi quyền đọc danh bạ, em nên:', o: ['Từ chối quyền không cần thiết', 'Cho phép tất cả', 'Gửi kèm danh bạ của bạn'], a: 0, e: 'Chỉ cấp quyền tối thiểu cần thiết.' },
      { q: '“Rác vào thì rác ra” khi nói về AI nghĩa là:', o: ['Đầu vào kém thì kết quả kém', 'Phải dọn rác máy tính', 'AI thích rác'], a: 0, e: 'Chất lượng kết quả phụ thuộc chất lượng đầu vào.' },
      { q: 'Bảng điểm, ảnh chụp, giọng nói, lượt thích… đều là thứ AI có thể…', o: ['Học từ đó', 'Ăn được', 'Bỏ qua'], a: 0, e: 'Mọi dấu vết số đều có thể trở thành nguồn học của AI.' }
    ] }
],

/* ---------- GIẢI Ô CHỮ ----------
   a: đáp án viết liền, không dấu; p: vị trí (tính từ 0) của chữ thuộc hàng từ khoá */
crossword: [
  { key: 'ANTOAN', show: 'AN TOÀN', clue: 'Điều quan trọng nhất khi dùng AI và mạng xã hội (2 tiếng).',
    rows: [
      { a: 'CHATBOT', show: 'CHATBOT', p: 2, c: 'Chương trình trò chuyện với con người bằng ngôn ngữ tự nhiên (7 chữ cái).' },
      { a: 'THUATTOAN', show: 'THUẬT TOÁN', p: 8, c: 'Dãy bước xử lý mà ứng dụng dùng để chọn video gợi ý cho em (9 chữ cái).' },
      { a: 'TINGIA', show: 'TIN GIẢ', p: 0, c: 'Thông tin sai sự thật lan truyền trên mạng (6 chữ cái).' },
      { a: 'MOHINH', show: 'MÔ HÌNH', p: 1, c: 'Thứ được tạo ra sau khi AI học từ dữ liệu, dùng để dự đoán (6 chữ cái).' },
      { a: 'DEEPFAKE', show: 'DEEPFAKE', p: 5, c: 'Video giả mạo khuôn mặt, giọng nói người thật do AI tạo (8 chữ cái).' },
      { a: 'RIENGTU', show: 'RIÊNG TƯ', p: 3, c: 'Quyền ___: dữ liệu cá nhân không bị thu thập, chia sẻ trái phép (7 chữ cái).' }
    ] },
  { key: 'KIENTAO', show: 'KIẾN TẠO', clue: 'Từ người dùng thụ động, em trở thành nhà ___ số (2 tiếng).',
    rows: [
      { a: 'KIEMCHUNG', show: 'KIỂM CHỨNG', p: 0, c: 'Đối chiếu thông tin AI đưa ra với nguồn gốc đáng tin cậy (9 chữ cái).' },
      { a: 'DULIEU', show: 'DỮ LIỆU', p: 3, c: '“Sách giáo khoa” để AI học (6 chữ cái).' },
      { a: 'THIENKIEN', show: 'THIÊN KIẾN', p: 3, c: 'Sự lệch lạc, thiên vị khiến AI đối xử không công bằng (9 chữ cái).' },
      { a: 'GANNHAN', show: 'GẮN NHÃN', p: 2, c: 'Việc bắt buộc với nội dung AI mô phỏng người thật để người xem nhận biết (7 chữ cái).' },
      { a: 'TRACHNHIEM', show: 'TRÁCH NHIỆM', p: 0, c: 'Con người phải chịu điều này với quyết định của AI, không đổ lỗi “tại máy” (10 chữ cái).' },
      { a: 'MATKHAU', show: 'MẬT KHẨU', p: 1, c: 'Chuỗi ký tự bí mật bảo vệ tài khoản (7 chữ cái).' },
      { a: 'CONGBANG', show: 'CÔNG BẰNG', p: 1, c: 'Nguyên tắc đạo đức: AI không thiên vị, phân biệt đối xử (8 chữ cái).' }
    ] }
],

/* ---------- ĐUỔI HÌNH BẮT CHỮ ---------- */
rebus: [
  { e: ['🤖', '💬'], a: 'CHATBOT', h: 'Robot biết trò chuyện.' },
  { e: ['🎭', '🎥'], a: 'DEEPFAKE', h: 'Mặt nạ số trong video: giả mà như thật.' },
  { e: ['🎣', '📧'], a: 'PHISHING', h: 'Tên tiếng Anh của kiểu lừa đảo “thả câu” qua email, tin nhắn.' },
  { e: ['🔑', '🔑', '📱'], a: 'XÁC THỰC HAI LỚP', h: 'Mật khẩu chưa đủ, cần thêm mã trên điện thoại.' },
  { e: ['🧠', '🕸️'], a: 'MẠNG NƠ-RON', h: 'Cấu trúc mô phỏng bộ não, nền tảng của học sâu.' },
  { e: ['🙂', '📷', '🔍'], a: 'NHẬN DIỆN KHUÔN MẶT', h: 'Camera nhìn mặt em là biết em là ai.' },
  { e: ['🔒', '💰', '🦠'], a: 'MÃ ĐỘC TỐNG TIỀN', h: 'Khoá dữ liệu của em rồi đòi tiền chuộc.' },
  { e: ['🫧', '📱', '🔁'], a: 'BONG BÓNG LỌC', h: 'Thuật toán chỉ cho em xem điều em đã thích, em bị nhốt trong…' },
  { e: ['👻', '🤖', '📚'], a: 'ẢO GIÁC AI', h: 'Khi AI bịa ra thông tin nghe như thật.' },
  { e: ['✍️', '➡️', '🤖'], a: 'PROMPT', h: 'Câu lệnh em viết gửi cho AI.' },
  { e: ['🏷️', '🤖', '🖼️'], a: 'GẮN NHÃN', h: 'Việc cần làm với ảnh, video do AI tạo để người xem nhận biết.' },
  { e: ['🗣️', '📋', '🤖'], a: 'NHÂN BẢN GIỌNG NÓI', h: 'AI bắt chước giọng người thân để gọi điện lừa đảo.' },
  { e: ['📊', '📚', '🤖'], a: 'DỮ LIỆU HUẤN LUYỆN', h: 'Thứ AI “đọc” để học trước khi làm việc.' },
  { e: ['🐴', '💻'], a: 'TROJAN', h: 'Mã độc đội lốt phần mềm hữu ích, mang tên con ngựa gỗ trong truyền thuyết.' }
],

/* ---------- LẬP TRÌNH ROBOT ----------
   S: xuất phát · G: máy chủ (đích) · #: tường · x: virus · *: gói dữ liệu cần thu thập */
robot: [
  { t: 'Đường thẳng đầu tiên', tip: 'Thuật toán là một dãy lệnh chính xác. Máy làm đúng từng lệnh, không tự đoán ý em.', map: ['S..#.', '##.#.', '...*.', '.#x#.', '...#G'] },
  { t: 'Ba gói dữ liệu', tip: 'Chia bài toán lớn thành các bước nhỏ: đi lấy từng gói, rồi mới về đích.', map: ['S.#...', '..#.#*', '.*....', '#.x.#.', '..#.#.', '*...xG'] },
  { t: 'Né virus', tip: 'Kiểm thử chương trình trước khi chạy thật: một bước sai là dính mã độc.', map: ['S...#...', '.##.#.*.', '..*...#.', '#.##.x..', '..x.#.#.', '*.#.....', '.#...x.G'] },
  { t: 'Thử thách cuối', tip: 'Tìm đường ngắn nhất cũng là việc AI dẫn đường làm mỗi ngày, nhưng con người đặt đích đến.', map: ['S.x..*.', '#...#..', '.*#.#x.', '..#....', 'x...#*.', '*.#.x..', '..#...G'] }
]
};
