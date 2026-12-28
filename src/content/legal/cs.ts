import type { LegalPack } from "./types";
import { onlinePaymentsSalonSection, STRIPE_BOOKING_PAYMENTS_LINE } from "./online-payments";

/**
 * Právní dokumenty SalonGo – česká verze. Česká verze je závazná; ostatní jazyky jsou překlady.
 * Proměnné {email}, {phone}, {operator}, {app}, {site}, {price}, {pages} doplní LegalDocumentPage.
 */
export const cs: LegalPack = {
  ui: {
    operator: "Provozovatel",
    operatorName: "Jméno",
    legalForm: "Podnikatel – fyzická osoba zapsaná v živnostenském rejstříku; živnostenský úřad: Městský úřad Černošice.",
    ico: "IČO",
    address: "Sídlo",
    vatId: "DIČ",
    notVatPayer: "Není plátcem DPH",
    email: "E-mail",
    phone: "Telefon",
    effective: "Účinné od",
    otherDocs: "Další dokumenty",
    prevailing: "",
    readCzech: "",
  },
  docs: {
    terms: {
      title: "Obchodní podmínky",
      description:
        "Obchodní podmínky služby SalonGo: pro koho je služba, zkušební doba, ceny, platby, prodloužení, zrušení, odpovědnost a nahlašování obsahu.",
      sections: [
        {
          heading: "Shrnutí srozumitelně (závazné je znění článků níže)",
          body: [
            "Registrací nebo používáním SalonGo souhlasíte s těmito Podmínkami. Pokud nesouhlasíte, Službu nepoužívejte.",
            "SalonGo je softwarový nástroj, který pomáhá: rezervace, pokladna, účtenky, EET, mzdy, přehledy. Nenahrazuje účetní, daňového ani právního poradce.",
            "Za své podnikání v aplikaci odpovídáte vy (salon): za zadané údaje a ceny, evidenci tržeb (EET), daně, účetnictví, smlouvy s personálem, data a e-maily klientům i prodané poukazy.",
            "Příklad: když vyprší certifikát EET, zadáte chybné IČO nebo označení provozovny nebo zvolíte nesprávný druh platby, odpovídáte za chybnou evidenci i případnou pokutu vy. Sledujte stav odeslání EET v aplikaci a v nejasných případech se poraďte s účetní.",
            "SalonGo odpovídá za chyby, které samo způsobí, v rozsahu článku 15.",
          ],
        },
        {
          heading: "1. Úvodní ustanovení",
          body: [
            "Tyto obchodní podmínky (dále „Podmínky“) upravují užívání softwaru SalonGo – webové aplikace {app}, mobilních a desktopových aplikací a webu {site} (dále „Služba“).",
            "Pro pokladní program SalonGo Kasa (jednorázová licence pro počítač) platí samostatné Licenční podmínky SalonGo Kasa. Ustanovení těchto Podmínek o předplatném (zkušební doba, tarify, automatické prodloužení, omezení přístupu) se na Kasu nepoužijí.",
            "Službu provozuje {operator}, uvedený v rámečku Provozovatel výše (dále „Provozovatel“ nebo „SalonGo“).",
            "Součástí smlouvy jsou také Zpracovatelská smlouva (DPA), Zásady ochrany osobních údajů a aktuální ceník zobrazený v aplikaci. Pro objednávku webových stránek platí zvláštní Podmínky tvorby webových stránek.",
            "Kontaktní místo pro uživatele i pro orgány veřejné moci podle čl. 11 a 12 nařízení (EU) 2022/2065 (DSA) je e-mail {email}. Komunikujeme česky, vietnamsky a anglicky.",
          ],
        },
        {
          heading: "2. Pro koho je Služba",
          body: [
            "Služba je určena výhradně podnikatelům – provozovatelům salonů (fyzickým osobám podnikajícím i právnickým osobám), kteří ji používají v rámci své podnikatelské činnosti (dále „Salon“ nebo „Zákazník“).",
            "Registrací Zákazník potvrzuje, že jedná jako podnikatel a že je oprávněn jednat za Salon. Ustanovení na ochranu spotřebitele, včetně práva odstoupit od smlouvy do 14 dnů, se proto na smlouvu se Salonem nepoužijí.",
            "Majitel Salonu může vytvořit přístupy pro své zaměstnance. Za jejich jednání ve Službě odpovídá Salon.",
            "Klienti salonů mohou bezplatně využívat online rezervace a účet pro správu svých rezervací; pro ně platí článek 17.",
          ],
        },
        {
          heading: "3. Uzavření smlouvy",
          body: [
            "Smlouva vzniká dokončením registrace v aplikaci. Smlouva se uzavírá na dobu neurčitou; placené období se sjednává na jeden měsíc nebo na jeden či více let (podle nabídky v aplikaci, např. 1, 2 nebo 3 roky).",
            "Smlouva se uzavírá v češtině. Překlady Podmínek do jiných jazyků slouží pro informaci; při rozporu má přednost česká verze.",
            "Podmínky ve znění účinném ke dni uzavření smlouvy jsou trvale dostupné na {site}/cs/terms a Zákazník si je může uložit nebo vytisknout.",
            "Kliknutím na registraci Zákazník potvrzuje, že si přečetl Podmínky, DPA a Zásady ochrany osobních údajů a souhlasí s nimi. SalonGo uchovává čas souhlasu a verzi dokumentů.",
          ],
        },
        {
          heading: "4. Služba a její vývoj",
          body: [
            "Služba obsahuje zejména kalendář a online rezervace, evidenci klientů a služeb, pokladnu a doklady, výpočet mezd a spropitného, přehledy tržeb, správu poboček a připomínky klientům. Aktuální rozsah je popsán na webu a v aplikaci.",
            "Služba se poskytuje ve stavu, v jakém je („as is“) a podle aktuální dostupnosti. SalonGo Službu průběžně vyvíjí a může funkce měnit, nahrazovat nebo rušit, pokud tím podstatně nezhorší hlavní funkce, za které Zákazník platí.",
            "Funkce označené jako beta nebo zkušební mohou být kdykoli změněny nebo ukončeny.",
            "Služba je softwarový nástroj. Výpočty mezd, tržeb a dokladů vycházejí z údajů zadaných Salonem; Salon odpovídá za jejich kontrolu a za splnění svých daňových, účetních a pracovněprávních povinností.",
            "Informace, návody, články a tipy v aplikaci, na webu nebo od podpory (např. k EET, daním, DPH, poukazům) jsou obecné a informativní, nejsou daňovým, účetním ani právním poradenstvím. Ke svému konkrétnímu případu se Salon poradí s účetní nebo daňovým poradcem.",
            "Salon výsledky v aplikaci (účtenky, tržby, mzdy, stav EET) zkontroluje, než je použije pro daně, účetnictví nebo výplaty.",
          ],
        },
        {
          heading: "5. Zkušební doba",
          body: [
            "Každý nový Salon a každá nová pobočka získá bezplatnou zkušební dobu v délce zobrazené při registraci (nyní 14 dní) se všemi funkcemi, bez platební karty.",
            "Po skončení zkušební doby je pro další užívání nutné zaplatit tarif. Bez zaplacení může SalonGo přístup k funkcím omezit; data zůstávají uložena podle článku 14.",
            "SalonGo může délku a podmínky zkušební doby pro nové registrace kdykoli změnit. Již běžící zkušební dobu to nezkracuje.",
          ],
        },
        {
          heading: "6. Ceny a platby",
          body: [
            "Ceny tarifů jsou uvedeny v ceníku na webu a v aplikaci. Rozhodující je cena zobrazená v aplikaci v okamžiku platby. Uvedené ceny jsou konečné.",
            "Tarif se platí předem za zvolené období (měsíc, nebo jeden či více let; některé tarify se prodávají jen na rok), kartou přes platební bránu Stripe nebo jiným způsobem, který aplikace Salonu nabídne (např. bankovním převodem).",
            "Údaje o platební kartě zpracovává pouze Stripe; SalonGo je neukládá.",
            "Doklad o platbě je vystaven elektronicky a je dostupný v aplikaci nebo zaslán e-mailem.",
            "Placené období začíná okamžikem připsání platby. Při převodu se platba považuje za uhrazenou připsáním na účet SalonGo.",
          ],
        },
        onlinePaymentsSalonSection("cs"),
        {
          heading: "7. Automatické prodloužení a změna ceny",
          body: [
            "Pokud Zákazník zaplatil kartou s automatickým prodloužením, tarif se na konci období automaticky prodlouží o stejné období a platba se strhne ze stejné karty. Prodloužení lze kdykoli zrušit v aplikaci; zrušení platí od dalšího období.",
            "SalonGo může ceny tarifů měnit. Změnu oznámí Zákazníkovi e-mailem nebo v aplikaci nejméně 30 dní předem. Nová cena se použije až od nejbližšího dalšího placeného období. Pokud Zákazník se změnou nesouhlasí, může prodloužení zrušit; jinak platí nová cena.",
            "Při prodlení s platbou může SalonGo po předchozím upozornění a uplynutí 7 dní omezit přístup ke Službě, dokud není platba uhrazena. Zároveň má nárok na zákonný úrok z prodlení.",
          ],
        },
        {
          heading: "8. Zrušení a vrácení peněz",
          body: [
            "Zákazník může tarif kdykoli zrušit. Služba zůstává dostupná do konce zaplaceného období.",
            "Zaplacené období se nevrací ani poměrně nekrátí, a to ani při nevyužívání Služby, předčasném zrušení nebo přechodu na nižší tarif.",
            "SalonGo vrátí peníze nebo poskytne odpovídající prodloužení v těchto případech:",
            "- duplicitní platba nebo platba stržená omylem,",
            "- chybně účtovaná částka,",
            "- Služba byla z příčin na straně SalonGo nedostupná déle než 7 po sobě jdoucích dní; vrací se poměrná část za dobu nedostupnosti.",
            "Žádost se posílá na {email} do 30 dní od platby nebo od události, s uvedením Salonu, data a dokladu o platbě. Schválené vrácení se provede stejným platebním způsobem, zpravidla do 14 dní.",
            "Pokud Zákazník zahájí reklamaci platby u banky (chargeback) bez předchozího kontaktu se SalonGo, může SalonGo do vyřešení sporu pozastavit přístup.",
          ],
        },
        {
          heading: "9. Účet a zabezpečení",
          body: [
            "Zákazník uvádí pravdivé údaje, chrání přihlašovací údaje a neprodleně oznámí jejich zneužití.",
            "Majitel Salonu odpovídá za přidělování a odebírání přístupů zaměstnancům.",
            "SalonGo neodpovídá za škodu způsobenou sdílením hesla, nedostatečným zabezpečením zařízení Zákazníka nebo jednáním osob, kterým Zákazník přístup umožnil.",
          ],
        },
        {
          heading: "10. Zakázané užívání",
          body: [
            "Zákazník nesmí Službu používat zejména k:",
            "- porušování právních předpisů nebo práv třetích osob,",
            "- zasílání nevyžádaných obchodních sdělení bez souhlasu příjemců,",
            "- nahrávání nezákonného obsahu nebo obsahu porušujícího autorská práva,",
            "- útokům na Službu, skenování zranitelností, obcházení omezení, automatizovanému hromadnému stahování dat,",
            "- zpětnému inženýrství, kopírování nebo vytváření konkurenčního produktu ze Služby,",
            "- přeprodeji nebo poskytování Služby třetím osobám bez souhlasu SalonGo.",
          ],
        },
        {
          heading: "11. Obsah uživatelů a jeho nahlašování (DSA)",
          body: [
            "SalonGo uchovává obsah, který do Služby vloží Salony (např. názvy, fotografie, popisy služeb, veřejné rezervační stránky). Za tento obsah odpovídá Salon.",
            "SalonGo obsah předem nekontroluje. Může však odstranit nebo znepřístupnit obsah, pozastavit funkci nebo účet, pokud se dozví, že obsah je nezákonný nebo porušuje tyto Podmínky. O tom rozhoduje člověk, nikoli automatický systém.",
            "Kdokoli může nahlásit nezákonný obsah na {email} s předmětem „Nahlášení obsahu“. Oznámení má obsahovat: odkaz (URL) na obsah, vysvětlení, proč je nezákonný, jméno a e-mail oznamovatele a prohlášení, že údaje jsou podle jeho nejlepšího vědomí pravdivé.",
            "SalonGo oznámení vyřídí bez zbytečného odkladu a o výsledku informuje oznamovatele. Pokud obsah omezí, sdělí dotčenému Salonu důvody (čl. 17 DSA). Proti rozhodnutí se lze ohradit na stejném e-mailu; tím není dotčeno právo obrátit se na soud.",
          ],
        },
        {
          heading: "12. Data Salonu",
          body: [
            "Data, která Salon do Služby zadá (klienti, rezervace, služby, zaměstnanci, doklady), patří Salonu. SalonGo je zpracovává jako zpracovatel podle Zpracovatelské smlouvy (DPA), která je součástí této smlouvy.",
            "Salon je správcem osobních údajů svých klientů a zaměstnanců. Odpovídá za to, že má pro jejich zpracování právní titul, že klienty informuje, a že obchodní sdělení (SMS, e-mail) posílá jen s jejich souhlasem nebo za podmínek § 7 zákona č. 480/2004 Sb.",
            "Do poznámek nezadávejte údaje, které nejsou nutné. Údaje o zdraví (např. alergie) zadávejte jen tehdy, když je to pro službu nutné a klient s tím souhlasil.",
            "Salon si může data kdykoli exportovat. SalonGo doporučuje pravidelné zálohy důležitých údajů.",
            "SalonGo smí používat anonymizované a souhrnné údaje, ze kterých nelze identifikovat Salon ani osoby, ke zlepšování Služby a statistikám.",
          ],
        },
        {
          heading: "12a. EET 2.0 – evidence tržeb",
          body: [
            "Služba umožňuje Salonu evidovat tržby podle zákona č. 180/2026 Sb., o evidenci tržeb. Povinnost evidovat tržby má Salon jako poplatník; SalonGo je technický nástroj a údaje zpracovává pro Salon.",
            "Salon zadá údaje poplatníka a evidenční jednotky, nahraje pokladní certifikát s heslem, nebo zapne automatickou obnovu certifikátu přes rozhraní CA EET. Salon odpovídá za správnost těchto údajů, za platnost certifikátu a za rozhodnutí, které platby jsou evidovanou tržbou (např. druhy poukazů, platby převodem). Každé IČO používá vlastní certifikát.",
            "SalonGo ukládá certifikát a heslo šifrovaně (AES-256-GCM, šifrovací klíč je uložen odděleně od databáze), nikdy je nezobrazuje ani nevrací do aplikace a používá je jen k podpisu datových zpráv Salonu a k obnově certifikátu, pokud ji Salon zapne. Certifikát mohou nahrát, vyměnit a odebrat jen majitelé Salonu; každý takový krok se zapisuje do auditního záznamu. Po odebrání nebo výměně se klíčový materiál smaže.",
            "SalonGo odešle údaje o tržbě bezprostředně po platbě. Neodpoví-li správce daně v mezní době odezvy (nejméně 2 sekundy), prodej pokračuje a SalonGo údaje odešle znovu, aby byly zaslány nejpozději do 48 hodin od uskutečnění tržby (§ 20 zákona). Stejnou tržbu neodešle dvakrát. Stav odeslání a potvrzovací kód (POK) jsou vidět v aplikaci; na neodeslané tržby a končící certifikát aplikace upozorňuje.",
            "Tisk potvrzovacího kódu na účtence je volitelný; zákon jej ani tisk účtenky nevyžaduje. Vrácení a opravy se evidují jako záporná tržba (§ 8 zákona). Odeslané záznamy nelze ve Službě měnit ani mazat.",
            "SalonGo neodpovídá za nedostupnost systémů Finanční správy, za neplatný nebo zneplatněný certifikát ani za nesprávné údaje zadané Salonem. Pokud tržba z příčin na straně SalonGo nebyla odeslána včas, SalonGo to Salonu bez odkladu oznámí a poskytne součinnost při nápravě.",
            "Salon sleduje stav odeslání a upozornění v aplikaci a včas na ně reaguje (např. obnoví certifikát, opraví údaje). Pokuty, penále a jiné náklady, které Salonu uloží úřady kvůli nesprávným či neúplným údajům nebo proto, že Salon na upozornění nereagoval, nese Salon. Je-li příčinou chyba SalonGo, platí článek 15.",
          ],
        },
        {
          heading: "12b. Poukazy, věrnostní programy a kupóny",
          body: [
            "Dárkové poukazy, věrnostní karty, kupóny, členství a body vydává Salon svým klientům vlastním jménem. SalonGo je pouze eviduje.",
            "Podmínky poukazů a programů (hodnota nebo služba, platnost, převoditelnost, vrácení) stanoví Salon a odpovídá za ně vůči klientům, včetně daňového zacházení a evidence tržeb při prodeji a uplatnění poukazu.",
            "SalonGo vede zůstatky a historii pohybů a umožňuje jejich export. Salon by měl platnost a podmínky uvést na poukazu nebo při jeho prodeji.",
          ],
        },
        {
          heading: "12c. Export dat a přechod k jinému poskytovateli",
          body: [
            "Salon si může kdykoli bezplatně exportovat svá data v běžných strojově čitelných formátech (CSV, XLSX), zejména seznam klientů, tržby a doklady, záznamy EET, poukazy a jejich zůstatky a podklady ke mzdám. Data jednotlivého klienta lze exportovat pro vyřízení jeho žádosti podle GDPR. Data, pro která aplikace export nenabízí, předá SalonGo na žádost.",
            "Podle nařízení (EU) 2023/2854 (Data Act) může Salon požádat o přechod k jinému poskytovateli nebo do vlastní infrastruktury. Výpovědní doba pro tento účel je nejvýše 2 měsíce. Poté SalonGo během přechodného období nejvýše 30 dní předá exportovatelná data a metadata ve strukturovaném, běžně používaném a strojově čitelném formátu a zachová provoz Služby. Data zůstanou k vyzvednutí nejméně 30 dní; poté je SalonGo smaže podle článku 14.",
            "Za export ani za přechod k jinému poskytovateli SalonGo neúčtuje žádné poplatky.",
          ],
        },
        {
          heading: "13. Duševní vlastnictví",
          body: [
            "Software, design, texty, loga, šablony a další součásti Služby jsou chráněny právem duševního vlastnictví a patří SalonGo nebo jeho poskytovatelům.",
            "Zákazník získává po dobu trvání smlouvy nevýhradní, nepřevoditelnou a územně neomezenou licenci užívat Službu pro potřeby svého Salonu.",
            "Náměty a připomínky ke Službě může SalonGo volně využít bez nároku na odměnu.",
            "SalonGo může uvádět název Salonu v seznamu referencí. Zákazník může s tím kdykoli e-mailem nesouhlasit a SalonGo referenci odstraní.",
          ],
        },
        {
          heading: "14. Ukončení smlouvy a data po ukončení",
          body: [
            "Zákazník může smlouvu kdykoli ukončit zrušením tarifu a smazáním účtu v aplikaci nebo e-mailem.",
            "SalonGo může smlouvu vypovědět bez udání důvodu s výpovědní dobou 30 dní. V takovém případě vrátí poměrnou část již zaplaceného období.",
            "SalonGo může smlouvu ukončit nebo přístup pozastavit s okamžitou účinností, pokud Zákazník podstatně poruší Podmínky, zejména článek 10, neplatí ani po upozornění, nebo pokud to vyžaduje právní předpis či orgán veřejné moci.",
            "Po ukončení smlouvy nebo po 90 dnech bez zaplaceného tarifu může Zákazník po dobu 30 dní požádat o export dat. Poté SalonGo data bez zbytečného odkladu smaže, nejpozději do 60 dní; ze záloh jsou odstraněna nejpozději do 90 dalších dní. Doklady a údaje, které musí SalonGo uchovávat podle zákona, se uchovávají po zákonnou dobu.",
          ],
        },
        {
          heading: "15. Dostupnost a odpovědnost",
          body: [
            "SalonGo usiluje o nepřetržitý provoz, ale nezaručuje, že Služba bude bez přerušení a bez chyb. Plánovanou údržbu oznamuje předem, pokud je to možné.",
            "SalonGo neodpovídá za ušlý zisk, ztrátu tržeb, nepřímé a následné škody, za škody způsobené nesprávnými údaji zadanými Zákazníkem, výpadky internetu, zařízení Zákazníka nebo služeb třetích stran (např. platební brány, operátorů, obchodů s aplikacemi), ani za události mimo jeho kontrolu.",
            "Celková odpovědnost SalonGo za škodu z této smlouvy je omezena na částku, kterou Zákazník zaplatil SalonGo za posledních 12 měsíců před událostí, nejvýše však na 10 000 Kč.",
            "Omezení podle tohoto článku se nepoužijí na škodu způsobenou úmyslně nebo z hrubé nedbalosti, na újmu na přirozených právech člověka ani v jiných případech, kdy zákon omezení nepřipouští (§ 2898 občanského zákoníku).",
            "Zákazník nahradí SalonGo škodu a náklady, které SalonGo vzniknou z nároků třetích osob (např. klientů nebo zaměstnanců Salonu) v důsledku porušení právních předpisů nebo těchto Podmínek Zákazníkem.",
            "SalonGo je softwarový nástroj. Vztah mezi provozovatelem salonu a pracovníky (pracovní poměr, smlouvy o poskytování služeb, pracovníci s vlastním IČO působící v salonu) a veškeré daňové, pojistné, evidenční (EET) a účetní povinnosti z něj vyplývající určují a nesou výhradně provozovatel salonu a pracovníci. SalonGo neposuzuje, zda je takové uspořádání v souladu se zákonem (např. riziko švarcsystému), a nenese za něj odpovědnost.",
          ],
        },
        {
          heading: "16. Změna Podmínek",
          body: [
            "SalonGo může tyto Podmínky přiměřeně měnit, zejména kvůli změně právních předpisů, rozšíření Služby, bezpečnosti nebo obchodní politiky.",
            "Změnu oznámí Zákazníkovi e-mailem nebo v aplikaci nejméně 30 dní před účinností. Zákazník má právo změnu odmítnout a smlouvu z tohoto důvodu vypovědět s účinností ke dni účinnosti změny; pak mu bude vrácena poměrná část zaplaceného období. Pokud změnu neodmítne, platí, že ji přijal.",
            "Změny, které jsou pouze ve prospěch Zákazníka nebo které vyžaduje zákon, mohou nabýt účinnosti dříve.",
          ],
        },
        {
          heading: "17. Klienti salonů (online rezervace)",
          body: [
            "Klient salonu může zdarma vytvořit rezervaci a účet pro správu rezervací. Smlouvu o službě (např. manikúra, střih) uzavírá klient přímo se Salonem; SalonGo není její stranou a neodpovídá za kvalitu, cenu ani storno podmínky Salonu.",
            "Klient může účet kdykoli zrušit. SalonGo může účet zrušit při zneužití (např. falešné rezervace).",
            "Je-li klient spotřebitelem, má právo na mimosoudní řešení sporu u České obchodní inspekce (www.coi.cz). Tím není dotčeno právo obrátit se na soud.",
          ],
        },
        {
          heading: "18. Závěrečná ustanovení",
          body: [
            "Smlouva se řídí právem České republiky, zejména zákonem č. 89/2012 Sb., občanský zákoník.",
            "Spory mezi SalonGo a Zákazníkem rozhoduje věcně příslušný soud podle místa podnikání Provozovatele.",
            "Strany na sebe přebírají nebezpečí změny okolností (§ 1765 odst. 2 občanského zákoníku). Mezi podnikateli se nepoužijí § 1799 a § 1800 občanského zákoníku o smlouvách uzavíraných adhezním způsobem.",
            "Promlčecí lhůta pro nároky Zákazníka vůči SalonGo činí 1 rok, pokud zákon nestanoví jinak.",
            "Komunikace probíhá elektronicky (e-mail, aplikace). Je-li některé ustanovení neplatné, ostatní ustanovení zůstávají v platnosti.",
          ],
        },
      ],
    },

    privacy: {
      title: "Zásady ochrany osobních údajů",
      description:
        "Jak SalonGo zpracovává osobní údaje návštěvníků webu, salonů, jejich zaměstnanců a klientů: účely, právní základy, doby uložení, příjemci a vaše práva podle GDPR.",
      sections: [
        {
          heading: "1. Kdo je správce",
          body: [
            "Správcem osobních údajů je Provozovatel uvedený v rámečku výše. Ve věcech osobních údajů nás kontaktujte na {email} s předmětem „GDPR“.",
            "Pověřence pro ochranu osobních údajů nemáme jmenovaného, protože to pro nás zákon nevyžaduje.",
          ],
        },
        {
          heading: "2. Kdy jsme správce a kdy zpracovatel",
          body: [
            "Jsme správcem údajů návštěvníků webu, uživatelů účtů salonů (majitelů a zaměstnanců) v rozsahu správy účtu a fakturace, a klientů, kteří si vytvoří účet pro správu rezervací.",
            "Údaje, které salon do aplikace zadává o svých klientech a zaměstnancích (jména, telefony, rezervace, poznámky, mzdy), zpracováváme jako zpracovatel pro salon. Správcem je salon. S dotazy a žádostmi k těmto údajům se obracejte především na svůj salon; jeho žádosti vyřizujeme podle Zpracovatelské smlouvy (DPA).",
          ],
        },
        {
          heading: "3. Jaké údaje, proč a jak dlouho",
          body: [
            "Návštěvníci webu {site}:",
            "- technické záznamy serveru (IP adresa, prohlížeč, čas, navštívená stránka) – zabezpečení a provoz webu – oprávněný zájem – nejvýše 30 dní,",
            "- cookie s volbou jazyka – viz Zásady cookies.",
            "Kontaktujete-li nás (e-mail, telefon, WhatsApp, Facebook, Instagram):",
            "- jméno, kontakt, obsah zprávy – vyřízení dotazu a jednání o smlouvě – oprávněný zájem a kroky před uzavřením smlouvy – 3 roky od poslední komunikace.",
            "Účet salonu (majitel a zaměstnanci):",
            "- jméno, e-mail, telefon, název a adresa salonu, IČO, role a přihlašovací údaje (heslo ukládáme jen zašifrované) – poskytování Služby – plnění smlouvy – po dobu trvání účtu a 30 dní poté,",
            "- tarif, platby, doklady – plnění smlouvy a zákonné povinnosti v účetnictví a daních – 10 let,",
            "- servisní e-maily a oznámení (např. ověření účtu, konec zkušební doby, změna podmínek) – plnění smlouvy,",
            "- novinky o SalonGo a podobných službách na e-mail zákazníků – oprávněný zájem podle § 7 odst. 3 zákona č. 480/2004 Sb. – do odhlášení; odhlásit se můžete v každém e-mailu nebo na {email},",
            "- požadavky na podporu – vyřízení požadavku – oprávněný zájem – 3 roky.",
            "Klienti salonů s účtem pro rezervace:",
            "- jméno, e-mail, telefon, rezervace a členství u salonů – správa účtu a rezervací – plnění smlouvy – do zrušení účtu; rezervace samotné uchovává salon jako správce.",
            "Aplikace a zabezpečení:",
            "- identifikátor zařízení pro oznámení (push), verze aplikace, chybová hlášení, bezpečnostní záznamy – provoz, zabezpečení a oprava chyb – oprávněný zájem a plnění smlouvy – záznamy nejvýše 90 dní, déle jen při řešení incidentu.",
            "Nákup SalonGo Kasa, objednávka hostingu nebo webu:",
            "- jméno nebo firma, IČO, e-mail, fakturační adresa a údaje o platbě (údaje o kartě zpracovává jen Stripe) – uzavření a plnění smlouvy, vydání aktivačního kódu a dokladu – plnění smlouvy a zákonná povinnost (účetnictví) – doklady 10 let, ostatní po dobu smlouvy a 3 roky poté,",
            "- zadané IČO dohledáváme ve veřejném registru ARES, aby se doplnil název a adresa.",
            "Aktivace SalonGo Kasa:",
            "- aktivační kód, otisk (hash) identifikátoru počítače, označení počítače, verze aplikace a operační systém, čas aktivace – ověření licence a přenos na nový počítač – plnění smlouvy – po dobu trvání licence. Data, která kupující vede v Kase (doklady, klienti, zaměstnanci), zůstávají v jeho počítači.",
            "Uvedení údajů pro účet a platby je nutné k uzavření smlouvy; bez nich nelze Službu poskytovat. Ostatní údaje jsou dobrovolné.",
          ],
        },
        {
          heading: "4. Komu údaje předáváme",
          body: [
            "Údaje neprodáváme a nepronajímáme. Předáváme je jen v nezbytném rozsahu těmto dodavatelům, kteří je pro nás zpracovávají:",
            "Web {site}:",
            "- Vercel Inc. (USA) – hosting webu, servery v EU (region Frankfurt),",
            "- GitHub Inc. (USA) – stahování desktopové aplikace (tlačítko ke stažení přesměruje na GitHub).",
            "- Stripe Payments Europe, Ltd. (Irsko) – platby kartou za SalonGo Kasa a hosting přímo na webu (platební formulář Stripe); údaje o kartě získává jen Stripe,",
            "- Ministerstvo financí ČR (ARES) – dohledání IČO zadaného v objednávce (předáváme jen IČO).",
            "Web nemá vlastní databázi. Údaje z objednávek Kasy a hostingu jsou uloženy u Stripe a v systému licencí aplikace SalonGo (servery v EU).",
            "Aplikace SalonGo ({app}, mobilní a desktopová aplikace): platí zásady ochrany osobních údajů aplikace na {app}/legal/privacy včetně aktuálního seznamu zpracovatelů (např. Vercel Inc. – hosting, Stripe Payments Europe Ltd. – platby kartou za tarify SalonGo a online platby zákazníků salonu při rezervaci, Resend – odesílání e-mailů).",
            "Dále účetním a daňovým poradcům, právním zástupcům a orgánům veřejné moci, pokud to ukládá zákon.",
            "Pokud nás kontaktujete přes WhatsApp, Facebook nebo Instagram, je společnost Meta pro tyto služby samostatným správcem podle svých podmínek.",
          ],
        },
        {
          heading: "5. Předání mimo EU",
          body: [
            "Někteří dodavatelé sídlí v USA. Předání probíhá na základě rozhodnutí Evropské komise o odpovídající ochraně (EU-US Data Privacy Framework), pokud je dodavatel certifikován, jinak na základě standardních smluvních doložek EU.",
          ],
        },
        {
          heading: "6. Vaše práva",
          body: [
            "Máte právo na přístup k údajům, opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku proti zpracování na základě oprávněného zájmu, včetně námitky proti zasílání novinek (té vždy vyhovíme). Udělený souhlas můžete kdykoli odvolat.",
            "Žádost pošlete na {email}. Odpovíme do 1 měsíce; ve složitých případech můžeme lhůtu prodloužit o další 2 měsíce a dáme vám vědět. Můžeme ověřit vaši totožnost.",
            "Máte právo podat stížnost u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, www.uoou.gov.cz, nebo u úřadu ve státě EU, kde žijete či pracujete.",
          ],
        },
        {
          heading: "7. Zabezpečení",
          body: [
            "Používáme šifrované spojení (HTTPS), šifrované ukládání hesel, oddělení dat jednotlivých salonů, řízení přístupů podle rolí a zálohy. K údajům mají přístup jen osoby, které je potřebují a jsou vázány mlčenlivostí.",
            "Při porušení zabezpečení postupujeme podle čl. 33 a 34 GDPR.",
          ],
        },
        {
          heading: "8. Další informace",
          body: [
            "Nepoužíváme automatizované rozhodování ani profilování s právními účinky.",
            "Služba není určena osobám mladším 15 let.",
            "Tyto zásady můžeme aktualizovat. Aktuální znění je vždy na {site}/cs/privacy; o podstatných změnách informujeme uživatele účtů e-mailem nebo v aplikaci.",
          ],
        },
      ],
    },

    cookies: {
      title: "Zásady cookies",
      description: "Jaké cookies a podobné technologie používá web a aplikace SalonGo. Nepoužíváme reklamní ani analytické cookies.",
      sections: [
        {
          heading: "1. Co jsou cookies",
          body: [
            "Cookies jsou malé soubory, které web ukládá do vašeho prohlížeče. Podobně funguje i místní úložiště prohlížeče (local storage).",
          ],
        },
        {
          heading: "2. Co používáme na webu {site}",
          body: [
            "- NEXT_LOCALE – zapamatuje zvolený jazyk webu – nezbytná – do zavření prohlížeče nebo nejvýše 1 rok.",
            "- cookies Stripe (např. __stripe_mid, __stripe_sid) – jen na platebních stránkách Kasy a hostingu, kde se načítá platební formulář Stripe; zabezpečení platby a prevence podvodů – nezbytné pro platbu, kterou si vyžádáte – nejvýše 1 rok.",
            "Web nepoužívá analytické, reklamní ani sledovací cookies a ostatní stránky nenačítají obsah třetích stran, který by cookies nastavoval. Nezbytné cookies lze podle § 89 odst. 3 zákona č. 127/2005 Sb. používat bez souhlasu, proto lištu se souhlasem nezobrazujeme.",
            "Odkazy na Facebook, Instagram a WhatsApp jsou obyčejné odkazy. Cookies těchto služeb se nastaví až po jejich otevření a řídí se jejich pravidly.",
          ],
        },
        {
          heading: "3. Co používáme v aplikaci {app}",
          body: [
            "- cookies přihlášení a zabezpečení (relace, ochrana proti CSRF) – nezbytné – po dobu přihlášení,",
            "- místní úložiště pro jazyk, vzhled a nastavení zobrazení – nezbytné pro funkci, kterou si vyžádáte.",
          ],
        },
        {
          heading: "4. Změny",
          body: [
            "Pokud v budoucnu zavedeme analytické nebo marketingové cookies, spustíme je jen s vaším předchozím souhlasem přes lištu, kde bude volba „Odmítnout“ stejně snadná jako „Přijmout“, a tyto zásady aktualizujeme.",
            "Cookies můžete kdykoli smazat nebo zablokovat v nastavení prohlížeče. Bez nezbytných cookies nemusí přihlášení fungovat.",
          ],
        },
      ],
    },

    dpa: {
      title: "Zpracovatelská smlouva (DPA)",
      description:
        "Smlouva o zpracování osobních údajů podle čl. 28 GDPR mezi salonem (správcem) a SalonGo (zpracovatelem): rozsah, povinnosti, subdodavatelé, incidenty, výmaz.",
      sections: [
        {
          heading: "1. Strany a uzavření",
          body: [
            "Tato smlouva o zpracování osobních údajů (dále „DPA“) se uzavírá mezi Salonem jako správcem a Provozovatelem SalonGo jako zpracovatelem podle čl. 28 nařízení (EU) 2016/679 (GDPR).",
            "DPA je součástí Obchodních podmínek a je uzavřena registrací Salonu ve Službě. Platí po dobu užívání Služby a do výmazu dat podle článku 10.",
          ],
        },
        {
          heading: "2. Předmět, povaha a účel",
          body: [
            "Zpracovatel uchovává a zpracovává osobní údaje, které Salon do Služby vloží, za účelem poskytování Služby: kalendáře a rezervací, evidence klientů, pokladny a dokladů, výpočtu mezd, přehledů, zasílání připomínek a zpráv klientům na pokyn Salonu, zálohování a podpory.",
          ],
        },
        {
          heading: "3. Kategorie subjektů a údajů",
          body: [
            "Subjekty údajů: klienti Salonu, zaměstnanci a spolupracovníci Salonu.",
            "Údaje: jméno, telefon, e-mail, datum narození, historie rezervací a služeb, platby a doklady, poznámky, fotografie, údaje o věrnostních programech; u zaměstnanců také role, tržby, provize, mzdy a spropitné.",
            "Zvláštní kategorie (např. údaje o zdraví jako alergie) jen tehdy, když je Salon zadá. Salon odpovídá za to, že má pro ně právní titul podle čl. 9 GDPR.",
            "Pro evidenci tržeb (EET 2.0): pokladní certifikát poplatníka a heslo k němu, DIČ, označení evidenční jednotky, údaje o evidovaných tržbách a potvrzovací kódy. Certifikát se ukládá šifrovaně a používá se jen k evidenci tržeb Salonu.",
          ],
        },
        {
          heading: "4. Pokyny správce",
          body: [
            "Zpracovatel zpracovává údaje jen na doložené pokyny Salonu. Pokynem je tato DPA, Obchodní podmínky a nastavení a úkony, které Salon ve Službě provede.",
            "Pokud by pokyn podle názoru Zpracovatele porušoval právní předpisy, Zpracovatel na to Salon upozorní.",
            "Zpracovatel nepoužije údaje pro vlastní účely; může však vytvářet anonymizované souhrnné statistiky, které nejsou osobními údaji.",
          ],
        },
        {
          heading: "5. Mlčenlivost a zabezpečení",
          body: [
            "Osoby oprávněné zpracovávat údaje jsou vázány mlčenlivostí.",
            "Zpracovatel přijímá technická a organizační opatření podle čl. 32 GDPR, zejména: šifrovaný přenos (HTTPS/TLS), šifrovaná hesla, logické oddělení dat salonů, řízení přístupů podle rolí, minimální přístup provozních osob, pravidelné zálohy, záznamy o přístupech a průběžné aktualizace softwaru.",
          ],
        },
        {
          heading: "6. Subdodavatelé (další zpracovatelé)",
          body: [
            "Salon uděluje obecný souhlas se zapojením dalších zpracovatelů. Aktuální seznam:",
            "- Vercel Inc. (USA) – hosting,",
            "- Neon Inc. – databáze (AWS, Frankfurt),",
            "- Resend (Plus Five Five Inc.) – e-mailové zprávy klientům a uživatelům,",
            "- Google Ireland Ltd. / Firebase Cloud Messaging – push oznámení,",
            "- Functional Software Inc. (Sentry) – hlášení chyb,",
            STRIPE_BOOKING_PAYMENTS_LINE.cs,
            "- Upstash, Inc. – Redis pro omezení pokusů a krátkodobou mezipaměť (EU, Frankfurt),",
            "- Apple Inc. – Apple Push Notification service, push oznámení na iPhone a iPad,",
            "- Cloudflare, Inc. – ochrana veřejného rezervačního formuláře proti botům (Turnstile),",
            "- Google LLC (Google Wallet) a Apple Inc. (Apple Wallet) – jen pokud si klient věrnostní kartu sám přidá do peněženky v telefonu,",
            "- GitHub, Inc. – uložení šifrovaných záloh databáze (šifrováno před odesláním, klíč GitHub nemá).",
            "Aktuální seznam zpracovatelů aplikace je také v zásadách ochrany osobních údajů aplikace: {app}/legal/privacy.",
            "O plánovaném přidání nebo výměně dalšího zpracovatele informuje Zpracovatel Salon e-mailem nebo v aplikaci nejméně 14 dní předem. Salon může z oprávněných důvodů vznést námitku; pokud se strany nedohodnou, může Salon smlouvu vypovědět a obdrží poměrnou část zaplaceného období.",
            "Zpracovatel ukládá dalším zpracovatelům stejné povinnosti ochrany údajů a odpovídá za jejich plnění.",
            "Předání mimo EU probíhá jen na základě rozhodnutí o odpovídající ochraně (např. EU-US Data Privacy Framework) nebo standardních smluvních doložek.",
          ],
        },
        {
          heading: "7. Součinnost při právech subjektů",
          body: [
            "Služba umožňuje Salonu údaje vyhledat, opravit, exportovat a smazat. Pokud Salon nemůže žádost subjektu vyřídit sám, Zpracovatel mu na žádost poskytne přiměřenou součinnost.",
            "Obdrží-li Zpracovatel žádost subjektu přímo, předá ji Salonu a sám ji nevyřizuje, pokud ho k tomu Salon nepověří.",
          ],
        },
        {
          heading: "8. Porušení zabezpečení",
          body: [
            "Zpracovatel oznámí Salonu porušení zabezpečení osobních údajů bez zbytečného odkladu, nejpozději do 48 hodin od zjištění, a poskytne dostupné informace podle čl. 33 odst. 3 GDPR, aby mohl Salon splnit svou ohlašovací povinnost.",
          ],
        },
        {
          heading: "9. Další součinnost a kontrola",
          body: [
            "Zpracovatel poskytne Salonu přiměřenou součinnost při posouzení vlivu (DPIA) a předchozí konzultaci s dozorovým úřadem.",
            "Zpracovatel poskytne informace potřebné k doložení plnění této DPA. Kontrolu (audit) lze provést po písemném oznámení nejméně 30 dní předem, nejvýše jednou ročně, v pracovní době, bez narušení provozu a bez přístupu k datům jiných salonů; náklady nese Salon, pokud kontrola neodhalí podstatné porušení.",
            "Omezení předchozího oznámení a četnosti kontroly neplatí, pokud kontrolu nařídí dozorový úřad nebo jiný orgán veřejné moci, nebo pokud došlo k porušení zabezpečení osobních údajů Salonu; kontrolu lze pak provést v nezbytném rozsahu bez zbytečného odkladu.",
          ],
        },
        {
          heading: "10. Ukončení: vrácení a výmaz",
          body: [
            "Po ukončení smlouvy může Salon do 30 dní exportovat data nebo požádat o jejich předání v běžném strojově čitelném formátu. Poté Zpracovatel údaje smaže; ze záloh budou odstraněny nejpozději do 90 dalších dní, ledaže právní předpis vyžaduje jejich uchování.",
            "Salon si zvolí, zda data chce vrátit (export), nebo smazat. Vyžaduje-li uchování právní předpis (např. záznamy o evidovaných tržbách nebo účetní doklady), Zpracovatel je uchová jen po zákonnou dobu a jen pro tento účel. Pro přechod k jinému poskytovateli platí článek 12c Obchodních podmínek.",
          ],
        },
        {
          heading: "11. Odpovědnost a rozhodné právo",
          body: [
            "Odpovědnost stran se řídí čl. 82 GDPR a Obchodními podmínkami.",
            "Tato DPA se řídí právem České republiky. Při rozporu s Obchodními podmínkami má v otázkách ochrany osobních údajů přednost tato DPA.",
          ],
        },
      ],
    },

    websiteTerms: {
      title: "Podmínky tvorby a hostingu webových stránek",
      description:
        "Podmínky tvorby webových stránek (od {price}, až {pages} stránek) a hostingu: rozsah, platba, termíny, úpravy, převzetí, práva k webu, doména, obnovování a ukončení hostingu.",
      sections: [
        {
          heading: "1. O co jde",
          body: [
            "Tyto podmínky upravují smlouvu o dílo, kterou uzavírá Provozovatel SalonGo (zhotovitel) se salonem (objednatel) na vytvoření webových stránek salonu. Doplňkově platí Obchodní podmínky SalonGo.",
            "Služba je určena podnikatelům. Objednáním objednatel potvrzuje, že objednává v rámci své podnikatelské činnosti; ustanovení na ochranu spotřebitele se proto nepoužijí.",
          ],
        },
        {
          heading: "2. Objednávka a uzavření smlouvy",
          body: [
            "Objednávku lze poslat telefonem, e-mailem, přes Facebook, Instagram nebo WhatsApp.",
            "Smlouva vzniká, když SalonGo písemně (e-mailem nebo zprávou) potvrdí objednávku se zvolenou šablonou, rozsahem a cenou.",
          ],
        },
        {
          heading: "3. Rozsah díla",
          body: [
            "V ceně je:",
            "- web o nejvýše {pages} stránkách (např. úvod, služby a ceník, o nás, galerie, kontakt) podle zvolené šablony nebo vlastního nápadu objednatele,",
            "- přizpůsobení textů, fotografií, barev a údajů salonu dodaných objednatelem,",
            "- zobrazení na počítači i telefonu,",
            "- tlačítko na online rezervaci SalonGo, pokud ji salon má zapnutou,",
            "- dvě kola úprav po předání návrhu.",
            "V ceně není: psaní textů a překlady nad rámec drobných úprav, focení a nákup fotografií, doména, hosting, e-shop, napojení na jiné systémy, garance pozic ve vyhledávačích a pozdější průběžné změny. Tyto práce lze objednat zvlášť podle dohody.",
          ],
        },
        {
          heading: "4. Cena a platba",
          body: [
            "Cena je od {price} jednorázově za tvorbu webu. Konečnou cenu sdělíme a odsouhlasíme před zahájením práce.",
            "Cena se platí předem, po potvrzení objednávky, způsobem uvedeným v potvrzení. Práce začnou po připsání platby a doručení podkladů.",
            "Hosting, doménu a správu webu nabízí SalonGo v tarifech podle článků 11 a 12.",
          ],
        },
        {
          heading: "5. Podklady a termín",
          body: [
            "Objednatel dodá název, kontakty, služby a ceny, texty, logo a fotografie. Odpovídá za jejich správnost a za to, že má právo je použít (autorská práva, ochranné známky, souhlas osob na fotografiích).",
            "Návrh webu SalonGo předá zpravidla do 14 pracovních dní od platby a dodání všech podkladů. Termín se prodlužuje o dobu, po kterou objednatel nedodá podklady nebo připomínky.",
            "Pokud objednatel nedodá podklady ani po upozornění do 60 dní od objednávky, může SalonGo smlouvu ukončit; zaplacená cena se vrací po odečtení již provedené práce, nejvýše 50 % ceny.",
            "SalonGo může odmítnout zveřejnit obsah, který je nezákonný nebo porušuje práva třetích osob.",
          ],
        },
        {
          heading: "6. Úpravy a převzetí",
          body: [
            "Objednatel pošle připomínky k návrhu najednou, v každém kole úprav. Další kola nebo změny zadání po schválení se účtují podle dohody.",
            "Dílo je předáno zasláním odkazu na hotový web. Neoznámí-li objednatel do 7 dní písemně konkrétní vady, platí, že dílo převzal bez výhrad. Drobné vady, které nebrání užívání, nejsou důvodem k odmítnutí převzetí; SalonGo je opraví v přiměřené lhůtě.",
          ],
        },
        {
          heading: "7. Záruka a odpovědnost",
          body: [
            "Chyby webu (např. nefunkční odkaz, špatné zobrazení), které objednatel oznámí do 30 dní od předání, SalonGo opraví zdarma.",
            "SalonGo neodpovídá za obsah dodaný objednatelem, za výsledky ve vyhledávačích, za tržby salonu ani za výpadky domény a hostingu třetích stran.",
            "Celková odpovědnost SalonGo z této smlouvy je omezena na zaplacenou cenu díla. Omezení se nepoužije na škodu způsobenou úmyslně nebo z hrubé nedbalosti.",
            "Objednatel nahradí SalonGo škodu z nároků třetích osob kvůli podkladům, které dodal.",
          ],
        },
        {
          heading: "8. Práva k webu",
          body: [
            "Po úplném zaplacení získá objednatel nevýhradní, časově neomezenou licenci užívat hotový web pro propagaci svého salonu, včetně textů a fotografií, které dodal.",
            "Šablony, design, zdrojový kód a obecné prvky zůstávají majetkem SalonGo; objednatel je nesmí dále prodávat ani použít pro jiné weby. Předání zdrojového kódu lze sjednat zvlášť za úplatu.",
            "SalonGo smí web uvádět ve svých referencích a ukázkách. Objednatel s tím může kdykoli e-mailem nesouhlasit.",
          ],
        },
        {
          heading: "9. Odstoupení před dokončením",
          body: [
            "Před zahájením prací může objednatel objednávku zrušit a obdrží celou cenu zpět.",
            "Po zahájení prací se vrací cena snížená o hodnotu již provedené práce. Po předání díla se cena nevrací.",
          ],
        },
        {
          heading: "10. Právní údaje na webu salonu",
          body: [
            "Za právní náležitosti webu salonu odpovídá objednatel jako jeho provozovatel – zejména za údaje o podnikateli (jméno, IČO, sídlo), informace o zpracování osobních údajů a cookies. SalonGo do webu vloží texty a údaje, které objednatel dodá.",
            "Pokud salon ukončí užívání SalonGo, tlačítko online rezervace přestane fungovat. Web zůstává objednateli podle článku 8; hosting se řídí články 11 a 12.",
          ],
        },
        {
          heading: "11. Hosting a správa webu",
          body: [
            "Hosting objednaný na {site}/website se sjednává jako předplatné v tarifu Hosting na rok, Hosting nebo Hosting + úpravy obsahu, měsíčně nebo ročně (Hosting na rok pouze ročně), za cenu uvedenou u tarifu v okamžiku objednávky.",
            "Tarif Hosting na rok zahrnuje provoz webu a certifikát HTTPS na doméně, kterou objednatel již má; doména není součástí. Tarif Hosting zahrnuje doménu .cz pro salon, provoz webu a certifikát HTTPS. Tarif Hosting + úpravy obsahu navíc zahrnuje úpravy textů, fotek, cen a služeb na požádání, vyřízené zpravidla týž pracovní den. Úpravy nezahrnují nové stránky, nový design ani nové funkce.",
            "Platí se předem kartou přes Stripe. Tarif se automaticky obnovuje o stejné období a platba se strhne z karty, dokud objednatel obnovení nezruší. Zrušit lze kdykoli ve Správě platby nebo e-mailem na {email}; web běží do konce zaplaceného období. Zaplacené období se nevrací, ledaže hosting nebyl z příčin na straně SalonGo dostupný déle než 7 po sobě jdoucích dní.",
            "Neprojde-li platba, Stripe ji zopakuje a objednatele upozorní. Po 14 dnech bez platby může SalonGo web pozastavit; po zaplacení jej znovu zprovozní.",
            "Změnu ceny SalonGo oznámí e-mailem nejméně 30 dní předem; nová cena platí od nejbližšího dalšího období a objednatel může obnovení předtím zrušit.",
            "Za obsah webu odpovídá objednatel; pro nahlašování nezákonného obsahu platí článek 11 Obchodních podmínek SalonGo. Osobní údaje návštěvníků webu (např. technické záznamy serveru) zpracovává SalonGo pro objednatele jako zpracovatel; přiměřeně platí Zpracovatelská smlouva (DPA).",
          ],
        },
        {
          heading: "12. Doména a ukončení hostingu",
          body: [
            "Doména se registruje na objednatele jako držitele, pokud se strany písemně nedohodnou jinak. Po dobu hostingu ji SalonGo spravuje a prodlužuje. Po ukončení hostingu SalonGo na žádost bezplatně předá údaje potřebné k převodu domény k jinému registrátorovi.",
            "Po skončení zaplaceného období může SalonGo web vypnout. Na žádost podanou do 30 dní poté předá objednateli texty a fotografie, které objednatel dodal; předání zdrojového kódu se řídí článkem 8.",
          ],
        },
        {
          heading: "13. Závěr",
          body: [
            "Smlouva se řídí právem České republiky, zejména § 2586 a násl. občanského zákoníku. Ostatní otázky upravují Obchodní podmínky SalonGo.",
          ],
        },
      ],
    },

    kasaTerms: {
      title: "Licenční podmínky SalonGo Kasa",
      description:
        "Podmínky jednorázové licence pokladního programu SalonGo Kasa: rozsah licence, počítač a počet IČO, aktivace, přenos na nový počítač, aktualizace, EET 2.0, podpora, vady, data a zálohy.",
      sections: [
        {
          heading: "1. Úvodní ustanovení",
          body: [
            "Tyto licenční podmínky upravují poskytnutí licence k pokladnímu programu SalonGo Kasa pro počítače s Windows a macOS (dále „Kasa“) mezi Provozovatelem uvedeným výše (dále „SalonGo“) a kupujícím (dále „Nabyvatel“). Licenční smlouva se řídí § 2358 a násl. občanského zákoníku.",
            "Kasa je samostatný produkt placený jednou. Ustanovení Obchodních podmínek SalonGo o předplatném (zkušební doba, tarify, automatické prodloužení, omezení přístupu při neplacení) se na Kasu nepoužijí. Pro kontakt a nahlašování obsahu platí Obchodní podmínky přiměřeně.",
          ],
        },
        {
          heading: "2. Uzavření smlouvy a cena",
          body: [
            "Smlouva vzniká zaplacením ceny kartou na {site} nebo připsáním bankovního převodu. SalonGo poté Nabyvateli zašle aktivační kód.",
            "Cena se platí jednou a řídí se počtem IČO, která lze v Kase na jednom počítači používat (balíček do 5, 10 nebo 15 IČO), podle ceníku na {site}/kasa v okamžiku objednávky. Větší balíček se sjednává individuálně.",
            "Za užívání Kasy se neplatí žádný měsíční ani roční poplatek a Nabyvatel není povinen kupovat placenou údržbu ani podporu.",
            "Kasa je pokladní program pro podnikatele. Kupující, který uvede IČO, jedná v rámci svého podnikání a ustanovení na ochranu spotřebitele se na něj nepoužijí.",
          ],
        },
        {
          heading: "3. Rozsah licence",
          body: [
            "SalonGo poskytuje Nabyvateli nevýhradní licenci bez časového omezení užívat Kasu pro jeho podnikání.",
            "Jeden aktivační kód platí pro jeden počítač. Na tomto počítači lze spravovat tolik IČO, kolik obsahuje zakoupený balíček; každé IČO má vlastní doklady, evidenci tržeb a PIN. Pro další počítač je třeba další kód.",
            "Nabyvatel nesmí Kasu kopírovat jinak než pro zálohu, upravovat, dekompilovat (s výjimkou případů, které dovoluje zákon), pronajímat ani poskytovat třetím osobám. Převod licence na jiného podnikatele (např. při prodeji provozovny) lze sjednat se SalonGo.",
          ],
        },
        {
          heading: "4. Aktivace a provoz bez internetu",
          body: [
            "Kasa se aktivuje jednou online aktivačním kódem. Při aktivaci se odesílá kód, otisk (hash) identifikátoru počítače, označení počítače, verze aplikace a operační systém; jiná data z počítače se neodesílají.",
            "Po aktivaci se Kasa používá i bez připojení k internetu. Internet je potřeba pro odesílání EET, stažení aktualizací a přenos licence.",
            "Pokud by aktivační služba SalonGo byla nedostupná, již aktivovaná Kasa funguje dál a data zůstávají v počítači Nabyvatele. Kdyby SalonGo ukončil činnost, vynaloží přiměřené úsilí, aby předem zveřejnil postup, jak Kasu aktivovat na novém počítači bez aktivační služby.",
          ],
        },
        {
          heading: "5. Přenos na nový počítač",
          body: [
            "Při výměně počítače SalonGo na žádost bezplatně uvolní kód ze starého počítače a Nabyvatel jej aktivuje na novém. Data se přenesou obnovou ze zálohy (článek 9).",
            "SalonGo může přenos odmítnout při zjevném zneužití, například při střídavém užívání jednoho kódu na více počítačích.",
          ],
        },
        {
          heading: "6. Aktualizace",
          body: [
            "Opravy chyb a bezpečnostní aktualizace poskytuje SalonGo zdarma.",
            "Úpravy nutné k tomu, aby Kasa odpovídala zákonu č. 180/2026 Sb. o evidenci tržeb a technické specifikaci Finanční správy, poskytuje SalonGo zdarma po dobu, po kterou Kasu prodává, nejméně však 2 roky od zakoupení licence.",
            "Nové funkce mohou být součástí bezplatných aktualizací nebo se mohou nabízet zvlášť. Nabyvatel je nemusí kupovat a funkce, které má, mu zůstávají.",
          ],
        },
        {
          heading: "7. EET 2.0 v Kase",
          body: [
            "Povinnost evidovat tržby má Nabyvatel jako poplatník. Kasa odesílá údaje o kontaktních platbách jeho pokladním certifikátem; každé IČO používá vlastní certifikát.",
            "Bez připojení se prodává dál a Kasa neodeslané tržby odešle po obnovení spojení; Nabyvatel dbá, aby byl počítač do 48 hodin od tržby připojen k internetu (§ 20 zákona č. 180/2026 Sb.). Tisk potvrzovacího kódu (POK) na účtence je volitelný.",
            "Nabyvatel odpovídá za správnost údajů poplatníka, za platnost certifikátu a za rozhodnutí, které platby se evidují.",
          ],
        },
        {
          heading: "8. Podpora",
          body: [
            "SalonGo poskytuje bezplatnou podporu e-mailem, telefonem a přes WhatsApp, česky a vietnamsky, zejména s instalací, aktivací, přenosem na nový počítač a nastavením EET.",
            "Podpora nezahrnuje správu počítače, tiskáren a sítě Nabyvatele ani účetní a daňové poradenství.",
          ],
        },
        {
          heading: "9. Data, zálohy a obnova",
          body: [
            "Data Kasy (doklady, tržby, ceník, zaměstnanci, klienti) jsou uložena v počítači Nabyvatele. SalonGo k nim nemá přístup a nemůže je obnovit. Správcem osobních údajů v Kase je Nabyvatel.",
            "Kasa umožňuje automatickou denní zálohu na USB disk nebo do synchronizované složky (např. Google Drive). Nabyvatel odpovídá za zapnutí záloh, jejich kontrolu a za uchování dokladů po dobu stanovenou zákonem.",
          ],
        },
        {
          heading: "10. Vady, reklamace a odstoupení",
          body: [
            "Vadu Kasy (Kasa nefunguje podle popisu) oznamte na {email}. SalonGo ji odstraní opravou nebo aktualizací v přiměřené lhůtě. Nelze-li vadu odstranit, má Nabyvatel právo na přiměřenou slevu nebo může od smlouvy odstoupit a dostane cenu zpět.",
            "Je-li Nabyvatel spotřebitelem, má práva z vadného plnění digitálního obsahu podle § 2389a a násl. občanského zákoníku a může od smlouvy odstoupit bez udání důvodu do 14 dnů od jejího uzavření, nejde-li o případ podle následujícího odstavce; SalonGo pak vrátí cenu do 14 dnů a aktivační kód zneplatní. Spotřebitel se může obrátit na Českou obchodní inspekci (www.coi.cz) k mimosoudnímu řešení sporu.",
            "Při objednávce kupující výslovně žádá, aby mu SalonGo zaslal aktivační kód ještě před uplynutím lhůty pro odstoupení, a bere na vědomí, že spotřebitel tím po zaslání kódu právo odstoupit od smlouvy ztrácí (§ 1837 písm. l) občanského zákoníku). SalonGo kupujícímu potvrdí uzavření smlouvy včetně tohoto souhlasu e-mailem.",
            "Mimo případy podle tohoto článku a zákona se zaplacená cena nevrací.",
          ],
        },
        {
          heading: "11. Odpovědnost",
          body: [
            "SalonGo neodpovídá za ušlý zisk, za škodu způsobenou nesprávnými údaji, neplatným certifikátem, chybějícími zálohami, poruchou počítače nebo nedostupností systémů Finanční správy.",
            "Celková odpovědnost SalonGo je omezena na cenu licence. Omezení se nepoužije na škodu způsobenou úmyslně nebo z hrubé nedbalosti, na újmu na přirozených právech člověka ani vůči spotřebiteli v rozsahu, v jakém to zákon nepřipouští.",
          ],
        },
        {
          heading: "12. Osobní údaje",
          body: [
            "Údaje kupujícího a údaje z aktivace zpracovává SalonGo jako správce podle Zásad ochrany osobních údajů na {site}/cs/privacy.",
          ],
        },
        {
          heading: "13. Závěrečná ustanovení",
          body: [
            "Smlouva se řídí právem České republiky. Překlady těchto podmínek slouží pro informaci; při rozporu má přednost česká verze.",
            "Změna těchto podmínek nezhorší práva z licence, která byla poskytnuta dříve.",
          ],
        },
      ],
    },
  },
};
