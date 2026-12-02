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
  gender?: "m" | "f" | "n"; // giống danh từ: m = đực, f = cái, n = trung
}

export interface DialogueLine {
  speaker: string;
  pl: string;
  vi: string;
}

export type VisualKind = "clock" | "menu" | "directions" | "floorplan" | "body";

export interface Lesson {
  id: number;
  title: string;
  subtitlePl: string;
  level: string;
  description: string;
  objective: string;
  grammar: string;
  words: Word[];
  objectives?: string[];
  grammarTitle?: string;
  grammarPoints?: string[];
  dialogue?: DialogueLine[];
  visual?: VisualKind;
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
  gender?: "m" | "f" | "n",
): Word => ({ id, pl, vi, pron, ex, exVi, gender });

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
  {
    id: 4,
    title: "Thời gian & một ngày của bạn",
    subtitlePl: "Godziny i plan dnia",
    level: "A1",
    description:
      "Hỏi giờ, nói giờ, các buổi trong ngày, thứ trong tuần — và kể được một ngày của bạn bằng ba động từ quen thuộc: wstaję (dậy), pracuję (làm việc), śpię (ngủ).",
    objective: "Hỏi giờ: Która jest godzina?",
    objectives: [
      "Hỏi giờ: Która jest godzina?",
      "Nói giờ: Jest siódma, Jest dwunasta",
      "Các buổi: rano, popołudnie, wieczór, noc",
      "Thứ trong tuần với w: w poniedziałek, w piątek…",
      "Kể ngày của mình: Wstaję o siódmej",
    ],
    grammar: "Nói giờ & “w + thứ trong tuần”",
    grammarTitle: "Nói giờ & “w + thứ trong tuần”",
    grammarPoints: [
      "Hỏi giờ: Która jest godzina? Trả lời bằng số thứ tự giống cái: Jest pierwsza (1 giờ), Jest siódma (7 giờ), Jest dwunasta (12 giờ).",
      "“Vào lúc mấy giờ” dùng o + miejscownik: Wstaję o siódmej — Tôi dậy lúc 7 giờ. Pracuję od dziewiątej do piątej — Tôi làm việc từ 9 giờ đến 5 giờ.",
      "Thứ trong tuần đi với w: w poniedziałek (thứ Hai), we wtorek (thứ Ba — dùng “we” cho dễ đọc), w środę, w czwartek, w piątek, w sobotę, w niedzielę.",
    ],
    visual: "clock",
    dialogue: [
      { speaker: "Lan", pl: "Przepraszam, która jest godzina?", vi: "Xin lỗi, mấy giờ rồi ạ?" },
      { speaker: "Marek", pl: "Jest siódma rano.", vi: "Bảy giờ sáng rồi." },
      { speaker: "Lan", pl: "Dziękuję! O dziewiątej pracuję.", vi: "Cảm ơn! Chín giờ tôi phải làm việc." },
    ],
    words: [
      w("b4-1", "godzina", "giờ (giờ giấc)", "gô-đi-na — “dz” đọc gần “đ-gi”", "Która jest godzina?", "Mấy giờ rồi?", "f"),
      w("b4-2", "Która jest godzina?", "Mấy giờ rồi?", "k-tu-ra dế-st gô-đi-na", "— Która jest godzina? — Jest siódma.", "— Mấy giờ rồi? — Bảy giờ."),
      w("b4-3", "Jest siódma", "Bây giờ là 7 giờ", "dế-st siu-đờ-ma — “ó” đọc là “u”", "Jest siódma rano.", "Bây giờ là 7 giờ sáng."),
      w("b4-4", "rano", "buổi sáng", "ra-nô", "Rano piję kawę.", "Buổi sáng tôi uống cà phê.", "n"),
      w("b4-5", "wieczór", "buổi tối", "vi-ê-trur — “ó” đọc là “u”", "Wieczorem oglądam film.", "Buổi tối tôi xem phim.", "m"),
      w("b4-6", "noc", "ban đêm", "nôts — “c” đọc “ts”", "W nocy śpię.", "Ban đêm tôi ngủ.", "f"),
      w("b4-7", "dzisiaj", "hôm nay", "đi-siai — “dzi” là âm mềm", "Dzisiaj jest poniedziałek.", "Hôm nay là thứ Hai."),
      w("b4-8", "jutro", "ngày mai", "du-trô", "Jutro pracuję.", "Ngày mai tôi làm việc."),
      w("b4-9", "wczoraj", "hôm qua", "vờ-tso-rai — “cz” là âm nặng", "Wczoraj był piątek.", "Hôm qua là thứ Sáu."),
      w("b4-10", "poniedziałek", "thứ Hai", "pô-nhiê-đia-uếch — “ł” đọc như “u” lướt", "W poniedziałek pracuję.", "Thứ Hai tôi làm việc.", "m"),
      w("b4-11", "piątek", "thứ Sáu", "pi-ôn-tếch — “ą” là âm mũi", "W piątek kończę pracę o piątej.", "Thứ Sáu tôi tan làm lúc 5 giờ.", "m"),
      w("b4-12", "sobota", "thứ Bảy", "sô-bô-ta", "W sobotę nie pracuję.", "Thứ Bảy tôi không làm việc.", "f"),
      w("b4-13", "niedziela", "Chủ nhật", "nhiê-điê-la", "W niedzielę odpoczywam.", "Chủ nhật tôi nghỉ ngơi.", "f"),
      w("b4-14", "tydzień", "tuần", "tư-điên — “ń” đọc như “nh”", "Tydzień ma siedem dni.", "Một tuần có bảy ngày.", "m"),
      w("b4-15", "wstaję", "tôi thức dậy (wstawać)", "vờ-sta-dê — “ę” là âm mũi nhẹ", "Wstaję o siódmej.", "Tôi thức dậy lúc 7 giờ."),
      w("b4-16", "pracuję", "tôi làm việc (pracować)", "pra-tsu-dê", "Pracuję od dziewiątej do piątej.", "Tôi làm việc từ 9 giờ đến 5 giờ."),
      w("b4-17", "śpię", "tôi ngủ (spać)", "spi-ê — “ś” là “si” mềm", "Śpię osiem godzin.", "Tôi ngủ tám tiếng."),
    ],
  },
  {
    id: 5,
    title: "Ăn uống & đi chợ",
    subtitlePl: "Jedzenie i zakupy",
    level: "A1",
    description:
      "Đi chợ và gọi món ở Ba Lan: tên đồ ăn quen thuộc, cách gọi lịch sự bằng Poproszę…, nói số lượng theo kilôgam và phân biệt đắt — rẻ.",
    objective: "Gọi món / mua đồ lịch sự: Poproszę…",
    objectives: [
      "Gọi món / mua đồ lịch sự: Poproszę…",
      "Tên đồ ăn, đồ uống hằng ngày",
      "Nói số lượng: kilo jabłek, dziesięć jajek",
      "Hỏi đắt hay rẻ: drogi / tani",
    ],
    grammar: "Poproszę + biernik & số lượng với dopełniacz",
    grammarTitle: "Poproszę + biernik & số lượng với dopełniacz",
    grammarPoints: [
      "Khi gọi món hay mua đồ, dùng Poproszę + biernik (cách 4): Poproszę kawę (cho tôi cà phê), Poproszę chleb (cho tôi bánh mì). Kawa → kawę, herbata → herbatę.",
      "Sau số từ 5 trở lên và sau kilo, danh từ chuyển sang dopełniacz số nhiều: pięć jabłek (5 quả táo), kilo ziemniaków (1 ký khoai tây), dziesięć jajek (10 quả trứng).",
      "Tính từ phải hợp giống với danh từ: drogi chleb (bánh mì đắt — giống đực), droga kawa (cà phê đắt — giống cái), drogie mleko (sữa đắt — giống trung).",
    ],
    visual: "menu",
    dialogue: [
      { speaker: "Lan", pl: "Dzień dobry! Poproszę chleb i mleko.", vi: "Chào chị! Cho tôi bánh mì và sữa." },
      { speaker: "Người bán", pl: "Proszę bardzo. Coś jeszcze?", vi: "Đây ạ. Còn gì nữa không ạ?" },
      { speaker: "Lan", pl: "Poproszę kilo jabłek. Ile to kosztuje?", vi: "Cho tôi một ký táo. Tất cả bao nhiêu ạ?" },
      { speaker: "Người bán", pl: "Dwadzieścia złotych.", vi: "Hai mươi złoty." },
    ],
    words: [
      w("b5-1", "chleb", "bánh mì", "kh-lép — “ch” khò khè nhẹ trong họng", "Poproszę chleb.", "Cho tôi bánh mì.", "m"),
      w("b5-2", "mleko", "sữa", "m-lê-kô", "Dziecko pije mleko.", "Em bé uống sữa.", "n"),
      w("b5-3", "ser", "phô mai", "sêr", "Lubię ser.", "Tôi thích phô mai.", "m"),
      w("b5-4", "jajko", "trứng", "dai-kô — “j” đọc như “i” kéo dài", "Poproszę dziesięć jajek.", "Cho tôi mười quả trứng.", "n"),
      w("b5-5", "jabłko", "quả táo", "dáp-kô — “ł” đọc như “u” lướt", "Poproszę kilo jabłek.", "Cho tôi một ký táo.", "n"),
      w("b5-6", "kurczak", "thịt gà / con gà", "kur-trak", "Lubię kurczaka.", "Tôi thích thịt gà.", "m"),
      w("b5-7", "ryż", "gạo / cơm", "rư-gi — “ż” rung đầu lưỡi", "Ryż jest tani.", "Gạo rẻ.", "m"),
      w("b5-8", "zupa", "súp, canh", "du-pa", "Zupa jest bardzo dobra.", "Món súp rất ngon.", "f"),
      w("b5-9", "kawa", "cà phê", "ka-va — “w” đọc là “v”", "Poproszę kawę.", "Cho tôi cà phê.", "f"),
      w("b5-10", "herbata", "trà", "hêr-ba-ta", "Poproszę herbatę.", "Cho tôi trà.", "f"),
      w("b5-11", "woda", "nước", "vô-đa", "Poproszę wodę.", "Cho tôi nước.", "f"),
      w("b5-12", "sklep", "cửa hàng", "s-klép", "Sklep jest blisko.", "Cửa hàng ở gần đây.", "m"),
      w("b5-13", "Poproszę…", "Cho tôi… (lịch sự khi mua đồ, gọi món)", "pô-prô-sê", "Poproszę kawę i chleb.", "Cho tôi cà phê và bánh mì."),
      w("b5-14", "kilogram", "kilôgam, ký", "ki-lô-gram", "Poproszę kilogram jabłek.", "Cho tôi một ký táo.", "m"),
      w("b5-15", "drogi", "đắt", "đrô-gi", "Ten ser jest drogi.", "Phô mai này đắt."),
      w("b5-16", "tani", "rẻ", "ta-nhi", "Chleb jest tani.", "Bánh mì rẻ."),
      w("b5-17", "ziemniaki", "khoai tây (số nhiều)", "diêm-nha-ki", "Poproszę kilo ziemniaków.", "Cho tôi một ký khoai tây."),
    ],
  },
  {
    id: 6,
    title: "Đi lại & hỏi đường",
    subtitlePl: "Podróżowanie i pytania o drogę",
    level: "A1",
    description:
      "Đi xe buýt, tàu điện, tàu hoả quanh thành phố Ba Lan: mua vé, nói mình đi bằng gì và đi đâu, hỏi đường và nghe chỉ hướng trái — phải — thẳng.",
    objective: "Phương tiện: autobus, tramwaj, pociąg",
    objectives: [
      "Phương tiện: autobus, tramwaj, pociąg",
      "Nói cách di chuyển: Jadę autobusem",
      "Hỏi đường: Gdzie jest…? Jak dojść do…?",
      "Chỉ hướng: prosto, w lewo, w prawo, daleko, blisko",
    ],
    grammar: "Jadę + narzędnik & do + dopełniacz",
    grammarTitle: "Jadę + narzędnik & do + dopełniacz",
    grammarPoints: [
      "Nói “đi bằng phương tiện gì” dùng jadę + narzędnik (cách 5): Jadę autobusem (tôi đi xe buýt), Jadę tramwajem, Jadę pociągiem. Đi bộ thì nói idę pieszo.",
      "“Đi đến đâu” dùng do + dopełniacz (cách 2): Jadę do centrum (đi vào trung tâm), Jadę do pracy (đi làm), Jadę do Warszawy (đi đến Warsaw).",
      "Hỏi vị trí: Gdzie jest dworzec? — Nhà ga ở đâu? Hỏi cách đi: Jak dojść do dworca? — Đi đến nhà ga như thế nào?",
    ],
    visual: "directions",
    dialogue: [
      { speaker: "Lan", pl: "Przepraszam, jak dojść do dworca?", vi: "Xin lỗi, đi đến nhà ga như thế nào ạ?" },
      { speaker: "Marek", pl: "Proszę iść prosto, potem w lewo.", vi: "Chị đi thẳng, sau đó rẽ trái." },
      { speaker: "Lan", pl: "Czy to daleko?", vi: "Chỗ đó có xa không ạ?" },
      { speaker: "Marek", pl: "Nie, bardzo blisko. Pięć minut pieszo.", vi: "Không, rất gần. Đi bộ năm phút thôi." },
    ],
    words: [
      w("b6-1", "autobus", "xe buýt", "au-tô-bus", "Jadę autobusem.", "Tôi đi xe buýt.", "m"),
      w("b6-2", "tramwaj", "tàu điện", "tram-vai", "Jadę tramwajem do centrum.", "Tôi đi tàu điện vào trung tâm.", "m"),
      w("b6-3", "pociąg", "tàu hoả", "pô-chi-ông — “ą” là âm mũi", "Jadę pociągiem do Warszawy.", "Tôi đi tàu hoả đến Warsaw.", "m"),
      w("b6-4", "bilet", "vé", "bi-lết", "Poproszę bilet do Warszawy.", "Cho tôi một vé đi Warsaw.", "m"),
      w("b6-5", "dworzec", "nhà ga", "đờ-vô-giêts — “rz” đọc như “ż”", "Gdzie jest dworzec?", "Nhà ga ở đâu?", "m"),
      w("b6-6", "przystanek", "trạm xe buýt / tàu điện", "psi-sta-nếch", "Przystanek jest blisko.", "Trạm xe ở gần đây.", "m"),
      w("b6-7", "ulica", "đường phố", "u-li-tsa — “c” đọc “ts”", "Ulica jest blisko dworca.", "Con đường ở gần nhà ga.", "f"),
      w("b6-8", "prosto", "đi thẳng", "prô-s-tô", "Proszę iść prosto.", "Xin cứ đi thẳng."),
      w("b6-9", "w lewo", "sang trái", "vờ lê-vô", "Potem w lewo.", "Sau đó rẽ trái."),
      w("b6-10", "w prawo", "sang phải", "vờ pra-vô", "A potem w prawo.", "Rồi rẽ phải."),
      w("b6-11", "daleko", "xa", "đa-lê-kô", "Czy to daleko?", "Chỗ đó có xa không?"),
      w("b6-12", "blisko", "gần", "bli-s-kô", "Nie, to bardzo blisko.", "Không, rất gần."),
      w("b6-13", "Gdzie jest…?", "… ở đâu?", "gờ-điê dế-st", "Przepraszam, gdzie jest przystanek?", "Xin lỗi, trạm xe ở đâu ạ?"),
      w("b6-14", "Jak dojść do…?", "Đi đến … như thế nào?", "dắc đoi-s-chi đô", "Jak dojść do dworca?", "Đi đến nhà ga như thế nào?"),
      w("b6-15", "jadę", "tôi đi (bằng xe) — jechać", "da-đê", "Jadę do pracy.", "Tôi đi làm (bằng xe)."),
      w("b6-16", "idę", "tôi đi bộ — iść", "i-đê", "Idę pieszo do sklepu.", "Tôi đi bộ đến cửa hàng."),
      w("b6-17", "centrum", "trung tâm", "tsen-trum", "Jadę do centrum.", "Tôi đi vào trung tâm.", "n"),
    ],
  },
  {
    id: 7,
    title: "Nhà cửa & nơi ở",
    subtitlePl: "Dom i mieszkanie",
    level: "A1",
    description:
      "Nói về nơi ở: các phòng trong nhà, đồ đạc cơ bản, nhà to hay nhỏ — và câu quen thuộc Mieszkam w… để nói bạn đang sống ở đâu.",
    objective: "Các phòng: pokój, kuchnia, łazienka, sypialnia",
    objectives: [
      "Các phòng: pokój, kuchnia, łazienka, sypialnia",
      "Đồ đạc: łóżko, stół, krzesło, okno, drzwi",
      "Nói nơi ở: Mieszkam w Warszawie / w domu",
      "Mô tả nhà: duży / mały hợp giống danh từ",
    ],
    grammar: "Mieszkać w + miejscownik & tính từ hợp giống",
    grammarTitle: "Mieszkać w + miejscownik & tính từ hợp giống",
    grammarPoints: [
      "“Sống ở…” dùng mieszkam w + miejscownik (cách 7): Mieszkam w Warszawie (tôi sống ở Warsaw), Mieszkam w domu (tôi sống trong nhà), Mieszkam w mieszkaniu (tôi sống trong căn hộ).",
      "Tính từ đứng trước danh từ và phải hợp giống: duży dom (nhà to — đực), duża kuchnia (bếp to — cái), duże mieszkanie (căn hộ to — trung); tương tự mały / mała / małe.",
      "Nói “trong phòng có…” dùng W + miejscownik + jest: W kuchni jest stół — Trong bếp có một cái bàn.",
    ],
    visual: "floorplan",
    dialogue: [
      { speaker: "Marek", pl: "Gdzie mieszkasz?", vi: "Bạn sống ở đâu?" },
      { speaker: "Lan", pl: "Mieszkam w Warszawie. Moje mieszkanie jest małe, ale ładne.", vi: "Tôi sống ở Warsaw. Căn hộ của tôi nhỏ nhưng đẹp." },
      { speaker: "Marek", pl: "Ile pokoi ma twoje mieszkanie?", vi: "Căn hộ của bạn có mấy phòng?" },
      { speaker: "Lan", pl: "Dwa pokoje, kuchnię i łazienkę.", vi: "Hai phòng, một bếp và một phòng tắm." },
    ],
    words: [
      w("b7-1", "dom", "nhà", "đôm", "Mój dom jest duży.", "Nhà tôi to.", "m"),
      w("b7-2", "mieszkanie", "căn hộ", "miê-s-ka-nhiê", "Moje mieszkanie jest małe.", "Căn hộ của tôi nhỏ.", "n"),
      w("b7-3", "pokój", "phòng", "pô-kui — “ó” đọc là “u”", "Pokój jest duży.", "Căn phòng to.", "m"),
      w("b7-4", "kuchnia", "phòng bếp", "ku-kh-nha", "W kuchni jest stół.", "Trong bếp có một cái bàn.", "f"),
      w("b7-5", "łazienka", "phòng tắm", "ua-điên-ka — “ł” đọc như “u” lướt", "Łazienka jest mała.", "Phòng tắm nhỏ.", "f"),
      w("b7-6", "sypialnia", "phòng ngủ", "sư-pial-nha — “y” là âm sâu trong họng", "W sypialni jest łóżko.", "Trong phòng ngủ có giường.", "f"),
      w("b7-7", "łóżko", "giường", "u-gi-kô — “ł” đọc như “u” lướt", "Łóżko jest duże.", "Giường to.", "n"),
      w("b7-8", "stół", "cái bàn", "s-túu — “ó” đọc là “u”", "Stół jest w kuchni.", "Bàn ở trong bếp.", "m"),
      w("b7-9", "krzesło", "cái ghế", "kr-dê-s-uô", "To jest moje krzesło.", "Đây là ghế của tôi.", "n"),
      w("b7-10", "okno", "cửa sổ", "ôk-nô", "Okno jest duże.", "Cửa sổ to.", "n"),
      w("b7-11", "drzwi", "cửa ra vào (luôn dùng số nhiều)", "đờ-gi-vi — “rz” đọc như “ż”", "Drzwi są otwarte.", "Cửa đang mở."),
      w("b7-12", "mieszkam", "tôi sống / ở — mieszkać", "miê-s-kam", "Mieszkam w Warszawie.", "Tôi sống ở Warsaw."),
      w("b7-13", "duży", "to, lớn", "đu-gi", "To jest duży dom.", "Đây là ngôi nhà to."),
      w("b7-14", "mały", "nhỏ", "ma-uư — “ł” đọc như “u” lướt", "To jest mały pokój.", "Đây là căn phòng nhỏ."),
      w("b7-15", "klucz", "chìa khoá", "k-lu-trờ", "Gdzie jest mój klucz?", "Chìa khoá của tôi ở đâu?", "m"),
      w("b7-16", "ogród", "vườn", "ô-grút — “ó” đọc là “u”", "Dom ma ogród.", "Ngôi nhà có vườn.", "m"),
    ],
  },
  {
    id: 8,
    title: "Sức khoẻ & đi khám",
    subtitlePl: "Zdrowie i u lekarza",
    level: "A1",
    description:
      "Khi người không khoẻ: nói mình đau ở đâu bằng mẫu Boli mnie…, các triệu chứng quen thuộc, đi hiệu thuốc và gặp bác sĩ.",
    objective: "Các bộ phận cơ thể: głowa, ręka, noga, brzuch, ząb",
    objectives: [
      "Các bộ phận cơ thể: głowa, ręka, noga, brzuch, ząb",
      "Nói đau: Boli mnie głowa / Bolą mnie zęby",
      "Triệu chứng: gorączka, kaszel, Jestem chory / chora",
      "Ở hiệu thuốc & phòng khám: lekarz, apteka, lek",
    ],
    grammar: "Boli mnie… & muszę + động từ nguyên thể",
    grammarTitle: "Boli mnie… & muszę + động từ nguyên thể",
    grammarPoints: [
      "Nói đau dùng mẫu Boli mnie + bộ phận ở dạng gốc (số ít): Boli mnie głowa (tôi đau đầu), Boli mnie brzuch, Boli mnie ząb. Bộ phận số nhiều thì dùng Bolą: Bolą mnie zęby (tôi đau răng), Bolą mnie nogi.",
      "“Tôi bị ốm”: nam nói Jestem chory, nữ nói Jestem chora — tính từ đổi theo giới của người nói.",
      "“Phải làm gì” dùng muszę + động từ nguyên thể: Muszę odpocząć (tôi phải nghỉ ngơi), Muszę iść do lekarza (tôi phải đi khám bác sĩ — do + dopełniacz: do lekarza).",
    ],
    visual: "body",
    dialogue: [
      { speaker: "Bác sĩ", pl: "Dzień dobry. Co panią boli?", vi: "Chào chị. Chị đau ở đâu?" },
      { speaker: "Lan", pl: "Boli mnie głowa i mam gorączkę.", vi: "Tôi đau đầu và bị sốt." },
      { speaker: "Bác sĩ", pl: "Proszę odpocząć i pić dużo wody.", vi: "Chị hãy nghỉ ngơi và uống nhiều nước." },
      { speaker: "Lan", pl: "Dziękuję, panie doktorze.", vi: "Cảm ơn bác sĩ." },
    ],
    words: [
      w("b8-1", "głowa", "đầu", "guô-va — “ł” đọc như “u” lướt", "Boli mnie głowa.", "Tôi đau đầu.", "f"),
      w("b8-2", "ręka", "tay", "rên-ka — “ę” là âm mũi nhẹ", "Boli mnie ręka.", "Tôi đau tay.", "f"),
      w("b8-3", "noga", "chân", "nô-ga", "Boli mnie noga.", "Tôi đau chân.", "f"),
      w("b8-4", "brzuch", "bụng", "bờ-giukh — “rz” đọc như “ż”", "Boli mnie brzuch.", "Tôi đau bụng.", "m"),
      w("b8-5", "ząb", "răng", "dôm-p — “ą” là âm mũi như “ôm”", "Boli mnie ząb.", "Tôi đau răng.", "m"),
      w("b8-6", "Boli mnie…", "Tôi đau… (một bộ phận cơ thể)", "bô-li m-nhiê", "Boli mnie głowa i brzuch.", "Tôi đau đầu và đau bụng."),
      w("b8-7", "Jestem chory / chora", "Tôi bị ốm (nam: chory, nữ: chora)", "dế-stem khô-rư / khô-ra", "Jestem chora, mam gorączkę.", "Tôi (nữ) bị ốm, tôi bị sốt."),
      w("b8-8", "gorączka", "sốt", "gô-rôn-tr-ka — “ą” là âm mũi", "Mam gorączkę.", "Tôi bị sốt.", "f"),
      w("b8-9", "kaszel", "ho (cơn ho)", "ka-sêl", "Mam kaszel.", "Tôi bị ho.", "m"),
      w("b8-10", "lekarz", "bác sĩ", "lê-ka-gi — “rz” đọc như “ż”", "Muszę iść do lekarza.", "Tôi phải đi khám bác sĩ.", "m"),
      w("b8-11", "apteka", "hiệu thuốc", "áp-tê-ka", "Apteka jest blisko.", "Hiệu thuốc ở gần đây.", "f"),
      w("b8-12", "lek", "thuốc", "lếch", "Poproszę lek na kaszel.", "Cho tôi thuốc ho.", "m"),
      w("b8-13", "muszę", "tôi phải — musieć", "mu-sê", "Muszę odpocząć.", "Tôi phải nghỉ ngơi."),
      w("b8-14", "odpocząć", "nghỉ ngơi", "ôt-pô-trô-chi — “ć” là âm mềm", "Dzisiaj muszę odpocząć.", "Hôm nay tôi phải nghỉ ngơi."),
      w("b8-15", "zdrowie", "sức khoẻ", "zd-rô-viê", "Zdrowie jest ważne.", "Sức khoẻ rất quan trọng.", "n"),
      w("b8-16", "Pomocy!", "Cứu với! / Giúp với!", "pô-mô-tsư", "Pomocy! Boli mnie noga!", "Giúp với! Tôi đau chân!"),
    ],
  },
];

