import type { Post } from "./types";

export const eet20Salon: Post = {
  id: "eet-2-0-salon",
  published: "2026-12-02",
  versions: {
    vi: {
      slug: "eet-2-0-tiem-nail-salon",
      title: "EET 2.0 cho tiệm nail, salon tóc: ai phải gửi, từ khi nào, cần chuẩn bị gì",
      seoTitle: "EET 2.0 cho tiệm nail, salon tóc ở Séc: ai phải gửi, cần chuẩn bị gì",
      description:
        "Từ 1.1.2027 tiệm nail, salon tóc, mi, spa ở Séc phải gửi doanh thu lên sở thuế (EET 2.0). Khoản nào phải gửi, ai được miễn, cần chuẩn bị gì trước Tết.",
      lead:
        "Từ ngày 1.1.2027, tiệm nail, salon tóc, mi và spa ở Séc phải gửi lên sở thuế mỗi khoản khách trả trực tiếp tại tiệm: tiền mặt, quẹt thẻ hay quét mã QR. Khách chuyển khoản từ nhà theo hoá đơn thì không phải gửi. Để gửi được, anh chị cần lấy chứng chỉ (pokladní certifikát) trên cổng thuế DIS+ và một phần mềm tính tiền có EET 2.0. Tháng 1/2027 là tháng chạy thử: vẫn phải gửi, nhưng sở thuế cho biết sẽ không kiểm tra và không phạt.",
      body: [
        { t: "h2", id: "eet-2-0-la-gi", text: "EET 2.0 là gì?" },
        {
          t: "p",
          text: "EET (evidence tržeb) là việc báo từng khoản doanh thu lên sở thuế ngay lúc nhận tiền. Séc đã có EET từ 2016 đến 2022, rồi bỏ. Luật mới số **180/2026 Sb.** đưa EET quay lại từ **1.1.2027** dưới tên EET 2.0, áp dụng cho mọi ngành cùng lúc, không chia đợt như lần trước.",
        },
        {
          t: "p",
          text: "Khác với EET cũ, mỗi lần gửi chỉ có **ngày giờ và tổng số tiền**. Không gửi tên dịch vụ, không gửi thuế DPH, không gửi thông tin khách. Tiệm cũng **không bắt buộc in hoá đơn** cho khách nữa, chỉ in khi khách xin.",
        },

        { t: "h2", id: "khoan-nao-phai-gui", text: "Khoản nào phải gửi, khoản nào không?" },
        {
          t: "p",
          text: "Luật gọi là “kontaktní platba”: khách trả khi gặp trực tiếp, ở tiệm hoặc ở nhà khách. Với tiệm làm đẹp, chia ra như sau:",
        },
        {
          t: "table",
          head: ["Khách trả bằng", "Có phải gửi EET?"],
          rows: [
            ["Tiền mặt tại tiệm (kể cả làm tại nhà khách)", "Có"],
            ["Quẹt thẻ trên máy POS ở tiệm", "Có"],
            ["Quét mã QR chuyển khoản ngay tại quầy", "Có"],
            ["Phiếu ăn (stravenky), phiếu quà, thẻ trả trước dùng tại tiệm", "Có"],
            ["Chuyển khoản từ nhà theo hoá đơn gửi qua email", "Không"],
            ["Trả trước online qua cổng thanh toán trên web", "Không"],
          ],
        },
        {
          t: "note",
          text: "Không có mức doanh thu tối thiểu: tiệm nhỏ hay lớn, có hay không đăng ký DPH, có khách trả tiền mặt hoặc quẹt thẻ là phải gửi. Ngoại lệ chính là chế độ **EET OFF** cho người đóng thuế khoán (paušální daň) bậc 1, xem bên dưới.",
        },

        { t: "h2", id: "ai-phai-gui", text: "Ai trong tiệm phải gửi?" },
        {
          t: "p",
          text: "Người phải gửi là **người nhận khoản tiền đó và khai thuế khoản đó**, tức là chủ IČO đứng tên doanh thu.",
        },
        {
          t: "ul",
          items: [
            "**Tiệm một chủ, thợ làm công:** chủ tiệm gửi toàn bộ doanh thu của tiệm bằng chứng chỉ của mình.",
            "**Thợ thuê bàn, có IČO riêng, tự thu tiền khách:** mỗi người là một người nộp thuế riêng, nên **tự gửi doanh thu của mình** bằng chứng chỉ của mình. Chủ tiệm không gửi thay được bằng IČO của chủ.",
            "**Công ty s.r.o.:** công ty gửi, không được chọn EET OFF.",
          ],
        },
        {
          t: "p",
          text: "Mô hình thuê bàn rất hay gặp ở tiệm nail người Việt. Mỗi thợ cần phần mềm gửi được EET bằng IČO của chính mình. SalonGo hỗ trợ nhiều IČO trong cùng một tiệm: chủ tiệm thêm IČO của thợ vào gói salon, hoá đơn đứng tên và IČO của thợ, EET gửi bằng chứng chỉ của thợ. Số IČO có sẵn trong từng gói xem ở [Bảng giá](/bang-gia).",
        },

        { t: "h2", id: "eet-off", text: "Ai được miễn? Chế độ EET OFF" },
        {
          t: "p",
          text: "Người kinh doanh cá thể (OSVČ) đóng **thuế khoán bậc 1** (1. pásmo paušální daně), có thu nhập tự doanh năm trước **không quá 1 triệu Kč**, được chọn **EET OFF**: không gửi EET, đổi lại mỗi tháng đóng thêm **1.400 Kč** vào khoản thuế khoán. Phải báo sở thuế **chậm nhất ngày 11.1.2027**, và đã chọn thì giữ nguyên cả năm.",
        },
        {
          t: "p",
          text: "Đóng thuế khoán thôi chưa đủ: chỉ ai **đăng ký EET OFF** mới được miễn. Cách tính có nên chọn hay không, xem bài [EET OFF: có nên trả thêm 1.400 Kč mỗi tháng?](/blog/eet-off-co-nen-chon).",
        },

        { t: "h2", id: "can-chuan-bi-gi", text: "Cần chuẩn bị gì trước 1.1.2027?" },
        {
          t: "ol",
          items: [
            "**Vào được DIS+** (hộp thư thuế điện tử) trên cổng MOJE daně. Nếu chưa từng dùng, kích hoạt có thể mất đến 48 giờ, nên làm sớm.",
            "**Bật EET** trong DIS+ (nút „AKTIVOVAT EET“) và **khai cơ sở kinh doanh** (evidenční jednotka), thường là địa chỉ tiệm.",
            "**Tạo chứng chỉ** (pokladní certifikát), miễn phí, có hạn 1 năm. Lưu file và mật khẩu cẩn thận.",
            "**Cài chứng chỉ vào phần mềm tính tiền** có EET 2.0, rồi tính tiền thử trước Tết.",
          ],
        },
        {
          t: "p",
          text: "Hướng dẫn từng bước: [Cách lấy chứng chỉ EET trên DIS+](/blog/cach-lay-chung-chi-eet-dis).",
        },

        { t: "h2", id: "khong-can-may", text: "Có phải mua máy tính tiền mới không?" },
        {
          t: "p",
          text: "Không. EET 2.0 chạy được trên máy tính, iPad hay điện thoại có Internet. Sở thuế có app miễn phí **MOJE eet** (mở từ 1.12.2026) cho tiệm rất nhỏ, ít giao dịch. Tiệm có lịch hẹn, nhiều thợ, cần tính lương thợ thì nên dùng phần mềm tính tiền gửi EET tự động, đỡ phải nhập hai lần.",
        },
        {
          t: "p",
          text: "Trong SalonGo, [EET 2.0](/eet-2-0) có sẵn trong mọi gói, không tính thêm tiền: tải chứng chỉ lên một lần, sau đó mỗi lần tính tiền app tự gửi.",
        },

        { t: "h2", id: "mat-mang", text: "Mất mạng thì sao?" },
        {
          t: "p",
          text: "Vẫn làm và thu tiền bình thường. Khi có mạng lại, các khoản chưa gửi phải được gửi bổ sung, **chậm nhất trong 48 giờ**. Phần mềm tốt sẽ tự giữ lại và tự gửi khi có mạng.",
        },

        { t: "h2", id: "phat", text: "Không gửi thì bị phạt bao nhiêu?" },
        {
          t: "p",
          text: "Luật cho phép phạt **đến 500.000 Kč** khi không gửi doanh thu hoặc cố tình làm khó việc gửi. Mức phạt do sở thuế quyết định theo mức độ vi phạm. Luật mới không còn quy định đóng cửa tiệm như EET cũ.",
        },
      ],
      faq: [
        {
          q: "Tháng 1/2027 có phải gửi EET chưa?",
          a: "Có. Nghĩa vụ bắt đầu từ 1.1.2027. Bộ Tài chính cho biết tháng 1 là tháng chạy thử: sẽ không kiểm tra và không phạt lỗi, nên dùng tháng này để chỉnh máy cho chạy ổn.",
        },
        {
          q: "Khách chuyển khoản qua mã QR ở quầy có phải gửi không?",
          a: "Có. Trả bằng QR ngay tại tiệm vẫn là thanh toán trực tiếp. Chỉ khoản khách tự chuyển từ xa theo hoá đơn mới không phải gửi.",
        },
        {
          q: "Có bắt buộc in hoá đơn cho khách không?",
          a: "Luật EET 2.0 không bắt buộc. Khách xin thì phải đưa hoá đơn (in hoặc gửi điện tử).",
        },
        {
          q: "Thợ thuê bàn có IČO riêng thì ai gửi EET?",
          a: "Thợ tự gửi doanh thu của mình, bằng chứng chỉ của chính thợ, nếu thợ là người thu tiền và khai thuế khoản đó.",
        },
      ],
    },

    cs: {
      slug: "eet-2-0-kadernictvi-nehtove-studio",
      title: "EET 2.0 pro kadeřnictví, nehtová studia a kosmetiku: kdo eviduje a jak se připravit",
      seoTitle: "EET 2.0 pro kadeřnictví a nehtová studia: kdo eviduje, jak se připravit",
      description:
        "Od 1. 1. 2027 evidují salony krásy tržby v EET 2.0. Které platby se evidují, kdo může zvolit EET OFF, co připravit v DIS+ a jak to funguje u nájmu křesla.",
      lead:
        "Od 1. ledna 2027 musí kadeřnictví, nehtová studia, kosmetické salony i lash studia evidovat každou platbu, kterou zákazník zaplatí osobně: v hotovosti, kartou na terminálu nebo QR kódem u pokladny. Převod na fakturu z domova se neeviduje. Potřebujete pokladní certifikát z DIS+ a pokladnu nebo aplikaci s EET 2.0. Leden 2027 je podle ministerstva financí pilotní: evidovat se už musí, ale kontroly ani pokuty nebudou.",
      body: [
        { t: "h2", id: "co-je-eet-2-0", text: "Co je EET 2.0" },
        {
          t: "p",
          text: "Elektronická evidence tržeb se vrací zákonem **č. 180/2026 Sb.** s účinností od **1. 1. 2027**, pro všechny obory najednou, bez postupných vln jako v letech 2016–2017.",
        },
        {
          t: "p",
          text: "Oproti původní EET se posílá jen **datum, čas a celková částka** tržby. Žádné položky, sazby DPH ani údaje o zákazníkovi. **Účtenku není povinné tisknout**, vydává se jen na žádost zákazníka, a odpadá i informační cedule.",
        },

        { t: "h2", id: "ktere-platby", text: "Které platby v salonu se evidují" },
        {
          t: "table",
          head: ["Zákazník platí", "Evidovat?"],
          rows: [
            ["Hotově v salonu nebo u zákazníka doma", "Ano"],
            ["Kartou na terminálu v salonu", "Ano"],
            ["QR platbou u pokladny", "Ano"],
            ["Stravenkami, dárkovou nebo předplacenou kartou na místě", "Ano"],
            ["Převodem na fakturu poslanou e-mailem", "Ne"],
            ["Předem online přes platební bránu", "Ne"],
          ],
        },
        {
          t: "note",
          text: "Zákon nemá žádný obratový limit a nezáleží na tom, zda jste plátce DPH. Jedinou výjimkou pro malé salony je dobrovolný režim **EET OFF** v 1. pásmu paušální daně.",
        },

        { t: "h2", id: "najem-kresla", text: "Kdo eviduje: majitel, nebo nájemce křesla?" },
        {
          t: "p",
          text: "Tržbu eviduje ten, komu plyne a kdo ji daní, tedy držitel IČO, na kterého je tržba vedena.",
        },
        {
          t: "ul",
          items: [
            "**Salon se zaměstnanci:** majitel eviduje všechny tržby salonu svým certifikátem.",
            "**Nájemce křesla nebo stolu s vlastním IČO, který si inkasuje sám:** je samostatný poplatník a **eviduje své tržby svým certifikátem**. Majitel salonu je za něj pod svým IČO evidovat nemůže.",
            "**s.r.o.:** eviduje společnost; EET OFF pro ni není.",
          ],
        },
        {
          t: "p",
          text: "SalonGo podporuje více IČO v jednom salonu: majitel přidá IČO nájemce do tarifu salonu, účtenky jsou na jméno a IČO nájemce a EET se odesílá jeho certifikátem. Kolik IČO který tarif obsahuje, najdete v [ceníku](/bang-gia).",
        },

        { t: "h2", id: "eet-off", text: "Kdo evidovat nemusí: EET OFF" },
        {
          t: "p",
          text: "OSVČ v **1. pásmu paušální daně** s příjmy ze samostatné činnosti za předchozí rok **do 1 000 000 Kč** si může zvolit **EET OFF**: tržby neeviduje a k měsíční paušální záloze platí přirážku **1 400 Kč**. Oznámení na rok 2027 je nutné podat **do 11. 1. 2027**, režim se během roku nemění.",
        },
        {
          t: "p",
          text: "Samotná paušální daň výjimkou není. Kdy se přirážka vyplatí: [EET OFF pro manikérky a kadeřnice](/blog/eet-off-prirazka-1400-vyplati-se).",
        },

        { t: "h2", id: "priprava", text: "Co udělat před 1. 1. 2027" },
        {
          t: "ol",
          items: [
            "**Přihlaste se do DIS+** na portálu MOJE daně. Kdo DIS+ ještě nepoužíval, počítejte s aktivací až 48 hodin.",
            "**Aktivujte EET** tlačítkem „AKTIVOVAT EET“ a **oznamte evidenční jednotku**, typicky provozovnu salonu.",
            "**Vygenerujte pokladní certifikát**: zdarma, platí 1 rok. Soubor a heslo si bezpečně uložte.",
            "**Nahrajte certifikát do pokladny** s podporou EET 2.0 a vyzkoušejte platbu ještě v prosinci.",
          ],
        },
        {
          t: "p",
          text: "Podrobný postup: [Pokladní certifikát v DIS+ krok za krokem](/blog/pokladni-certifikat-dis-postup).",
        },

        { t: "h2", id: "pokladna", text: "Potřebujete novou pokladnu?" },
        {
          t: "p",
          text: "Ne. EET 2.0 funguje na počítači, tabletu i mobilu s internetem. Finanční správa nabízí od 1. 12. 2026 bezplatnou aplikaci **MOJE eet** pro nejmenší podnikatele. Salon s rezervacemi, více pracovníky a výpočtem mezd ušetří práci rezervačním systémem, který tržbu odešle sám při placení.",
        },
        {
          t: "p",
          text: "V SalonGo je [EET 2.0](/eet-2-0) v každém tarifu bez příplatku: certifikát nahrajete jednou a každá platba se odešle automaticky.",
        },

        { t: "h2", id: "vypadek", text: "Co při výpadku internetu" },
        {
          t: "p",
          text: "Prodej pokračuje. Neodeslané tržby je nutné poslat dodatečně po obnovení spojení, **nejpozději do 48 hodin**. Dobrý pokladní systém si je podrží a odešle sám.",
        },

        { t: "h2", id: "pokuty", text: "Pokuty" },
        {
          t: "p",
          text: "Za neodeslání údajů o tržbě nebo maření evidence hrozí pokuta **až 500 000 Kč**; ukládá se ve správním řízení podle závažnosti. Uzavření provozovny nový zákon nezná.",
        },
      ],
      faq: [
        {
          q: "Musím evidovat už v lednu 2027?",
          a: "Ano, povinnost platí od 1. 1. 2027. Ministerstvo financí ohlásilo, že leden bude pilotní: kontroly ani sankce nebudou, takže je to čas na doladění pokladny.",
        },
        {
          q: "Eviduje se QR platba u pokladny?",
          a: "Ano. QR platba na místě je kontaktní platba. Neeviduje se jen převod, který zákazník pošle na dálku na základě faktury.",
        },
        {
          q: "Musím zákazníkovi tisknout účtenku?",
          a: "Zákon o evidenci tržeb tisk nevyžaduje. Pokud zákazník doklad chce, musíte ho vydat (papírově nebo elektronicky).",
        },
        {
          q: "Kdo eviduje tržby nájemce křesla s vlastním IČO?",
          a: "Nájemce sám, vlastním certifikátem, pokud tržbu přijímá a daní on.",
        },
      ],
    },
  },
};
