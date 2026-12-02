// PolskiMon — dữ liệu 3 bài đầu (45 từ/cụm từ) + 16 âm đặc biệt + FAQ.
// Tiếng Ba Lan đã kiểm tra dấu: ą ć ę ł ń ó ś ź ż.
// MVP: nội dung nằm trong file dữ liệu có cấu trúc (bước sau sẽ chuyển sang DB).

export interface Word {
  id: string;
  pl: string;
  vi: string;
  pron: string; // cách đọc gần đúng cho người Việt
  ex: string;
  exVi: string;
}

export interface Lesson {
  id: number;
  title: string;
  subtitlePl: string;
  level: string;
  description: string;
  objective: string;
  grammar: string;
  words: Word[];
}

export interface Sound {
  char: string;
  name: string;
  tip: string;
  example: string;
  exampleVi: string;
}

const w = (
  id: string,
  pl: string,
  vi: string,
  pron: string,
  ex: string,
  exVi: string,
): Word => ({ id, pl, vi, pron, ex, exVi });

export const LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Chào hỏi & giới thiệu",
    subtitlePl: "Powitania i przedstawianie się",
    level: "A0",
    description:
      "Bài đầu tiên: chào hỏi, giới thiệu tên, hỏi thăm sức khỏe và tạm biệt — đủ để bắt chuyện với người Ba Lan ngay từ ngày đầu.",
    objective:
      "Học xong bài này, bạn chào hỏi được, giới thiệu tên mình và hỏi thăm người khác bằng tiếng Ba Lan.",
    grammar:
      "Trong tiếng Ba Lan, động từ phải chia theo ngôi: 'nazywam się' (tôi tên là) — 'się' là đại từ phản thân, luôn đi kèm. 'Dzień dobry' dùng ban ngày, 'Dobry wieczór' dùng buổi tối, còn 'Cześć' thân mật như 'hi' trong tiếng Anh.",
    words: [
      w("l1-1", "Dzień dobry", "Xin chào (ban ngày)", "dzi-en đốp-bri", "Dzień dobry, nazywam się Anna.", "Xin chào, tôi tên là Anna."),
      w("l1-2", "Dobry wieczór", "Chào buổi tối", "đốp-bri vi-ê-chuor", "Dobry wieczór!", "Chào buổi tối!"),
      w("l1-3", "Cześć", "Xin chào (thân mật) / Tạm biệt", "chếch", "Cześć, jak się masz?", "Chào, bạn khỏe không?"),
      w("l1-4", "Do widzenia", "Tạm biệt", "đô vi-đe-nia", "Do widzenia, do jutra!", "Tạm biệt, hẹn ngày mai!"),
      w("l1-5", "Dziękuję", "Cảm ơn", "dzi-en-ku-ye", "Dziękuję bardzo!", "Cảm ơn rất nhiều!"),
      w("l1-6", "Proszę", "Làm ơn / Mời bạn / Không có gì", "pro-she", "Proszę, oto kawa.", "Mời bạn, đây là cà phê."),
      w("l1-7", "Przepraszam", "Xin lỗi", "pshe-pra-sham", "Przepraszam, gdzie jest dworzec?", "Xin lỗi, nhà ga ở đâu?"),
      w("l1-8", "Tak", "Vâng / Có", "tak", "Tak, rozumiem.", "Vâng, tôi hiểu."),
      w("l1-9", "Nie", "Không", "niê", "Nie, dziękuję.", "Không, cảm ơn."),
      w("l1-10", "Nazywam się...", "Tôi tên là...", "na-zi-vam shi-ê", "Nazywam się Khanh.", "Tôi tên là Khanh."),
      w("l1-11", "Jak się masz?", "Bạn khỏe không?", "iak shi-ê mash", "Cześć! Jak się masz?", "Chào! Bạn khỏe không?"),
      w("l1-12", "Dobrze, dziękuję", "Tôi khỏe, cảm ơn", "đốp-bzhe, dzi-en-ku-ye", "Dobrze, dziękuję. A ty?", "Tôi khỏe, cảm ơn. Còn bạn?"),
      w("l1-13", "Miło mi", "Rất vui được gặp bạn", "mi-uô mi", "Miło mi cię poznać.", "Rất vui được gặp bạn."),
      w("l1-14", "Do zobaczenia", "Hẹn gặp lại", "đô zô-ba-che-nia", "Do zobaczenia jutro!", "Hẹn gặp lại ngày mai!"),
      w("l1-15", "Na razie", "Tạm biệt nhé", "na ra-ziê", "Na razie!", "Tạm biệt nhé!"),
    ],
  },
  {
    id: 2,
    title: "Số đếm & hỏi giá, tuổi",
    subtitlePl: "Liczby, ceny i wiek",
    level: "A1",
    description:
      "Đếm từ 1 đến 100, hỏi giá khi mua đồ và hỏi tuổi — những câu dùng hằng ngày ở chợ, quán và siêu thị Ba Lan.",
    objective:
      "Học xong bài này, bạn đếm được, hỏi giá, trả giá và hỏi — trả lời tuổi bằng tiếng Ba Lan.",
    grammar:
      "Số đếm trong tiếng Ba Lan biến đổi theo giống và cách (case) của danh từ đi kèm. Ở trình độ này chỉ cần nhớ dạng gốc: jeden, dwa, trzy... 'Ile to kosztuje?' (cái này giá bao nhiêu?) và 'Ile masz lat?' (bạn bao nhiêu tuổi?) là hai câu hỏi dùng 'ile' (bao nhiêu).",
    words: [
      w("l2-1", "jeden", "một (1)", "iê-đen", "Jeden, dwa, trzy.", "Một, hai, ba."),
      w("l2-2", "dwa", "hai (2)", "đva", "Mam dwa psy.", "Tôi có hai con chó."),
      w("l2-3", "trzy", "ba (3)", "tshy", "Trzy kawy, proszę.", "Cho tôi ba ly cà phê."),
      w("l2-4", "cztery", "bốn (4)", "chte-ri", "Cztery osoby.", "Bốn người."),
      w("l2-5", "pięć", "năm (5)", "pi-ench", "Pięć złotych.", "Năm złoty."),
      w("l2-6", "dziesięć", "mười (10)", "dziê-shench", "Dziesięć jabłek.", "Mười quả táo."),
      w("l2-7", "dwadzieścia", "hai mươi (20)", "đva-dzie-shcha", "Dwadzieścia lat.", "Hai mươi tuổi."),
      w("l2-8", "sto", "một trăm (100)", "xtô", "Sto złotych.", "Một trăm złoty."),
      w("l2-9", "Ile to kosztuje?", "Cái này giá bao nhiêu?", "i-lê tô kosh-tu-ye", "Ile to kosztuje?", "Cái này giá bao nhiêu?"),
      w("l2-10", "Ile masz lat?", "Bạn bao nhiêu tuổi?", "i-lê mash lat", "Ile masz lat?", "Bạn bao nhiêu tuổi?"),
      w("l2-11", "Mam ... lat", "Tôi ... tuổi", "mam ... lat", "Mam dwadzieścia lat.", "Tôi hai mươi tuổi."),
      w("l2-12", "złoty", "đồng złoty (tiền Ba Lan)", "zuô-ti", "To kosztuje dziesięć złotych.", "Cái này giá mười złoty."),
      w("l2-13", "drogo", "đắt", "đrô-gô", "Za drogo!", "Đắt quá!"),
      w("l2-14", "tanio", "rẻ", "ta-niô", "Tanio i dobrze.", "Rẻ mà tốt."),
      w("l2-15", "Poproszę...", "Cho tôi... (khi mua hàng / gọi món)", "pô-pro-she", "Poproszę kawę.", "Cho tôi một ly cà phê."),
    ],
  },
  {
    id: 3,
    title: "Gia đình",
    subtitlePl: "Rodzina",
    level: "A1",
    description:
      "Từ vựng về gia đình: bố mẹ, anh chị em, ông bà, vợ chồng, con cái — và cách giới thiệu gia đình mình với người khác.",
    objective:
      "Học xong bài này, bạn kể được về gia đình mình và giới thiệu từng thành viên bằng tiếng Ba Lan.",
    grammar:
      "Danh từ tiếng Ba Lan có giống: giống đực (mąż, syn, brat), giống cái (żona, córka, mama), giống trung (dziecko). Tính từ sở hữu phải hợp giống: 'mój mąż' (chồng tôi), 'moja żona' (vợ tôi), 'moje dziecko' (con tôi).",
    words: [
      w("l3-1", "rodzina", "gia đình", "rô-dzi-na", "Moja rodzina jest duża.", "Gia đình tôi đông người."),
      w("l3-2", "mama", "mẹ", "ma-ma", "Moja mama gotuje.", "Mẹ tôi nấu ăn."),
      w("l3-3", "tata", "bố", "ta-ta", "Tata pracuje w Warszawie.", "Bố tôi làm việc ở Warsaw."),
      w("l3-4", "siostra", "chị / em gái", "shi-ô-xtra", "Moja siostra ma dziesięć lat.", "Em gái tôi mười tuổi."),
      w("l3-5", "brat", "anh / em trai", "brat", "Mam brata.", "Tôi có một anh/em trai."),
      w("l3-6", "babcia", "bà", "bap-cha", "Babcia mieszka w Krakowie.", "Bà tôi sống ở Kraków."),
      w("l3-7", "dziadek", "ông", "dzia-đek", "Dziadek lubi czytać.", "Ông tôi thích đọc sách."),
      w("l3-8", "mąż", "chồng", "mounsh", "Mój mąż jest nauczycielem.", "Chồng tôi là giáo viên."),
      w("l3-9", "żona", "vợ", "zhô-na", "Moja żona mówi po polsku.", "Vợ tôi nói tiếng Ba Lan."),
      w("l3-10", "syn", "con trai", "sin", "Mój syn ma pięć lat.", "Con trai tôi năm tuổi."),
      w("l3-11", "córka", "con gái", "tsur-ka", "Moja córka chodzi do szkoły.", "Con gái tôi đi học."),
      w("l3-12", "dziecko", "đứa trẻ / con", "dziet-skô", "Dziecko śpi.", "Đứa trẻ đang ngủ."),
      w("l3-13", "To jest moja mama.", "Đây là mẹ tôi.", "tô iêxt mô-ia ma-ma", "To jest moja mama.", "Đây là mẹ tôi."),
      w("l3-14", "Mam brata.", "Tôi có một anh/em trai.", "mam bra-ta", "Mam brata i siostrę.", "Tôi có một anh trai và một em gái."),
      w("l3-15", "Kocham moją rodzinę.", "Tôi yêu gia đình tôi.", "kô-kham mô-iong rô-dzi-nê", "Kocham moją rodzinę.", "Tôi yêu gia đình tôi."),
    ],
  },
];

