import type { Post } from "./types";

export const eetOff: Post = {
  id: "eet-off",
  published: "2026-12-13",
  versions: {
    vi: {
      slug: "eet-off-co-nen-chon",
      title: "EET OFF là gì? Thợ nail, thợ tóc có nên trả thêm 1.400 Kč mỗi tháng để khỏi gửi EET?",
      seoTitle: "EET OFF: có nên trả thêm 1.400 Kč/tháng để khỏi gửi EET 2.0?",
      description:
        "EET OFF cho người đóng thuế khoán bậc 1, thu nhập dưới 1 triệu Kč: không gửi EET, trả thêm 1.400 Kč/tháng. Ai được chọn, hạn 11.1.2027, khi nào có lợi.",
      lead:
        "EET OFF là chế độ cho người kinh doanh cá thể đóng thuế khoán bậc 1 (1. pásmo paušální daně) có thu nhập tự doanh năm trước không quá 1 triệu Kč: không phải gửi EET 2.0, đổi lại mỗi tháng đóng thêm 1.400 Kč, tức 16.800 Kč một năm. Muốn chọn cho năm 2027 phải báo sở thuế chậm nhất ngày 11.1.2027. Quá hạn thì cả năm 2027 phải gửi EET.",
      body: [
        { t: "h2", id: "ai-duoc-chon", text: "Ai được chọn EET OFF?" },
        {
          t: "p",
          text: "Phải đủ **cả ba** điều kiện:",
        },
        {
          t: "ol",
          items: [
            "Là **người kinh doanh cá thể** (OSVČ), không phải công ty s.r.o.",
            "Đóng **thuế khoán bậc 1** (1. pásmo paušálního režimu).",
            "**Thu nhập tự doanh năm trước không quá 1.000.000 Kč.**",
          ],
        },
        {
          t: "note",
          text: "Chỉ đóng thuế khoán thôi **chưa được miễn**. Phải gửi riêng thông báo đăng ký khoản phụ thu (přirážka) cho EET OFF. Người đã đăng ký DPH không vào được thuế khoán, nên cũng không chọn được EET OFF.",
        },

        { t: "h2", id: "ton-bao-nhieu", text: "Tốn bao nhiêu?" },
        {
          t: "p",
          text: "Khoản phụ thu là **1.400 Kč mỗi tháng**, đóng chung với tiền thuế khoán hằng tháng, tức **16.800 Kč một năm**. Đã chọn thì **giữ nguyên cả năm**, không đổi giữa chừng được.",
        },
        {
          t: "p",
          text: "Nếu trong năm thu nhập vượt giới hạn, anh chị đóng bù phần chênh lệch đến hết năm, và **từ năm sau** mới phải gửi EET.",
        },

        { t: "h2", id: "cach-dang-ky", text: "Đăng ký thế nào, hạn khi nào?" },
        {
          t: "ul",
          items: [
            "Hạn bình thường là ngày 10.1. Năm 2027 ngày này rơi vào Chủ nhật nên **hạn cuối là thứ Hai 11.1.2027**.",
            "Không có mẫu đơn riêng: gửi **văn bản chung (obecné podání)** cho sở thuế, ghi rõ đăng ký phụ thu cho EET OFF. Gửi qua DIS+ trên MOJE daně hoặc datová schránka.",
            "Ai **mới vào thuế khoán** từ 2027 thì báo vào thuế khoán và đăng ký EET OFF trong cùng thời hạn.",
          ],
        },

        { t: "h2", id: "co-nen-chon", text: "Có nên chọn không?" },
        {
          t: "p",
          text: "Không có câu trả lời chung. So sánh hai bên như sau:",
        },
        {
          t: "table",
          head: ["", "Gửi EET 2.0", "EET OFF"],
          rows: [
            ["Tiền phải trả thêm", "Phần mềm (có app miễn phí MOJE eet)", "16.800 Kč/năm"],
            ["Việc phải làm", "Lấy chứng chỉ, mỗi lần thu tiền app tự gửi", "Không gửi gì"],
            ["Đổi giữa năm", "—", "Không được"],
            ["Khi thu nhập tăng quá 1 triệu", "Không ảnh hưởng", "Đóng bù, năm sau phải gửi EET"],
          ],
        },
        {
          t: "ul",
          items: [
            "**EET OFF hợp với:** thợ làm một mình, ít khách, không muốn dùng app tính tiền nào, thu nhập chắc chắn dưới 1 triệu.",
            "**Gửi EET hợp với:** ai đã dùng phần mềm lịch hẹn, tính tiền (EET chạy tự động, không thêm việc), hoặc thu nhập đang tăng gần 1 triệu.",
          ],
        },
        {
          t: "p",
          text: "Ví dụ: một thợ nail thuê bàn đã dùng app tính tiền có EET sẵn thì gửi EET gần như không tốn thêm công. 16.800 Kč một năm khi đó là khoản trả mà không đổi lại được gì. Ngược lại, thợ làm ít buổi mỗi tuần, chỉ nhận tiền mặt và không muốn cài gì thì EET OFF đơn giản hơn.",
        },
        {
          t: "p",
          text: "Với SalonGo, thợ thuê bàn không cần gói riêng: chủ tiệm thêm IČO của thợ vào gói salon, EET 2.0 có sẵn. Giá và số IČO từng gói xem ở [Bảng giá](/bang-gia). Tổng quan về EET: [EET 2.0 cho tiệm nail, salon tóc](/blog/eet-2-0-tiem-nail-salon).",
        },
        {
          t: "note",
          text: "Đây là thông tin chung, không phải tư vấn thuế. Thuế khoán có thêm điều kiện riêng (bậc, loại thu nhập, bảo hiểm). Hãy hỏi kế toán trước khi gửi thông báo.",
        },
      ],
      faq: [
        {
          q: "Hạn đăng ký EET OFF cho năm 2027 là ngày nào?",
          a: "Thứ Hai 11.1.2027. Gửi trễ thì không có hiệu lực, cả năm 2027 phải gửi EET.",
        },
        {
          q: "Chọn EET OFF rồi giữa năm đổi ý được không?",
          a: "Không. Chế độ giữ nguyên cả năm thuế, sang năm sau mới chọn lại.",
        },
        {
          q: "Công ty s.r.o. có chọn EET OFF được không?",
          a: "Không. Chỉ người kinh doanh cá thể đóng thuế khoán bậc 1, thu nhập năm trước tối đa 1 triệu Kč mới được chọn.",
        },
      ],
    },

    cs: {
      slug: "eet-off-prirazka-1400-vyplati-se",
      title: "EET OFF pro manikérky, kadeřnice a kosmetičky: vyplatí se přirážka 1 400 Kč?",
      seoTitle: "EET OFF pro salony krásy: vyplatí se přirážka 1 400 Kč měsíčně?",
      description:
        "EET OFF: OSVČ v 1. pásmu paušální daně s příjmy do 1 mil. Kč neeviduje tržby a platí přirážku 1 400 Kč měsíčně. Podmínky, lhůta 11. 1. 2027 a kdy se vyplatí.",
      lead:
        "EET OFF je režim pro OSVČ v 1. pásmu paušální daně, jejichž příjmy ze samostatné činnosti za předchozí rok nepřesáhly 1 milion Kč: tržby do EET 2.0 neevidují, ale k měsíční paušální záloze platí přirážku 1 400 Kč, tedy 16 800 Kč ročně. Na rok 2027 je nutné se přihlásit do 11. ledna 2027; pozdní oznámení je neúčinné.",
      body: [
        { t: "h2", id: "podminky", text: "Kdo může EET OFF zvolit" },
        { t: "p", text: "Musíte splnit **všechny tři** podmínky:" },
        {
          t: "ol",
          items: [
            "Jste **OSVČ** (ne s.r.o.).",
            "Jste v **1. pásmu paušálního režimu**.",
            "**Příjmy ze samostatné činnosti za předchozí rok nepřesáhly 1 000 000 Kč.**",
          ],
        },
        {
          t: "note",
          text: "Samotná paušální daň **výjimkou není**. Z evidence vás vyjme až přihlášení k přirážce. Plátce DPH do paušálního režimu vstoupit nemůže, a tedy ani do EET OFF.",
        },

        { t: "h2", id: "kolik", text: "Kolik to stojí" },
        {
          t: "p",
          text: "Přirážka je **1 400 Kč měsíčně** k paušální záloze, tedy **16 800 Kč ročně**. Režim je **neměnný po celé zdaňovací období**.",
        },
        {
          t: "p",
          text: "Pokud během roku limit příjmů překročíte, doplatíte rozdíl do konce roku a povinnost evidovat vám vznikne **až od následujícího roku**.",
        },

        { t: "h2", id: "jak-se-prihlasit", text: "Jak a do kdy se přihlásit" },
        {
          t: "ul",
          items: [
            "Lhůta je do 10. dne zdaňovacího období. 10. 1. 2027 je neděle, proto **platí pondělí 11. 1. 2027**.",
            "Formulář předepsaný není: podává se **obecné podání** (oznámení o přihlášení k přirážce), např. přes DIS+ nebo datovou schránku.",
            "Kdo do paušálního režimu **teprve vstupuje**, podá ve stejné lhůtě oznámení o vstupu i přihlášení k přirážce.",
          ],
        },

        { t: "h2", id: "vyplati-se", text: "Vyplatí se?" },
        {
          t: "table",
          head: ["", "Evidovat v EET 2.0", "EET OFF"],
          rows: [
            ["Náklady navíc", "Pokladna / aplikace (MOJE eet zdarma)", "16 800 Kč ročně"],
            ["Práce", "Certifikát jednou, pak odesílá pokladna", "Žádná evidence"],
            ["Změna během roku", "—", "Nelze"],
            ["Růst příjmů nad 1 mil. Kč", "Bez dopadu", "Doplatek, od dalšího roku evidence"],
          ],
        },
        {
          t: "ul",
          items: [
            "**EET OFF dává smysl:** pro samostatnou manikérku nebo kadeřnici s menším počtem klientů, která žádnou pokladnu ani rezervační systém nepoužívá a příjmy má jistě pod limitem.",
            "**Evidence dává smysl:** pro toho, kdo už rezervační systém s pokladnou používá (evidence běží sama), nebo komu příjmy rostou k hranici 1 milionu.",
          ],
        },
        {
          t: "p",
          text: "Nájemce křesla, který už platby zadává do aplikace s EET 2.0, má evidenci prakticky bez práce navíc; přirážka by pro něj byla 16 800 Kč ročně za nic. V SalonGo nájemce nepotřebuje zvláštní tarif: majitel přidá jeho IČO do tarifu salonu a EET je v ceně. Ceny a počet IČO v tarifech najdete v [ceníku](/bang-gia). Přehled EET: [EET 2.0 pro kadeřnictví a nehtová studia](/blog/eet-2-0-kadernictvi-nehtove-studio).",
        },
        {
          t: "note",
          text: "Jde o obecné informace, ne o daňové poradenství. Paušální režim má další podmínky; před podáním oznámení se poraďte s účetní nebo finančním úřadem.",
        },
      ],
      faq: [
        {
          q: "Do kdy se přihlásit k EET OFF na rok 2027?",
          a: "Do pondělí 11. 1. 2027. Pozdní oznámení je neúčinné a v roce 2027 budete evidovat.",
        },
        {
          q: "Můžu EET OFF během roku zrušit?",
          a: "Ne, režim platí celé zdaňovací období. Změnit ho lze až pro další rok.",
        },
        {
          q: "Může EET OFF zvolit s.r.o.?",
          a: "Ne. Jen OSVČ v 1. pásmu paušální daně s příjmy za předchozí rok do 1 mil. Kč.",
        },
      ],
    },
  },
};
