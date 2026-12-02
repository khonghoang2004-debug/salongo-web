import type { Post } from "./types";

export const certifikatDis: Post = {
  id: "certifikat-dis",
  published: "2026-12-02",
  versions: {
    vi: {
      slug: "cach-lay-chung-chi-eet-dis",
      title: "Cách lấy chứng chỉ EET 2.0 (pokladní certifikát) trên DIS+: từng bước cho chủ tiệm",
      seoTitle: "Cách lấy chứng chỉ EET 2.0 (pokladní certifikát) trên DIS+",
      description:
        "Hướng dẫn chủ tiệm nail, salon lấy chứng chỉ EET 2.0 trên DIS+: đăng nhập MOJE daně, bật EET, khai cơ sở, tạo chứng chỉ và cài vào phần mềm tính tiền.",
      lead:
        "Muốn gửi EET 2.0 thì phải có chứng chỉ (pokladní certifikát). Chứng chỉ miễn phí, tự tạo trên cổng thuế trong khoảng 10–15 phút, gồm 5 bước: đăng nhập DIS+ trên MOJE daně, bật EET, khai cơ sở kinh doanh, tạo chứng chỉ, rồi cài vào phần mềm tính tiền. Chứng chỉ có hạn 1 năm.",
      body: [
        { t: "h2", id: "truoc-khi-bat-dau", text: "Trước khi bắt đầu, cần có" },
        {
          t: "ul",
          items: [
            "**Cách đăng nhập cổng thuế**: Identita občana (ví dụ bankovní identita qua tài khoản ngân hàng Séc, hoặc thẻ cư trú có chip), tài khoản datová schránka, hoặc tên và mật khẩu sở thuế cấp.",
            "**IČO** và **địa chỉ tiệm** (nơi khách trả tiền).",
            "Máy tính để tải file chứng chỉ về và lưu lại.",
          ],
        },
        {
          t: "note",
          text: "Nhiều người Việt ở Séc đăng nhập dễ nhất bằng **bankovní identita**: chọn ngân hàng của mình (ví dụ ČSOB, Česká spořitelna, KB, Air Bank, Moneta…) rồi xác nhận trên app ngân hàng.",
        },

        { t: "h2", id: "buoc-1", text: "Bước 1: Đăng nhập DIS+ trên MOJE daně" },
        {
          t: "p",
          text: "Vào **mojedane.gov.cz**, chọn Online finanční úřad, đăng nhập vào **DIS+** (Daňová informační schránka plus). Nếu ô DIS+ cá nhân hiện màu đỏ là chưa kích hoạt: bấm „Aktivovat osobní DIS+“ và xác nhận. Lần đầu kích hoạt có thể mất đến 48 giờ.",
        },

        { t: "h2", id: "buoc-2", text: "Bước 2: Bật EET" },
        {
          t: "p",
          text: "Trong DIS+, bấm nút **„AKTIVOVAT EET“**. Sau đó sẽ hiện thêm mục **„Evidence tržeb“**, các bước sau đều làm trong mục này.",
        },

        { t: "h2", id: "buoc-3", text: "Bước 3: Khai cơ sở kinh doanh (evidenční jednotka)" },
        {
          t: "p",
          text: "Evidenční jednotka là nơi khách trả tiền. Với tiệm làm đẹp thường chỉ có một: **địa chỉ tiệm** (provozovna). Có hai tiệm thì khai hai. Thợ làm tại nhà khách, không có tiệm cố định, thì khai chính mình là nơi bán.",
        },
        {
          t: "p",
          text: "Ghi lại **mã cơ sở** mà hệ thống cấp: phần mềm tính tiền sẽ hỏi mã này. Sau này đổi địa chỉ hay đóng tiệm thì phải sửa trong DIS+ trong vòng 15 ngày.",
        },

        { t: "h2", id: "buoc-4", text: "Bước 4: Tạo chứng chỉ" },
        {
          t: "p",
          text: "Trong „Evidence tržeb“, vào phần **Pokladní certifikáty**. Hệ thống chuyển sang cổng **CA EET** để tạo chứng chỉ. Đặt **mật khẩu** cho chứng chỉ, tải file về máy.",
        },
        {
          t: "ul",
          items: [
            "Lưu file và mật khẩu ở chỗ an toàn. Ai có cả hai thì gửi được doanh thu dưới tên anh chị.",
            "Chứng chỉ **miễn phí** và **có hạn 1 năm**. Phần mềm có hỗ trợ thì tự gia hạn, không thì vào lại CA EET tạo chứng chỉ mới.",
          ],
        },

        { t: "h2", id: "buoc-5", text: "Bước 5: Cài chứng chỉ vào phần mềm tính tiền" },
        {
          t: "p",
          text: "Mỗi phần mềm làm một kiểu, nhưng thường cần 3 thứ: **file chứng chỉ**, **mật khẩu** và **mã cơ sở**. Trong SalonGo: vào **Cài đặt → EET**, chọn file, nhập mật khẩu và mã cơ sở. Tên và IČO app tự đọc từ chứng chỉ. Từ đó mỗi lần tính tiền, app tự gửi lên sở thuế và nhận mã xác nhận.",
        },
        {
          t: "p",
          text: "Làm xong thì **tính tiền thử một lần** trước 1.1.2027 để chắc chắn mọi thứ chạy.",
        },

        { t: "h2", id: "tho-thue-ban", text: "Thợ thuê bàn có IČO riêng" },
        {
          t: "p",
          text: "Mỗi thợ tự thu tiền và khai thuế riêng thì **tự làm 5 bước trên bằng IČO của mình**, có chứng chỉ riêng. Chủ tiệm có thể ngồi làm cùng, nhưng không dùng chứng chỉ của chủ cho thợ được. Xem thêm: [EET 2.0 cho tiệm nail, salon tóc](/blog/eet-2-0-tiem-nail-salon).",
        },

        { t: "h2", id: "ke-toan", text: "Nhờ kế toán làm thay được không?" },
        {
          t: "p",
          text: "Được, nếu kế toán đã được anh chị cấp quyền trong DIS+ và quyền đó bao gồm EET. Thiếu quyền thì người cấp quyền phải mở rộng thêm. Dù ai làm, file chứng chỉ và mật khẩu cuối cùng phải về tay chủ IČO.",
        },
      ],
      faq: [
        {
          q: "Lấy chứng chỉ EET có mất tiền không?",
          a: "Không. Chứng chỉ do sở thuế cấp miễn phí trên DIS+, có hạn 1 năm.",
        },
        {
          q: "Quên mật khẩu chứng chỉ thì sao?",
          a: "Vào lại DIS+ và tạo chứng chỉ mới, rồi tải lên phần mềm tính tiền thay cho cái cũ.",
        },
        {
          q: "Một tiệm cần mấy chứng chỉ?",
          a: "Mỗi người nộp thuế (mỗi IČO) cần chứng chỉ của mình. Tiệm một chủ thường chỉ cần một. Thợ thuê bàn có IČO riêng thì mỗi người một cái.",
        },
        {
          q: "Gặp khó khăn khi làm thì hỏi ai?",
          a: "Sở thuế có trang hỗ trợ eet.gov.cz. Khách SalonGo được đội hỗ trợ làm cùng qua điện thoại hoặc WhatsApp, bằng tiếng Việt hoặc tiếng Séc.",
        },
      ],
    },

    cs: {
      slug: "pokladni-certifikat-dis-postup",
      title: "Pokladní certifikát pro EET 2.0 v DIS+: postup krok za krokem pro salon",
      seoTitle: "Pokladní certifikát EET 2.0 v DIS+: postup krok za krokem",
      description:
        "Jak salon krásy získá pokladní certifikát pro EET 2.0: přihlášení do DIS+, aktivace EET, evidenční jednotka, certifikát z CA EET a jeho nahrání do pokladny.",
      lead:
        "Bez pokladního certifikátu EET 2.0 tržby neodešlete. Certifikát je zdarma a vygenerujete si ho sami za 10–15 minut v pěti krocích: přihlášení do DIS+ na portálu MOJE daně, aktivace EET, oznámení evidenční jednotky, vygenerování certifikátu a jeho nahrání do pokladny. Platí 1 rok.",
      body: [
        { t: "h2", id: "co-potrebujete", text: "Co budete potřebovat" },
        {
          t: "ul",
          items: [
            "**Přihlášení na portál MOJE daně**: Identita občana (bankovní identita, eObčanka), přístup do datové schránky nebo údaje přidělené finanční správou.",
            "**IČO** a **adresu provozovny**, kde zákazníci platí.",
            "Počítač, kam certifikát uložíte.",
          ],
        },

        { t: "h2", id: "krok-1", text: "1. Přihlášení do DIS+" },
        {
          t: "p",
          text: "Na **mojedane.gov.cz** zvolte Online finanční úřad a přihlaste se do **DIS+**. Pokud je osobní DIS+ označená červeně, klikněte na „Aktivovat osobní DIS+“. Aktivace může trvat až 48 hodin.",
        },

        { t: "h2", id: "krok-2", text: "2. Aktivace EET" },
        {
          t: "p",
          text: "V DIS+ klikněte na **„AKTIVOVAT EET“**. Zpřístupní se sekce **„Evidence tržeb“**, ve které uděláte zbytek.",
        },

        { t: "h2", id: "krok-3", text: "3. Evidenční jednotka" },
        {
          t: "p",
          text: "Evidenční jednotka je místo, kde přijímáte tržby. Salon má obvykle jednu: **provozovnu**. Dvě pobočky znamenají dvě jednotky. Kdo pracuje jen u zákazníků bez provozovny, oznámí jako jednotku sám sebe.",
        },
        {
          t: "p",
          text: "Poznamenejte si **označení evidenční jednotky**, pokladna ho bude chtít. Změny (nová adresa, zrušení) se oznamují do 15 dnů.",
        },

        { t: "h2", id: "krok-4", text: "4. Vygenerování pokladního certifikátu" },
        {
          t: "p",
          text: "V části **Pokladní certifikáty** vás DIS+ přesměruje na portál **CA EET**. Zvolte heslo k certifikátu a soubor stáhněte.",
        },
        {
          t: "ul",
          items: [
            "Soubor i heslo uložte bezpečně: kdo má obojí, může odesílat tržby vaším jménem.",
            "Certifikát je **zdarma** a platí **1 rok**. Pokladna s automatickou obnovou ho prodlouží sama, jinak vydáte nový na portálu CA EET.",
          ],
        },

        { t: "h2", id: "krok-5", text: "5. Nahrání do pokladny" },
        {
          t: "p",
          text: "Pokladny chtějí obvykle tři údaje: **soubor certifikátu**, **heslo** a **označení evidenční jednotky**. V SalonGo: **Nastavení → EET**, vyberete soubor, zadáte heslo a evidenční jednotku; jméno a IČO aplikace načte z certifikátu. Od té doby se každá platba odešle sama a vrátí se potvrzovací kód.",
        },
        {
          t: "p",
          text: "Před 1. 1. 2027 si **vyzkoušejte jednu platbu**.",
        },

        { t: "h2", id: "najemci", text: "Nájemci křesla s vlastním IČO" },
        {
          t: "p",
          text: "Kdo si tržby inkasuje a daní sám, projde **těch pět kroků pod svým IČO** a má vlastní certifikát. Certifikát majitele salonu za něj použít nelze. Více v článku [EET 2.0 pro kadeřnictví a nehtová studia](/blog/eet-2-0-kadernictvi-nehtove-studio).",
        },

        { t: "h2", id: "ucetni", text: "Může to udělat účetní?" },
        {
          t: "p",
          text: "Ano, pokud ji v DIS+ pověříte a oprávnění zahrnuje evidenci tržeb. Chybějící práva musí rozšířit pověřující osoba. Soubor certifikátu a heslo by ale měly zůstat u vás.",
        },
      ],
      faq: [
        {
          q: "Kolik stojí pokladní certifikát?",
          a: "Nic. Finanční správa ho vydává zdarma v DIS+, platí 1 rok.",
        },
        {
          q: "Zapomněl(a) jsem heslo k certifikátu.",
          a: "Vygenerujte v DIS+ nový certifikát a nahrajte ho do pokladny místo starého.",
        },
        {
          q: "Kolik certifikátů salon potřebuje?",
          a: "Každý poplatník (každé IČO) svůj. Salon s jedním majitelem obvykle jeden, každý nájemce křesla s vlastním IČO další.",
        },
      ],
    },
  },
};