export const TOTAL_WORDS = LESSONS.reduce((n, l) => n + l.words.length, 0); // 45

export const SOUNDS: Sound[] = [
  { char: "ą", name: "a mũi", tip: "Đọc như “om” nhưng hơi thở đi qua mũi. Người Việt hay đọc thành “o” — nhớ để hơi thoát qua mũi.", example: "mąż", exampleVi: "chồng" },
  { char: "ę", name: "e mũi", tip: "Đọc như “en” nhưng qua mũi, nhẹ hơn ą. Cuối từ thường đọc gần như “e”.", example: "będę", exampleVi: "tôi sẽ" },
  { char: "ó", name: "o có dấu", tip: "Đọc như “u” trong tiếng Việt. Chữ ó và u phát âm giống nhau hoàn toàn.", example: "mój", exampleVi: "của tôi" },
  { char: "ł", name: "l gạch", tip: "Đọc như “u” hoặc “w” tiếng Anh, không phải “l”. Đây là âm người Việt hay đọc sai nhất.", example: "mały", exampleVi: "nhỏ" },
  { char: "ś", name: "s mềm", tip: "Nhẹ và cao hơn “sz”. Đầu lưỡi chạm gần răng, hơi thoát mảnh — gần như “si” nhẹ.", example: "środa", exampleVi: "thứ Tư" },
  { char: "ć", name: "c mềm", tip: "Nhẹ hơn “cz”, gần như “ci” nhẹ. Phân biệt: ć mềm, cz cứng.", example: "być", exampleVi: "là / thì" },
  { char: "ń", name: "n mềm", tip: "Như “ni” trong tiếng Việt, lưỡi chạm vòm miệng. “koń” nghe gần như “cô-nh” nhẹ.", example: "koń", exampleVi: "con ngựa" },
  { char: "ź", name: "z mềm", tip: "Mềm và rung nhẹ, đối tác mềm của “ż”. Nghe gần như “gi” nhẹ.", example: "źle", exampleVi: "tệ / xấu" },
  { char: "ż", name: "z chấm", tip: "Cứng, rung mạnh, gần như “gi” miền Bắc nhưng nặng hơn. Đối tác cứng của “ź”.", example: "żona", exampleVi: "vợ" },
  { char: "sz", name: "s-h cứng", tip: "Như “s” nặng, lưỡi cong lên. Phân biệt với ś mềm: sz — ś.", example: "szkoła", exampleVi: "trường học" },
  { char: "cz", name: "c-z cứng", tip: "Như “ch” nặng, lưỡi cong. Phân biệt với ć mềm: cz — ć.", example: "cześć", exampleVi: "xin chào" },
  { char: "rz", name: "r-z", tip: "Đọc y hệt “ż”. Hai cách viết, một cách đọc — chỉ cần nhớ chính tả.", example: "rzeka", exampleVi: "dòng sông" },
  { char: "dż", name: "d-z", tip: "Như “j” trong từ “juice” tiếng Anh, rung nhẹ.", example: "dżem", exampleVi: "mứt" },
  { char: "ch", name: "c-h", tip: "Đọc như “h” tiếng Việt. “ch” và “h” trong tiếng Ba Lan phát âm giống nhau.", example: "chleb", exampleVi: "bánh mì" },
  { char: "si", name: "s-i", tip: "“si” đứng trước nguyên âm thì đọc thành âm ś mềm. Ví dụ: siostra đọc là “śô-xtra”.", example: "siostra", exampleVi: "chị / em gái" },
  { char: "ci", name: "c-i", tip: "“ci” đứng trước nguyên âm thì đọc thành âm ć mềm. Ví dụ: cicho đọc là “ći-khô”.", example: "cicho", exampleVi: "yên lặng" },
];

