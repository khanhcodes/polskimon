// PolskiMon — dữ liệu 8 bài học (128 từ/cụm từ) + 3 bài tổng kết + 16 âm đặc biệt + FAQ.
// Nội dung Bài 1–3, SOUNDS và FAQ chép nguyên văn từ artifact polski-hoc-tieng-ba-lan.
// Word IDs khớp artifact dạng slug (b1-czesc, b2-zero, …), KHÔNG phải dạng số b1-1.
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
      "Bài đầu tiên: chào hỏi đúng ngữ cảnh, hỏi thăm sức khoẻ, giới thiệu tên và quê quán — những câu bạn sẽ dùng ngay trong lần đầu gặp người Ba Lan.",
    objective: "Chào hỏi thân mật (Cześć) và lịch sự (Dzień dobry)",
    objectives: [
      "Chào hỏi thân mật (Cześć) và lịch sự (Dzień dobry)",
      "Hỏi thăm: Jak się masz? và trả lời",
      "Giới thiệu tên: Mam na imię…",
      "Nói quê quán: Jestem z Wietnamu",
      "Cảm ơn (Dziękuję), xin lỗi (Przepraszam), tạm biệt",
    ],
    grammar: "Thân mật vs. lịch sự & động từ być (là)",
    grammarTitle: "Thân mật vs. lịch sự & động từ być (là)",
    grammarPoints: [
      "Với bạn bè, người ngang tuổi: dùng Cześć và dạng thân mật. Với người lạ, người lớn tuổi, trong cửa hàng, cơ quan: dùng Dzień dobry và gọi Pan (ông) / Pani (bà, cô).",
      "Động từ być (là / thì / ở): ja jestem (tôi là), ty jesteś (bạn là), on/ona jest (anh ấy / cô ấy là). Ví dụ: Jestem z Wietnamu — Tôi đến từ Việt Nam.",
      "Tên riêng sau “Mam na imię…” giữ nguyên: Mam na imię Khanh. Hỏi lại: Jak masz na imię?",
    ],
    words: [
      w("b1-czesc", "Cześć", "Chào! (thân mật)", "trếch — âm đầu như “tr” nặng, kết thúc “ếch” rất ngắn", "Cześć! Jak się masz?", "Chào! Bạn khoẻ không?"),
      w("b1-dzien-dobry", "Dzień dobry", "Xin chào (lịch sự, ban ngày)", "điên đo-bry — “ń” đọc như “nh” trong “nhà”", "Dzień dobry, pani Anno!", "Xin chào cô Anna!"),
      w("b1-jak-sie-masz", "Jak się masz?", "Bạn khoẻ không?", "dắc-xiê ma-sờ — “sz” đọc nặng như “sh”", "— Jak się masz? — Dobrze, dziękuję.", "— Bạn khoẻ không? — Khoẻ, cảm ơn bạn."),
      w("b1-dobrze", "Dobrze, dziękuję", "Khoẻ, cảm ơn bạn", "đốp-giê, điên-cu-dê", "U mnie wszystko dobrze, dziękuję.", "Mọi thứ với tôi đều tốt, cảm ơn bạn."),
      w("b1-dziekuje", "Dziękuję", "Cảm ơn", "điên-cu-dê — “ę” là âm mũi nhẹ, gần “en”", "Dziękuję bardzo!", "Cảm ơn bạn rất nhiều!"),
      w("b1-prosze", "Proszę", "Xin mời / Làm ơn / Không có chi", "prô-sê — “sz” nặng", "— Dziękuję. — Proszę bardzo.", "— Cảm ơn. — Không có chi."),
      w("b1-przepraszam", "Przepraszam", "Xin lỗi / Xin phép", "psê-pra-sam", "Przepraszam, gdzie jest toaleta?", "Xin lỗi, nhà vệ sinh ở đâu ạ?"),
      w("b1-jak-masz-na-imie", "Jak masz na imię?", "Bạn tên là gì?", "dắc ma-sờ na i-miê", "Jak masz na imię? — Mam na imię Lan.", "Bạn tên là gì? — Tôi tên là Lan."),
      w("b1-mam-na-imie", "Mam na imię…", "Tôi tên là…", "mam na i-miê", "Mam na imię Khanh.", "Tôi tên là Khanh."),
      w("b1-skad-jestes", "Skąd jesteś?", "Bạn đến từ đâu?", "skont dế-s-tếch — “ą” là âm mũi như “ông” không khép môi", "Skąd jesteś? — Jestem z Wietnamu.", "Bạn đến từ đâu? — Tôi đến từ Việt Nam."),
      w("b1-jestem-z-wietnamu", "Jestem z Wietnamu", "Tôi đến từ Việt Nam", "dế-s-tem z vi-ệt-na-mu — “w” đọc là “v”", "Jestem z Wietnamu, z Hanoi.", "Tôi đến từ Việt Nam, từ Hà Nội."),
      w("b1-milo-mi", "Miło mi", "Rất vui được gặp bạn", "mi-uô mi — “ł” đọc như âm “u” lướt", "— Mam na imię Anna. — Miło mi!", "— Tôi tên là Anna. — Rất vui được gặp bạn!"),
      w("b1-tak-nie", "Tak / Nie", "Vâng, đúng / Không", "tắc / nhiê", "— Jesteś z Wietnamu? — Tak!", "— Bạn đến từ Việt Nam à? — Đúng vậy!"),
      w("b1-do-zobaczenia", "Do zobaczenia", "Hẹn gặp lại", "đô dô-ba-trê-nha", "Do zobaczenia jutro!", "Hẹn gặp lại vào ngày mai!"),
    ],
  },
  {
    id: 2,
    title: "Số đếm & hỏi giá, tuổi",
    subtitlePl: "Liczby",
    level: "A1",
    description:
      "Số đếm 0–100 và hai việc dùng ngay mỗi ngày: hỏi giá khi mua sắm (Ile to kosztuje?) và hỏi/nói tuổi (Ile masz lat?).",
    objective: "Đếm từ 0 đến 20 và các số tròn chục, 100",
    objectives: [
      "Đếm từ 0 đến 20 và các số tròn chục, 100",
      "Hỏi giá: Ile to kosztuje?",
      "Hỏi và nói tuổi: Mam … lat",
      "Nghe – nhận diện số qua audio",
    ],
    grammar: "Số đếm đi với danh từ & cách nói tuổi",
    grammarTitle: "Số đếm đi với danh từ & cách nói tuổi",
    grammarPoints: [
      "Số 1 đổi theo giống: jeden (đực), jedna (cái), jedno (trung). Ví dụ: jeden brat (một người anh), jedna siostra (một người chị).",
      "Từ 5 trở lên, danh từ chuyển sang dạng sở hữu cách số nhiều: pięć lat (5 năm/tuổi), dziesięć złotych (10 złoty).",
      "Nói tuổi dùng động từ mieć (có): Mam dwadzieścia lat — Tôi 20 tuổi. Hỏi: Ile masz lat?",
    ],
    words: [
      w("b2-zero", "zero", "0 — số không", "dê-rô", "Zero stopni.", "0 độ."),
      w("b2-jeden", "jeden", "1 — một", "dê-đen", "Jeden bilet, proszę.", "Cho tôi một vé."),
      w("b2-dwa", "dwa", "2 — hai", "đờ-va — “w” đọc “v”", "Dwa bilety, proszę.", "Cho tôi hai vé."),
      w("b2-trzy", "trzy", "3 — ba", "t-rsi — “trz” là âm nặng, gần “tr” + “s”", "Mam trzy bilety.", "Tôi có ba vé."),
      w("b2-cztery", "cztery", "4 — bốn", "trê-tê-ry — “cz” như “tr” nặng", "Cztery osoby.", "Bốn người."),
      w("b2-piec", "pięć", "5 — năm", "pi-ếch — “ć” là “chi” mềm", "Pięć złotych.", "Năm złoty."),
      w("b2-szesc", "sześć", "6 — sáu", "sếch — “sz” nặng + “ć” mềm", "Sześć osób.", "Sáu người."),
      w("b2-siedem", "siedem", "7 — bảy", "siê-đem", "Siedem dni.", "Bảy ngày."),
      w("b2-osiem", "osiem", "8 — tám", "ô-siêm", "Osiem godzin.", "Tám giờ (tiếng)."),
      w("b2-dziewiec", "dziewięć", "9 — chín", "điê-vi-ếch", "Dziewięć lat.", "Chín tuổi / chín năm."),
      w("b2-dziesiec", "dziesięć", "10 — mười", "điê-si-ếch", "Dziesięć minut.", "Mười phút."),
      w("b2-jedenascie", "jedenaście", "11 — mười một", "dê-đê-na-schiê — “ś” là “si” mềm", "Jedenaście osób.", "Mười một người."),
      w("b2-dwanascie", "dwanaście", "12 — mười hai", "đva-na-schiê", "Dwunaście miesięcy.", "Mười hai tháng."),
      w("b2-dwadziescia", "dwadzieścia", "20 — hai mươi", "đva-điê-schia", "Mam dwadzieścia lat.", "Tôi hai mươi tuổi."),
      w("b2-sto", "sto", "100 — một trăm", "s-tô", "Sto złotych.", "Một trăm złoty."),
      w("b2-ile-kosztuje", "Ile to kosztuje?", "Cái này bao nhiêu tiền?", "i-lê tô cô-s-tu-dê", "— Ile to kosztuje? — Dziesięć złotych.", "— Cái này bao nhiêu? — Mười złoty."),
      w("b2-ile-masz-lat", "Ile masz lat?", "Bạn bao nhiêu tuổi?", "i-lê ma-sờ lát", "— Ile masz lat? — Mam dwadzieścia lat.", "— Bạn bao nhiêu tuổi? — Tôi hai mươi tuổi."),
    ],
  },
  {
    id: 3,
    title: "Gia đình",
    subtitlePl: "Rodzina",
    level: "A1",
    description:
      "Từ vựng về gia đình và một điểm ngữ pháp nền tảng của tiếng Ba Lan: giống của danh từ (đực / cái / trung) và từ sở hữu mój, moja, moje.",
    objective: "Gọi tên các thành viên trong gia đình",
    objectives: [
      "Gọi tên các thành viên trong gia đình",
      "Nhận biết giống danh từ qua đuôi từ",
      "Dùng mój / moja / moje đúng giống",
      "Giới thiệu gia đình trong 2–3 câu",
    ],
    grammar: "Giống của danh từ & sở hữu cách đơn giản",
    grammarTitle: "Giống của danh từ & sở hữu cách đơn giản",
    grammarPoints: [
      "Giống đực (m): thường kết thúc bằng phụ âm — brat, tata (ngoại lệ: tata kết thúc -a nhưng vẫn là giống đực!). Giống cái (f): thường kết thúc -a — mama, siostra. Giống trung (n): kết thúc -o hoặc -e — dziecko.",
      "“Của tôi” đổi theo giống của vật được sở hữu: mój brat (anh tôi), moja mama (mẹ tôi), moje dziecko (con tôi).",
      "Hỏi về người: Kto to jest? — Đây là ai? Trả lời: To jest moja babcia — Đây là bà tôi.",
    ],
    words: [
      w("b3-rodzina", "rodzina", "gia đình", "rô-đi-na", "Moja rodzina jest z Hanoi.", "Gia đình tôi ở Hà Nội.", "f"),
      w("b3-mama", "mama", "mẹ", "ma-ma", "To jest moja mama.", "Đây là mẹ tôi.", "f"),
      w("b3-tata", "tata", "bố", "ta-ta", "Mój tata jest nauczycielem.", "Bố tôi là giáo viên.", "m"),
      w("b3-rodzice", "rodzice", "bố mẹ", "rô-đi-tsê", "Moi rodzice mieszkają w Wietnamie.", "Bố mẹ tôi sống ở Việt Nam."),
      w("b3-babcia", "babcia", "bà", "báp-cha — “ci” đọc mềm như “chi”", "Moja babcia mieszka w Wietnamie.", "Bà tôi sống ở Việt Nam.", "f"),
      w("b3-dziadek", "dziadek", "ông", "đia-đếch — “dzi” là “đ-gi” mềm", "Mój dziadek lubi herbatę.", "Ông tôi thích trà.", "m"),
      w("b3-brat", "brat", "anh trai / em trai", "brát", "Mam jednego brata.", "Tôi có một người anh/em trai.", "m"),
      w("b3-siostra", "siostra", "chị gái / em gái", "siô-s-tra", "Moja siostra jest studentką.", "Chị tôi là sinh viên.", "f"),
      w("b3-maz", "mąż", "chồng", "mô-ống — “ą” âm mũi, “ż” như “gi” rung", "To jest mój mąż.", "Đây là chồng tôi.", "m"),
      w("b3-zona", "żona", "vợ", "giô-na — “ż” rung đầu lưỡi", "To jest moja żona.", "Đây là vợ tôi.", "f"),
      w("b3-dziecko", "dziecko", "con / trẻ em", "điết-s-kô", "Moje dziecko ma pięć lat.", "Con tôi năm tuổi.", "n"),
      w("b3-syn", "syn", "con trai", "sưn — “y” là âm ngắn, sâu trong họng", "Mój syn ma dziesięć lat.", "Con trai tôi mười tuổi.", "m"),
      w("b3-corka", "córka", "con gái", "tsúr-ka — “ó” đọc là “u”, “c” đọc “ts”", "Moja córka lubi muzykę.", "Con gái tôi thích âm nhạc.", "f"),
      w("b3-przyjaciel", "przyjaciel", "bạn (nam) thân", "psi-da-chiêl", "To jest mój przyjaciel Marek.", "Đây là bạn tôi, Marek.", "m"),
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
      w("b4-godzina", "godzina", "giờ (giờ giấc)", "gô-đi-na — “dz” đọc gần “đ-gi”", "Która jest godzina?", "Mấy giờ rồi?", "f"),
      w("b4-ktora-godzina", "Która jest godzina?", "Mấy giờ rồi?", "k-tu-ra dế-st gô-đi-na", "— Która jest godzina? — Jest siódma.", "— Mấy giờ rồi? — Bảy giờ."),
      w("b4-jest-siodma", "Jest siódma", "Bây giờ là 7 giờ", "dế-st siu-đờ-ma — “ó” đọc là “u”", "Jest siódma rano.", "Bây giờ là 7 giờ sáng."),
      w("b4-rano", "rano", "buổi sáng", "ra-nô", "Rano piję kawę.", "Buổi sáng tôi uống cà phê.", "n"),
      w("b4-wieczor", "wieczór", "buổi tối", "vi-ê-trur — “ó” đọc là “u”", "Wieczorem oglądam film.", "Buổi tối tôi xem phim.", "m"),
      w("b4-noc", "noc", "ban đêm", "nôts — “c” đọc “ts”", "W nocy śpię.", "Ban đêm tôi ngủ.", "f"),
      w("b4-dzisiaj", "dzisiaj", "hôm nay", "đi-siai — “dzi” là âm mềm", "Dzisiaj jest poniedziałek.", "Hôm nay là thứ Hai."),
      w("b4-jutro", "jutro", "ngày mai", "du-trô", "Jutro pracuję.", "Ngày mai tôi làm việc."),
      w("b4-wczoraj", "wczoraj", "hôm qua", "vờ-tso-rai — “cz” là âm nặng", "Wczoraj był piątek.", "Hôm qua là thứ Sáu."),
      w("b4-poniedzialek", "poniedziałek", "thứ Hai", "pô-nhiê-đia-uếch — “ł” đọc như “u” lướt", "W poniedziałek pracuję.", "Thứ Hai tôi làm việc.", "m"),
      w("b4-piatek", "piątek", "thứ Sáu", "pi-ôn-tếch — “ą” là âm mũi", "W piątek kończę pracę o piątej.", "Thứ Sáu tôi tan làm lúc 5 giờ.", "m"),
      w("b4-sobota", "sobota", "thứ Bảy", "sô-bô-ta", "W sobotę nie pracuję.", "Thứ Bảy tôi không làm việc.", "f"),
      w("b4-niedziela", "niedziela", "Chủ nhật", "nhiê-điê-la", "W niedzielę odpoczywam.", "Chủ nhật tôi nghỉ ngơi.", "f"),
      w("b4-tydzien", "tydzień", "tuần", "tư-điên — “ń” đọc như “nh”", "Tydzień ma siedem dni.", "Một tuần có bảy ngày.", "m"),
      w("b4-wstaje", "wstaję", "tôi thức dậy (wstawać)", "vờ-sta-dê — “ę” là âm mũi nhẹ", "Wstaję o siódmej.", "Tôi thức dậy lúc 7 giờ."),
      w("b4-pracuje", "pracuję", "tôi làm việc (pracować)", "pra-tsu-dê", "Pracuję od dziewiątej do piątej.", "Tôi làm việc từ 9 giờ đến 5 giờ."),
      w("b4-spie", "śpię", "tôi ngủ (spać)", "spi-ê — “ś” là “si” mềm", "Śpię osiem godzin.", "Tôi ngủ tám tiếng."),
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
      w("b5-chleb", "chleb", "bánh mì", "kh-lép — “ch” khò khè nhẹ trong họng", "Poproszę chleb.", "Cho tôi bánh mì.", "m"),
      w("b5-mleko", "mleko", "sữa", "m-lê-kô", "Dziecko pije mleko.", "Em bé uống sữa.", "n"),
      w("b5-ser", "ser", "phô mai", "sêr", "Lubię ser.", "Tôi thích phô mai.", "m"),
      w("b5-jajko", "jajko", "trứng", "dai-kô — “j” đọc như “i” kéo dài", "Poproszę dziesięć jajek.", "Cho tôi mười quả trứng.", "n"),
      w("b5-jablko", "jabłko", "quả táo", "dáp-kô — “ł” đọc như “u” lướt", "Poproszę kilo jabłek.", "Cho tôi một ký táo.", "n"),
      w("b5-kurczak", "kurczak", "thịt gà / con gà", "kur-trak", "Lubię kurczaka.", "Tôi thích thịt gà.", "m"),
      w("b5-ryz", "ryż", "gạo / cơm", "rư-gi — “ż” rung đầu lưỡi", "Ryż jest tani.", "Gạo rẻ.", "m"),
      w("b5-zupa", "zupa", "súp, canh", "du-pa", "Zupa jest bardzo dobra.", "Món súp rất ngon.", "f"),
      w("b5-kawa", "kawa", "cà phê", "ka-va — “w” đọc là “v”", "Poproszę kawę.", "Cho tôi cà phê.", "f"),
      w("b5-herbata", "herbata", "trà", "hêr-ba-ta", "Poproszę herbatę.", "Cho tôi trà.", "f"),
      w("b5-woda", "woda", "nước", "vô-đa", "Poproszę wodę.", "Cho tôi nước.", "f"),
      w("b5-sklep", "sklep", "cửa hàng", "s-klép", "Sklep jest blisko.", "Cửa hàng ở gần đây.", "m"),
      w("b5-poprosze", "Poproszę…", "Cho tôi… (lịch sự khi mua đồ, gọi món)", "pô-prô-sê", "Poproszę kawę i chleb.", "Cho tôi cà phê và bánh mì."),
      w("b5-kilogram", "kilogram", "kilôgam, ký", "ki-lô-gram", "Poproszę kilogram jabłek.", "Cho tôi một ký táo.", "m"),
      w("b5-drogi", "drogi", "đắt", "đrô-gi", "Ten ser jest drogi.", "Phô mai này đắt."),
      w("b5-tani", "tani", "rẻ", "ta-nhi", "Chleb jest tani.", "Bánh mì rẻ."),
      w("b5-ziemniaki", "ziemniaki", "khoai tây (số nhiều)", "diêm-nha-ki", "Poproszę kilo ziemniaków.", "Cho tôi một ký khoai tây."),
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
      w("b6-autobus", "autobus", "xe buýt", "au-tô-bus", "Jadę autobusem.", "Tôi đi xe buýt.", "m"),
      w("b6-tramwaj", "tramwaj", "tàu điện", "tram-vai", "Jadę tramwajem do centrum.", "Tôi đi tàu điện vào trung tâm.", "m"),
      w("b6-pociag", "pociąg", "tàu hoả", "pô-chi-ông — “ą” là âm mũi", "Jadę pociągiem do Warszawy.", "Tôi đi tàu hoả đến Warsaw.", "m"),
      w("b6-bilet", "bilet", "vé", "bi-lết", "Poproszę bilet do Warszawy.", "Cho tôi một vé đi Warsaw.", "m"),
      w("b6-dworzec", "dworzec", "nhà ga", "đờ-vô-giêts — “rz” đọc như “ż”", "Gdzie jest dworzec?", "Nhà ga ở đâu?", "m"),
      w("b6-przystanek", "przystanek", "trạm xe buýt / tàu điện", "psi-sta-nếch", "Przystanek jest blisko.", "Trạm xe ở gần đây.", "m"),
      w("b6-ulica", "ulica", "đường phố", "u-li-tsa — “c” đọc “ts”", "Ulica jest blisko dworca.", "Con đường ở gần nhà ga.", "f"),
      w("b6-prosto", "prosto", "đi thẳng", "prô-s-tô", "Proszę iść prosto.", "Xin cứ đi thẳng."),
      w("b6-w-lewo", "w lewo", "sang trái", "vờ lê-vô", "Potem w lewo.", "Sau đó rẽ trái."),
      w("b6-w-prawo", "w prawo", "sang phải", "vờ pra-vô", "A potem w prawo.", "Rồi rẽ phải."),
      w("b6-daleko", "daleko", "xa", "đa-lê-kô", "Czy to daleko?", "Chỗ đó có xa không?"),
      w("b6-blisko", "blisko", "gần", "bli-s-kô", "Nie, to bardzo blisko.", "Không, rất gần."),
      w("b6-gdzie-jest", "Gdzie jest…?", "… ở đâu?", "gờ-điê dế-st", "Przepraszam, gdzie jest przystanek?", "Xin lỗi, trạm xe ở đâu ạ?"),
      w("b6-jak-dojsc", "Jak dojść do…?", "Đi đến … như thế nào?", "dắc đoi-s-chi đô", "Jak dojść do dworca?", "Đi đến nhà ga như thế nào?"),
      w("b6-jade", "jadę", "tôi đi (bằng xe) — jechać", "da-đê", "Jadę do pracy.", "Tôi đi làm (bằng xe)."),
      w("b6-ide", "idę", "tôi đi bộ — iść", "i-đê", "Idę pieszo do sklepu.", "Tôi đi bộ đến cửa hàng."),
      w("b6-centrum", "centrum", "trung tâm", "tsen-trum", "Jadę do centrum.", "Tôi đi vào trung tâm.", "n"),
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
      w("b7-dom", "dom", "nhà", "đôm", "Mój dom jest duży.", "Nhà tôi to.", "m"),
      w("b7-mieszkanie", "mieszkanie", "căn hộ", "miê-s-ka-nhiê", "Moje mieszkanie jest małe.", "Căn hộ của tôi nhỏ.", "n"),
      w("b7-pokoj", "pokój", "phòng", "pô-kui — “ó” đọc là “u”", "Pokój jest duży.", "Căn phòng to.", "m"),
      w("b7-kuchnia", "kuchnia", "phòng bếp", "ku-kh-nha", "W kuchni jest stół.", "Trong bếp có một cái bàn.", "f"),
      w("b7-lazienka", "łazienka", "phòng tắm", "ua-điên-ka — “ł” đọc như “u” lướt", "Łazienka jest mała.", "Phòng tắm nhỏ.", "f"),
      w("b7-sypialnia", "sypialnia", "phòng ngủ", "sư-pial-nha — “y” là âm sâu trong họng", "W sypialni jest łóżko.", "Trong phòng ngủ có giường.", "f"),
      w("b7-lozko", "łóżko", "giường", "u-gi-kô — “ł” đọc như “u” lướt", "Łóżko jest duże.", "Giường to.", "n"),
      w("b7-stol", "stół", "cái bàn", "s-túu — “ó” đọc là “u”", "Stół jest w kuchni.", "Bàn ở trong bếp.", "m"),
      w("b7-krzeslo", "krzesło", "cái ghế", "kr-dê-s-uô", "To jest moje krzesło.", "Đây là ghế của tôi.", "n"),
      w("b7-okno", "okno", "cửa sổ", "ôk-nô", "Okno jest duże.", "Cửa sổ to.", "n"),
      w("b7-drzwi", "drzwi", "cửa ra vào (luôn dùng số nhiều)", "đờ-gi-vi — “rz” đọc như “ż”", "Drzwi są otwarte.", "Cửa đang mở."),
      w("b7-mieszkam", "mieszkam", "tôi sống / ở — mieszkać", "miê-s-kam", "Mieszkam w Warszawie.", "Tôi sống ở Warsaw."),
      w("b7-duzy", "duży", "to, lớn", "đu-gi", "To jest duży dom.", "Đây là ngôi nhà to."),
      w("b7-maly", "mały", "nhỏ", "ma-uư — “ł” đọc như “u” lướt", "To jest mały pokój.", "Đây là căn phòng nhỏ."),
      w("b7-klucz", "klucz", "chìa khoá", "k-lu-trờ", "Gdzie jest mój klucz?", "Chìa khoá của tôi ở đâu?", "m"),
      w("b7-ogrod", "ogród", "vườn", "ô-grút — “ó” đọc là “u”", "Dom ma ogród.", "Ngôi nhà có vườn.", "m"),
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
      w("b8-glowa", "głowa", "đầu", "guô-va — “ł” đọc như “u” lướt", "Boli mnie głowa.", "Tôi đau đầu.", "f"),
      w("b8-reka", "ręka", "tay", "rên-ka — “ę” là âm mũi nhẹ", "Boli mnie ręka.", "Tôi đau tay.", "f"),
      w("b8-noga", "noga", "chân", "nô-ga", "Boli mnie noga.", "Tôi đau chân.", "f"),
      w("b8-brzuch", "brzuch", "bụng", "bờ-giukh — “rz” đọc như “ż”", "Boli mnie brzuch.", "Tôi đau bụng.", "m"),
      w("b8-zab", "ząb", "răng", "dôm-p — “ą” là âm mũi như “ôm”", "Boli mnie ząb.", "Tôi đau răng.", "m"),
      w("b8-boli-mnie", "Boli mnie…", "Tôi đau… (một bộ phận cơ thể)", "bô-li m-nhiê", "Boli mnie głowa i brzuch.", "Tôi đau đầu và đau bụng."),
      w("b8-jestem-chory", "Jestem chory / chora", "Tôi bị ốm (nam: chory, nữ: chora)", "dế-stem khô-rư / khô-ra", "Jestem chora, mam gorączkę.", "Tôi (nữ) bị ốm, tôi bị sốt."),
      w("b8-goraczka", "gorączka", "sốt", "gô-rôn-tr-ka — “ą” là âm mũi", "Mam gorączkę.", "Tôi bị sốt.", "f"),
      w("b8-kaszel", "kaszel", "ho (cơn ho)", "ka-sêl", "Mam kaszel.", "Tôi bị ho.", "m"),
      w("b8-lekarz", "lekarz", "bác sĩ", "lê-ka-gi — “rz” đọc như “ż”", "Muszę iść do lekarza.", "Tôi phải đi khám bác sĩ.", "m"),
      w("b8-apteka", "apteka", "hiệu thuốc", "áp-tê-ka", "Apteka jest blisko.", "Hiệu thuốc ở gần đây.", "f"),
      w("b8-lek", "lek", "thuốc", "lếch", "Poproszę lek na kaszel.", "Cho tôi thuốc ho.", "m"),
      w("b8-musze", "muszę", "tôi phải — musieć", "mu-sê", "Muszę odpocząć.", "Tôi phải nghỉ ngơi."),
      w("b8-odpoczac", "odpocząć", "nghỉ ngơi", "ôt-pô-trô-chi — “ć” là âm mềm", "Dzisiaj muszę odpocząć.", "Hôm nay tôi phải nghỉ ngơi."),
      w("b8-zdrowie", "zdrowie", "sức khoẻ", "zd-rô-viê", "Zdrowie jest ważne.", "Sức khoẻ rất quan trọng.", "n"),
      w("b8-pomocy", "Pomocy!", "Cứu với! / Giúp với!", "pô-mô-tsư", "Pomocy! Boli mnie noga!", "Giúp với! Tôi đau chân!"),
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
  { char: "ą", tip: "Âm mũi: gần “ông” nhưng không khép môi ở cuối.", example: "mąż", exampleVi: "chồng" },
  { char: "ę", tip: "Âm mũi nhẹ: gần “en”, cuối từ thường đọc gần như “e”.", example: "imię", exampleVi: "tên" },
  { char: "ł", tip: "Không đọc là “l”: đọc như âm “u” lướt, giống “w” trong tiếng Anh.", example: "miło", exampleVi: "vui, dễ chịu" },
  { char: "ó", tip: "Đọc là “u” (giống chữ u của tiếng Việt).", example: "mój", exampleVi: "của tôi" },
  { char: "ś", tip: "“Si” mềm: đầu lưỡi gần vòm miệng trước, âm nhẹ và xì.", example: "miś", exampleVi: "gấu bông" },
  { char: "ć", tip: "“Chi” mềm, nhẹ hơn “cz”.", example: "pięć", exampleVi: "số năm" },
  { char: "ź", tip: "“Zi” mềm, có rung dây thanh.", example: "źle", exampleVi: "tệ, xấu" },
  { char: "ż / rz", tip: "Cùng một âm: “gi” rung mạnh ở đầu lưỡi.", example: "żona", exampleVi: "vợ" },
  { char: "ń", tip: "Đọc như “nh” trong “nhà”.", example: "dzień", exampleVi: "ngày" },
  { char: "sz", tip: "“S” nặng, gần “sh” trong tiếng Anh, lưỡi cong lên.", example: "proszę", exampleVi: "xin mời" },
  { char: "cz", tip: "“Tr” nặng, mạnh hơn “ć”.", example: "cześć", exampleVi: "chào" },
  { char: "dż", tip: "“Đ-gi” nặng, như “j” trong tiếng Anh “jam”.", example: "dżem", exampleVi: "mứt" },
  { char: "dź / dzi", tip: "“Đ-gi” mềm, nhẹ và xì hơn “dż”.", example: "dziecko", exampleVi: "trẻ em" },
  { char: "w", tip: "Đọc là “v” (trừ một số vị trí cuối từ).", example: "Wietnam", exampleVi: "Việt Nam" },
  { char: "j", tip: "Đọc là “i” kéo dài, như “y” trong “yes”.", example: "jak", exampleVi: "như thế nào" },
  { char: "c", tip: "Đọc là “ts”.", example: "córka", exampleVi: "con gái" },
];


export const FAQS = [
  {
    q: "Tôi chưa biết một chữ Ba Lan nào, học được không?",
    a: "Được. Lộ trình bắt đầu từ A0: chào hỏi, giới thiệu, số đếm. Mỗi từ đều có nghĩa tiếng Việt, cách đọc gần đúng cho người Việt và nút nghe phát âm, nên bạn cứ đi từng bài một.",
  },
  {
    q: "Mỗi ngày cần học bao lâu?",
    a: "Chỉ cần 5–10 phút: học một ít từ mới rồi ôn lại thẻ đến hạn. Ôn đều mỗi ngày nhớ lâu hơn học dồn một buổi dài, và chuỗi ngày học (streak) sẽ nhắc bạn giữ nhịp.",
  },
  {
    q: "Phát âm trong app có chuẩn không?",
    a: "Audio dùng giọng đọc tiếng Ba Lan (pl-PL) của thiết bị, kèm phần “Đọc” viết theo cách người Việt dễ hình dung và tab Phát âm riêng cho 16 âm khó như ą, ę, ł, sz, cz. Hãy nghe và đọc theo thay vì chỉ nhìn chữ.",
  },
  {
    q: "Tiến độ học có được lưu lại không?",
    a: "Có. XP, cấp độ, chuỗi ngày học, điểm kiểm tra và lịch ôn thẻ đều được lưu lại — tắt app rồi mở lại, bạn học tiếp đúng chỗ cũ.",
  },
];