// --- Bài tổng kết (checkpoint): 10 bài tập mỗi bài — 4 đặt câu (ghép từ),
// 3 điền dạng đúng của từ, 3 chọn câu đúng ngữ pháp kèm giải thích.
// Ngân hàng từ của bài đặt câu = đúng các token của đáp án, không có từ gây nhiễu.
// Bài điền: thiếu dấu vẫn tính đúng nhưng hiện đáp án chuẩn có dấu.
export type CheckpointExercise =
  | { id: string; kind: "build"; vi: string; answer: string[]; note: string }
  | {
      id: string;
      kind: "fill";
      before: string;
      after: string;
      answer: string;
      hintVi: string;
      note: string;
    }
  | {
      id: string;
      kind: "choice";
      question: string;
      options: string[];
      answer: string;
      explainVi: string;
    };

export interface Checkpoint {
  id: string;
  title: string;
  titlePl: string;
  intro: string;
  afterLesson: number;
  exercises: CheckpointExercise[];
}

export const CHECKPOINTS: Checkpoint[] = [
  {
    id: "tong-ket-1",
    title: "Tổng kết 1: Đặt câu & thử thách",
    titlePl: "Podsumowanie 1",
    intro:
      "Chốt lại Bài 1–3 (chào hỏi, số đếm, gia đình) bằng phần khó hơn quiz thường: tự ghép từ thành câu, tự điền dạng đúng và chọn câu đúng ngữ pháp. Đạt 60% để mở Bài 4.",
    afterLesson: 3,
    exercises: [
      { id: "tk1-b1", kind: "build", vi: "Tôi tên là Lan.", answer: ["Mam", "na", "imię", "Lan."], note: "Mẫu giới thiệu tên cố định: Mam na imię + tên." },
      { id: "tk1-b2", kind: "build", vi: "Tôi đến từ Việt Nam.", answer: ["Jestem", "z", "Wietnamu."], note: "Sau \"z\" (từ), tên nước ở dạng Wietnamu." },
      { id: "tk1-b3", kind: "build", vi: "Đây là mẹ tôi.", answer: ["To", "jest", "moja", "mama."], note: "mama là giống cái nên dùng moja." },
      { id: "tk1-b4", kind: "build", vi: "Tôi hai mươi tuổi.", answer: ["Mam", "dwadzieścia", "lat."], note: "Nói tuổi dùng mieć: Mam … lat." },
      { id: "tk1-f1", kind: "fill", before: "Dzień dobry, ", after: " Anno!", answer: "pani", hintVi: "Điền từ xưng hô lịch sự với phụ nữ (cô/bà …).", note: "Với người lạ và người lớn tuổi, dùng Dzień dobry + Pan/Pani." },
      { id: "tk1-f2", kind: "fill", before: "Mam ", after: " imię Khanh.", answer: "na", hintVi: "Cụm cố định “Mam … imię…” còn thiếu giới từ ở giữa.", note: "Mam na imię… — luôn đi cùng nhau." },
      { id: "tk1-f3", kind: "fill", before: "", after: " siostra jest studentką.", answer: "Moja", hintVi: "Điền \"của tôi\" cho hợp với siostra (chị gái — giống cái).", note: "mój (đực) / moja (cái) / moje (trung) — đổi theo giống của danh từ đi cùng." },
      { id: "tk1-c1", kind: "choice", question: "Câu nào đúng ngữ pháp?", options: ["Mój mama jest z Hanoi.", "Moja mama jest z Hanoi.", "Moje mama jest z Hanoi.", "Mam mama jest z Hanoi."], answer: "Moja mama jest z Hanoi.", explainVi: "mama là giống cái nên “của tôi” phải là moja." },
      { id: "tk1-c2", kind: "choice", question: "Buổi sáng bạn gặp cô giáo, chào thế nào cho lịch sự?", options: ["Cześć!", "Dzień dobry!", "Do zobaczenia!", "Przepraszam!"], answer: "Dzień dobry!", explainVi: "Cześć chỉ dùng với người thân quen; với cô giáo và người lạ phải dùng Dzień dobry. Do zobaczenia là chào tạm biệt." },
      { id: "tk1-c3", kind: "choice", question: "Trả lời \"Ile masz lat?\" thế nào mới đúng?", options: ["Mam dwadzieścia lat.", "Jestem dwadzieścia lat.", "Mam dwadzieścia lata.", "Jestem z dwadzieścia lat."], answer: "Mam dwadzieścia lat.", explainVi: "Tuổi dùng động từ mieć (có): Mam dwadzieścia lat. Từ 5 trở lên, lat giữ nguyên dạng này." },
    ],
  },
  {
    id: "tong-ket-2",
    title: "Tổng kết 2: Đặt câu & thử thách",
    titlePl: "Podsumowanie 2",
    intro:
      "Chốt lại Bài 4–6 (thời gian, ăn uống & đi chợ, đi lại & hỏi đường): đặt câu với giờ giấc, mua đồ và phương tiện — phần dễ sai nhất là biernik, dopełniacz và narzędnik. Đạt 60% để mở Bài 7.",
    afterLesson: 6,
    exercises: [
      { id: "tk2-b1", kind: "build", vi: "Tôi thức dậy lúc 7 giờ.", answer: ["Wstaję", "o", "siódmej."], note: "“Vào lúc…” dùng o + dạng miejscownik: o siódmej." },
      { id: "tk2-b2", kind: "build", vi: "Cho tôi một ký táo.", answer: ["Poproszę", "kilo", "jabłek."], note: "Sau kilo, táo ở dạng dopełniacz số nhiều: jabłek." },
      { id: "tk2-b3", kind: "build", vi: "Tôi đi xe buýt vào trung tâm.", answer: ["Jadę", "autobusem", "do", "centrum."], note: "Phương tiện ở narzędnik (autobusem), đích đến đi với do." },
      { id: "tk2-b4", kind: "build", vi: "Nhà ga ở đâu?", answer: ["Gdzie", "jest", "dworzec?"], note: "Hỏi vị trí: Gdzie jest + danh từ." },
      { id: "tk2-f1", kind: "fill", before: "Wstaję ", after: " siódmej.", answer: "o", hintVi: "“Vào lúc 7 giờ” — điền giới từ chỉ giờ.", note: "o + miejscownik dùng để nói giờ giấc." },
      { id: "tk2-f2", kind: "fill", before: "Poproszę ", after: ".", answer: "kawę", hintVi: "Điền dạng biernik (cách 4) của “kawa”.", note: "Sau Poproszę, danh từ giống cái -a đổi thành -ę: kawa → kawę." },
      { id: "tk2-f3", kind: "fill", before: "Jadę ", after: " do Warszawy.", answer: "pociągiem", hintVi: "Điền dạng narzędnik (cách 5) của “pociąg” — đi bằng tàu hoả.", note: "Đi bằng phương tiện gì: jadę + narzędnik, pociąg → pociągiem." },
      { id: "tk2-c1", kind: "choice", question: "Câu nào đúng ngữ pháp?", options: ["Jadę autobus.", "Jadę autobusem.", "Jadę autobusu.", "Jadę autobusie."], answer: "Jadę autobusem.", explainVi: "Phương tiện đi với narzędnik: autobus → autobusem." },
      { id: "tk2-c2", kind: "choice", question: "Câu nào đúng khi mua 5 quả táo?", options: ["Poproszę pięć jabłko.", "Poproszę pięć jabłek.", "Poproszę pięć jabłka.", "Poproszę pięć jabłkiem."], answer: "Poproszę pięć jabłek.", explainVi: "Từ số 5 trở lên, danh từ ở dopełniacz số nhiều: pięć jabłek." },
      { id: "tk2-c3", kind: "choice", question: "\"Thứ Sáu tôi không làm việc\" — câu nào đúng?", options: ["W piątek nie pracuję.", "W piątka nie pracuję.", "Na piątek nie pracuję.", "W piątku nie pracuję."], answer: "W piątek nie pracuję.", explainVi: "Thứ trong tuần đi với w và giữ dạng piątek." },
    ],
  },
  {
    id: "tong-ket-3",
    title: "Tổng kết cuối: Đặt câu & thử thách",
    titlePl: "Podsumowanie końcowe",
    intro:
      "Chốt Bài 7–8 (nhà cửa, sức khoẻ) và ôn lại cả chặng: miejscownik sau mieszkać w, mẫu Boli mnie… và những câu nền tảng từ Bài 1. Đạt 60% là hoàn thành toàn bộ lộ trình hiện có.",
    afterLesson: 8,
    exercises: [
      { id: "tk3-b1", kind: "build", vi: "Tôi sống ở Warsaw.", answer: ["Mieszkam", "w", "Warszawie."], note: "Sau w chỉ nơi ở, tên thành phố ở miejscownik: Warszawie." },
      { id: "tk3-b2", kind: "build", vi: "Tôi đau đầu.", answer: ["Boli", "mnie", "głowa."], note: "Mẫu nói đau: Boli mnie + bộ phận ở dạng gốc." },
      { id: "tk3-b3", kind: "build", vi: "Tôi phải đi khám bác sĩ.", answer: ["Muszę", "iść", "do", "lekarza."], note: "muszę + động từ nguyên thể; do lekarza — bác sĩ ở dopełniacz." },
      { id: "tk3-b4", kind: "build", vi: "Cảm ơn bạn rất nhiều!", answer: ["Dziękuję", "bardzo!"], note: "Câu cảm ơn mạnh hơn từ Bài 1: Dziękuję bardzo!" },
      { id: "tk3-f1", kind: "fill", before: "Mieszkam ", after: " Warszawie.", answer: "w", hintVi: "Điền giới từ trong mẫu “Mieszkam … Warszawie”.", note: "mieszkać w + miejscownik." },
      { id: "tk3-f2", kind: "fill", before: "", after: " mnie zęby.", answer: "Bolą", hintVi: "“Tôi đau răng” — zęby là số nhiều, điền dạng đúng của động từ “đau”.", note: "Số ít dùng Boli, số nhiều dùng Bolą: Bolą mnie zęby." },
      { id: "tk3-f3", kind: "fill", before: "To jest ", after: " kuchnia.", answer: "duża", hintVi: "Điền dạng đúng của “duży” (to) cho hợp với kuchnia — giống cái.", note: "duży (đực) / duża (cái) / duże (trung)." },
      { id: "tk3-c1", kind: "choice", question: "Câu nào đúng ngữ pháp?", options: ["Mieszkam w Warszawa.", "Mieszkam w Warszawie.", "Mieszkam w Warszawę.", "Mieszkam w Warszawy."], answer: "Mieszkam w Warszawie.", explainVi: "Sau mieszkać w, địa điểm ở miejscownik: Warszawa → Warszawie." },
      { id: "tk3-c2", kind: "choice", question: "Bạn là nữ và đang bị ốm — nói thế nào?", options: ["Jestem chory.", "Jestem chora.", "Jestem chore.", "Jestem chorych."], answer: "Jestem chora.", explainVi: "Nữ dùng chora, nam dùng chory — tính từ đổi theo giới của người nói." },
      { id: "tk3-c3", kind: "choice", question: "Câu nào đúng ngữ pháp?", options: ["Boli mnie głowa.", "Boli mnie głowę.", "Boli mnie głowy.", "Boli mnie głową."], answer: "Boli mnie głowa.", explainVi: "Sau Boli mnie, bộ phận cơ thể giữ dạng gốc (mianownik): głowa." },
    ],
  },
];