export const FAQS = [
  {
    q: "Mình chưa biết chữ Ba Lan nào, học được không?",
    a: "Được. PolskiMon làm cho người bắt đầu từ con số 0: Bài 1 dạy chào hỏi và giới thiệu, mỗi từ đều có cách đọc gần đúng cho người Việt và nút nghe phát âm. Bạn không cần biết gì trước.",
  },
  {
    q: "Học mỗi ngày bao lâu thì đủ?",
    a: "Chỉ cần 10 phút mỗi ngày: ôn 1 lượt thẻ ghi nhớ rồi làm 1 bài kiểm tra ngắn. App tự nhắc bạn ôn lại những từ chưa thuộc.",
  },
  {
    q: "Phát âm trong app là giọng người thật à?",
    a: "Chưa. Hiện app dùng giọng đọc máy (Web Speech API, giọng pl-PL) trên trình duyệt/máy của bạn để nghe thử. Đây không phải bản thu của người bản xứ — bản sau sẽ bổ sung audio người thật.",
  },
  {
    q: "Tiến độ học của mình lưu ở đâu?",
    a: "Lưu ngay trên trình duyệt của bạn (localStorage): XP, chuỗi ngày học, từ đã thuộc, điểm kiểm tra. Đổi máy hoặc xóa dữ liệu trình duyệt thì tiến độ sẽ mất — tài khoản và đồng bộ đám mây sẽ có ở bản sau.",
  },
];