// --- Lộ trình học (PATH): bài học + bài tổng kết xen kẽ, theo đúng thứ tự artifact.
// Mỗi mục chỉ mở khi mục trước đó đã qua (đạt ≥60%). Bài 1 mở sẵn.
export type PathEntry =
  | { kind: "lesson"; id: number }
  | { kind: "checkpoint"; id: string };

export const PATH: PathEntry[] = [
  { kind: "lesson", id: 1 },
  { kind: "lesson", id: 2 },
  { kind: "lesson", id: 3 },
  { kind: "checkpoint", id: "tong-ket-1" },
  { kind: "lesson", id: 4 },
  { kind: "lesson", id: 5 },
  { kind: "lesson", id: 6 },
  { kind: "checkpoint", id: "tong-ket-2" },
  { kind: "lesson", id: 7 },
  { kind: "lesson", id: 8 },
  { kind: "checkpoint", id: "tong-ket-3" },
];

export function checkpointById(id: string): Checkpoint | undefined {
  return CHECKPOINTS.find((c) => c.id === id);
}

export function pathEntryId(entry: PathEntry): number | string {
  return entry.kind === "lesson" ? entry.id : entry.id;
}

export function pathTitle(entry: PathEntry): string {
  if (entry.kind === "lesson") {
    const l = LESSONS.find((x) => x.id === entry.id);
    return l ? `Bài ${l.id} · ${l.title}` : `Bài ${entry.id}`;
  }
  const c = checkpointById(entry.id);
  return c ? c.title : entry.id;
}

export function pathSubtitle(entry: PathEntry): string {
  if (entry.kind === "lesson") {
    const l = LESSONS.find((x) => x.id === entry.id);
    return l ? `${l.subtitlePl} · ${l.words.length} từ · Quiz 10 câu` : "";
  }
  const c = checkpointById(entry.id);
  return c ? `${c.titlePl} · 10 bài tập` : "";
}

export const TOTAL_WORDS = LESSONS.reduce((n, l) => n + l.words.length, 0); // 128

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
