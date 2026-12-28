import type { LegalPack } from "./types";
import { onlinePaymentsSalonSection, STRIPE_BOOKING_PAYMENTS_LINE } from "./online-payments";

/** SalonGo legal documents – English translation (the Czech version prevails). */
export const en: LegalPack = {
  ui: {
    operator: "Operator",
    operatorName: "Name",
    legalForm: "Entrepreneur – natural person registered in the Czech Trade Register (živnostenský rejstřík); Trade Licensing Office: Městský úřad Černošice.",
    ico: "Company ID (IČO)",
    address: "Registered office",
    vatId: "VAT ID",
    notVatPayer: "Not registered for VAT",
    email: "Email",
    phone: "Phone",
    effective: "Effective from",
    otherDocs: "Other documents",
    prevailing: "This is a translation. In case of any difference, the Czech version prevails.",
    readCzech: "Read the Czech version",
  },
  docs: {
    terms: {
      title: "Terms of Service",
      description:
        "SalonGo Terms of Service: who the service is for, free trial, prices, payments, renewal, cancellation, liability and reporting illegal content.",
      sections: [
        {
          heading: "Plain-language summary (the binding text is in the articles below)",
          body: [
            "By signing up for or using SalonGo you agree to these Terms. If you do not agree, please do not use the Service.",
            "SalonGo is a software tool that helps you: bookings, checkout, receipts, EET, payroll, reports. It does not replace your accountant and gives no tax or legal advice.",
            "You (the salon) are responsible for your business in the app: the data and prices you enter, EET reporting, taxes, accounting, contracts with your staff, client data and the e-mails you send them, and the vouchers you sell.",
            "Example: if your EET certificate expires, you enter a wrong IČO or premises ID, or you pick the wrong payment type, the wrong reporting and any fine are your responsibility. Check the EET sending status in the app and ask your accountant when unsure.",
            "SalonGo is responsible for errors it causes itself, within the limits of Article 15.",
          ],
        },
        {
          heading: "1. General",
          body: [
            "These terms (the \"Terms\") govern the use of the SalonGo software: the web app {app}, the mobile and desktop apps and the website {site} (the \"Service\").",
            "The SalonGo Kasa till program (a one-time licence for a computer) is governed by the separate SalonGo Kasa Licence Terms. The subscription provisions of these Terms (trial, plans, automatic renewal, access restrictions) do not apply to Kasa.",
            "The Service is operated by {operator}, as shown in the Operator box above (the \"Operator\" or \"SalonGo\").",
            "The contract also includes the Data Processing Agreement (DPA), the Privacy Policy and the current price list shown in the app. Website orders are governed by the separate Website Service Terms.",
            "The single point of contact for users and public authorities under Articles 11 and 12 of Regulation (EU) 2022/2065 (DSA) is {email}. We communicate in Czech, Vietnamese and English.",
          ],
        },
        {
          heading: "2. Who the Service is for",
          body: [
            "The Service is intended exclusively for businesses: salon operators (sole traders or companies) using it in the course of their business (the \"Salon\" or \"Customer\").",
            "By registering, the Customer confirms that it acts as a business and is authorised to act for the Salon. Consumer protection rules, including the 14-day right of withdrawal, therefore do not apply to the contract with the Salon.",
            "The salon owner may create accounts for staff. The Salon is responsible for its staff's actions in the Service.",
            "Salon clients may use online booking and a booking account free of charge; section 17 applies to them.",
          ],
        },
        {
          heading: "3. Conclusion of the contract",
          body: [
            "The contract is concluded when registration in the app is completed. It is concluded for an indefinite period; each paid period is one month or one or more years (as offered in the app, e.g. 1, 2 or 3 years).",
            "The contract is concluded in Czech. Translations are for information; the Czech version prevails in case of difference.",
            "The Terms in force on the date of conclusion remain available at {site}/cs/terms and can be saved or printed.",
            "By clicking sign up, the Customer confirms having read and accepted the Terms, the DPA and the Privacy Policy. SalonGo keeps the time of acceptance and the version of the documents.",
          ],
        },
        {
          heading: "4. The Service and its development",
          body: [
            "The Service includes calendar and online booking, client and service records, checkout and receipts, payroll and tips calculation, revenue reports, branch management and client reminders. The current scope is described on the website and in the app.",
            "The Service is provided \"as is\" and \"as available\". SalonGo continuously develops the Service and may change, replace or remove features, provided this does not materially reduce the main functions the Customer pays for.",
            "Features marked beta or experimental may be changed or discontinued at any time.",
            "The Service is a software tool. Payroll, revenue and receipt calculations rely on data entered by the Salon; the Salon is responsible for checking them and for its own tax, accounting and employment obligations.",
            "Information, guides, articles and tips in the app, on the website or from support (e.g. on EET, taxes, VAT, vouchers) are general and for information only; they are not tax, accounting or legal advice. For its own case the Salon consults its accountant or tax adviser.",
            "The Salon checks the results in the app (receipts, revenue, payroll, EET status) before using them for taxes, accounting or paying staff.",
          ],
        },
        {
          heading: "5. Free trial",
          body: [
            "Each new salon and each new branch receives a free trial of the length shown at sign-up (currently 14 days) with all features and no card required.",
            "After the trial, a paid plan is required for further use. Without payment, SalonGo may restrict access to features; data is kept as described in section 14.",
            "SalonGo may change the length and conditions of the trial for new registrations at any time. This does not shorten a trial already running.",
          ],
        },
        {
          heading: "6. Prices and payment",
          body: [
            "Plan prices are listed on the website and in the app. The price shown in the app at the time of payment applies. Prices shown are final prices.",
            "Plans are paid in advance for the chosen period (a month, or one or more years; some plans are sold by the year only), by card via Stripe or by another method the app offers the Salon (e.g. bank transfer).",
            "Card details are processed only by Stripe; SalonGo does not store them.",
            "Payment receipts are issued electronically and are available in the app or sent by email.",
            "The paid period starts when the payment is received. For bank transfers, payment is made when it is credited to SalonGo's account.",
          ],
        },
        onlinePaymentsSalonSection("en"),
        {
          heading: "7. Automatic renewal and price changes",
          body: [
            "If the Customer paid by card with automatic renewal, the plan renews for the same period at the end of each period and is charged to the same card. Renewal can be cancelled in the app at any time, effective from the next period.",
            "SalonGo may change prices. It will notify the Customer by email or in the app at least 30 days in advance. The new price applies only from the next paid period. If the Customer disagrees, it may cancel renewal; otherwise the new price applies.",
            "If payment is overdue, SalonGo may, after a reminder and 7 days, restrict access until payment is made, and is entitled to statutory default interest.",
          ],
        },
        {
          heading: "8. Cancellation and refunds",
          body: [
            "The Customer may cancel its plan at any time. The Service remains available until the end of the paid period.",
            "Paid periods are not refunded or prorated, including when the Service is not used, cancelled early or downgraded.",
            "SalonGo will refund or extend the plan accordingly in these cases:",
            "- duplicate or mistaken charge,",
            "- incorrectly charged amount,",
            "- the Service was unavailable for more than 7 consecutive days for reasons attributable to SalonGo; the proportional part for the outage is refunded.",
            "Requests must be sent to {email} within 30 days of the payment or event, stating the Salon, date and proof of payment. Approved refunds are made to the original payment method, usually within 14 days.",
            "If the Customer files a chargeback without contacting SalonGo first, SalonGo may suspend access until the dispute is resolved.",
          ],
        },
        {
          heading: "9. Account and security",
          body: [
            "The Customer provides accurate information, protects its login details and reports misuse without delay.",
            "The salon owner is responsible for granting and revoking staff access.",
            "SalonGo is not liable for damage caused by password sharing, insufficient security of the Customer's devices or acts of persons the Customer gave access to.",
          ],
        },
        {
          heading: "10. Prohibited use",
          body: [
            "The Customer must not use the Service in particular to:",
            "- break the law or infringe the rights of others,",
            "- send marketing messages without the recipients' consent,",
            "- upload illegal or copyright-infringing content,",
            "- attack the Service, scan for vulnerabilities, bypass limits or bulk-download data by automated means,",
            "- reverse engineer, copy or build a competing product from the Service,",
            "- resell or provide the Service to third parties without SalonGo's consent.",
          ],
        },
        {
          heading: "11. User content and notices (DSA)",
          body: [
            "SalonGo stores content that Salons put into the Service (names, photos, service descriptions, public booking pages). The Salon is responsible for that content.",
            "SalonGo does not review content in advance, but may remove or disable content, or suspend a feature or account, once it learns that content is illegal or breaches these Terms. Such decisions are made by a person, not an automated system.",
            "Anyone may report illegal content to {email} with the subject \"Content notice\". The notice should include: the URL of the content, why it is illegal, the reporter's name and email, and a statement that the information is accurate to the best of their knowledge.",
            "SalonGo handles notices without undue delay and informs the reporter of the outcome. If content is restricted, SalonGo gives the Salon a statement of reasons (Article 17 DSA). Decisions can be contested at the same email, without prejudice to the right to go to court.",
          ],
        },
        {
          heading: "12. Salon data",
          body: [
            "Data the Salon enters into the Service (clients, bookings, services, staff, receipts) belongs to the Salon. SalonGo processes it as a processor under the Data Processing Agreement (DPA), which forms part of this contract.",
            "The Salon is the controller of its clients' and staff's personal data. It is responsible for having a legal basis, informing clients, and sending marketing (SMS, email) only with consent or under Section 7 of Act No. 480/2004 Coll.",
            "Do not enter unnecessary data in notes. Enter health data (e.g. allergies) only when necessary for the service and with the client's consent.",
            "The Salon can export its data at any time. SalonGo recommends regular backups of important data.",
            "SalonGo may use anonymised, aggregated data that cannot identify the Salon or any person to improve the Service and for statistics.",
          ],
        },
        {
          heading: "12a. EET 2.0 – sales reporting",
          body: [
            "The Service lets the Salon report sales under Act No. 180/2026 Coll. on sales reporting. The duty to report sales lies with the Salon as the taxpayer; SalonGo is a technical tool and processes the data for the Salon.",
            "The Salon enters the taxpayer and premises details and uploads its till certificate with its password, or switches on automatic certificate renewal through the CA EET interface. The Salon is responsible for the accuracy of these details, the validity of the certificate and for deciding which payments are reportable sales (e.g. voucher types, bank transfers). Each IČO uses its own certificate.",
            "SalonGo stores the certificate and password encrypted (AES-256-GCM, with the encryption key kept separately from the database), never displays them or returns them to the app, and uses them only to sign the Salon's data messages and to renew the certificate if the Salon switches that on. Only the Salon's owners can upload, replace and remove the certificate; every such step is written to an audit log. On removal or replacement the key material is erased.",
            "SalonGo sends the sale data right after payment. If the tax administrator does not answer within the response time limit (at least 2 seconds), selling continues and SalonGo sends the data again so that it is delivered no later than 48 hours after the sale (Section 20 of the Act). The same sale is never sent twice. The sending status and the confirmation code (POK) are shown in the app, which warns about unsent sales and expiring certificates.",
            "Printing the confirmation code on the receipt is optional; the Act requires neither the code nor a printed receipt. Refunds and corrections are reported as negative sales (Section 8 of the Act). Records that have been sent cannot be changed or deleted in the Service.",
            "SalonGo is not liable for outages of the Financial Administration's systems, for an invalid or revoked certificate or for incorrect data entered by the Salon. If a sale was not sent in time for reasons on SalonGo's side, SalonGo tells the Salon without delay and helps put it right.",
            "The Salon follows the sending status and warnings in the app and acts on them in time (e.g. renews the certificate, corrects data). Fines, penalties and other costs imposed on the Salon by authorities because of wrong or missing data, or because the Salon did not act on a warning, are borne by the Salon. If the cause is an error of SalonGo, Article 15 applies.",
          ],
        },
        {
          heading: "12b. Vouchers, loyalty programmes and coupons",
          body: [
            "Gift vouchers, loyalty cards, coupons, memberships and points are issued by the Salon to its clients in its own name. SalonGo only records them.",
            "The terms of vouchers and programmes (value or service, validity, transferability, refunds) are set by the Salon, which is responsible for them towards its clients, including their tax treatment and sales reporting when a voucher is sold and redeemed.",
            "SalonGo keeps balances and history and lets the Salon export them. The Salon should state validity and conditions on the voucher or when selling it.",
          ],
        },
        {
          heading: "12c. Data export and switching provider",
          body: [
            "The Salon can export its data at any time free of charge in common machine-readable formats (CSV, XLSX), in particular the client list, sales and receipts, EET records, vouchers and balances, and payroll data. A single client's data can be exported to answer that client's GDPR request. Data the app has no export for is provided by SalonGo on request.",
            "Under Regulation (EU) 2023/2854 (Data Act) the Salon may ask to switch to another provider or to its own infrastructure. The notice period for this is at most 2 months. After it, during a transition period of at most 30 days, SalonGo hands over the exportable data and metadata in a structured, commonly used and machine-readable format and keeps the Service running. The data remains available for retrieval for at least 30 days; SalonGo then deletes it under Article 14.",
            "SalonGo charges no fees for data export or for switching to another provider.",
          ],
        },
        {
          heading: "13. Intellectual property",
          body: [
            "The software, design, texts, logos, templates and other parts of the Service are protected by intellectual property law and belong to SalonGo or its licensors.",
            "For the term of the contract, the Customer receives a non-exclusive, non-transferable, worldwide licence to use the Service for its Salon.",
            "SalonGo may freely use feedback about the Service without compensation.",
            "SalonGo may list the Salon's name as a reference. The Customer may object at any time by email and SalonGo will remove it.",
          ],
        },
        {
          heading: "14. Termination and data after termination",
          body: [
            "The Customer may terminate the contract at any time by cancelling the plan and deleting the account in the app, or by email.",
            "SalonGo may terminate the contract without giving reasons with 30 days' notice, in which case it refunds the proportional part of the paid period.",
            "SalonGo may terminate the contract or suspend access with immediate effect if the Customer materially breaches the Terms (especially section 10), fails to pay after a reminder, or if required by law or a public authority.",
            "After termination, or after 90 days without a paid plan, the Customer may request a data export within 30 days. SalonGo then deletes the data without undue delay, at the latest within 60 days; backups are cleared within a further 90 days at the latest. Records that must be kept by law are kept for the statutory period.",
          ],
        },
        {
          heading: "15. Availability and liability",
          body: [
            "SalonGo aims for continuous operation but does not guarantee the Service will be uninterrupted or error-free. Planned maintenance is announced in advance where possible.",
            "SalonGo is not liable for lost profit, lost revenue, indirect or consequential damage, damage caused by incorrect data entered by the Customer, internet outages, the Customer's devices or third-party services (payment gateway, carriers, app stores), or events beyond its control.",
            "SalonGo's total liability under this contract is limited to the amount the Customer paid SalonGo in the 12 months before the event, and in any case to no more than CZK 10,000.",
            "These limitations do not apply to damage caused intentionally or by gross negligence, harm to a person's natural rights, or other cases where the law does not allow limitation (Section 2898 of the Czech Civil Code).",
            "The Customer will indemnify SalonGo for damage and costs arising from third-party claims (e.g. the Salon's clients or staff) resulting from the Customer's breach of law or these Terms.",
            "SalonGo is a software tool. The relationship between the salon owner and the stylists (employment, service contracts, stylists with their own IČO working in the salon), and every tax, insurance, EET and accounting obligation arising from it, is decided by and the sole responsibility of the salon owner and the stylists. SalonGo does not assess whether such an arrangement is lawful (for example the risk of disguised employment, \"švarcsystém\") and is not responsible for it.",
          ],
        },
        {
          heading: "16. Changes to the Terms",
          body: [
            "SalonGo may reasonably change these Terms, in particular due to changes in law, extension of the Service, security or business policy.",
            "SalonGo will notify the Customer by email or in the app at least 30 days before the change takes effect. The Customer may reject the change and terminate the contract effective on that date, receiving a refund of the proportional part of the paid period. If the Customer does not reject it, the change is deemed accepted.",
            "Changes solely in the Customer's favour or required by law may take effect earlier.",
          ],
        },
        {
          heading: "17. Salon clients (online booking)",
          body: [
            "Salon clients may book and create a booking account free of charge. The contract for the salon service (e.g. manicure, haircut) is between the client and the Salon; SalonGo is not a party and is not responsible for the Salon's quality, prices or cancellation rules.",
            "Clients may delete their account at any time. SalonGo may delete accounts that are misused (e.g. fake bookings).",
            "Clients who are consumers may use out-of-court dispute resolution at the Czech Trade Inspection Authority (www.coi.cz), without prejudice to the right to go to court.",
          ],
        },
        {
          heading: "18. Final provisions",
          body: [
            "The contract is governed by the law of the Czech Republic, in particular Act No. 89/2012 Coll., the Civil Code.",
            "Disputes between SalonGo and the Customer are decided by the competent court at the Operator's place of business.",
            "The parties assume the risk of a change in circumstances (Section 1765(2) of the Civil Code). Between businesses, Sections 1799 and 1800 of the Civil Code on adhesion contracts do not apply.",
            "The limitation period for the Customer's claims against SalonGo is 1 year, unless the law provides otherwise.",
            "Communication is electronic (email, app). If any provision is invalid, the others remain in force.",
          ],
        },
      ],
    },

    privacy: {
      title: "Privacy Policy",
      description:
        "How SalonGo processes personal data of website visitors, salons, their staff and clients: purposes, legal bases, retention, recipients and your GDPR rights.",
      sections: [
        {
          heading: "1. Who the controller is",
          body: [
            "The controller is the Operator shown in the box above. For personal data matters contact {email} with the subject \"GDPR\".",
            "We have not appointed a data protection officer, as the law does not require it for us.",
          ],
        },
        {
          heading: "2. When we are controller and when processor",
          body: [
            "We are the controller for website visitors, for salon account users (owners and staff) as regards account management and billing, and for clients who create a booking account.",
            "Data that a salon enters about its clients and staff (names, phone numbers, bookings, notes, wages) is processed by us on behalf of the salon. The salon is the controller. Please address questions and requests about this data primarily to your salon; we handle the salon's requests under the Data Processing Agreement (DPA).",
          ],
        },
        {
          heading: "3. What data, why and for how long",
          body: [
            "Visitors of {site}:",
            "- server logs (IP address, browser, time, page visited) – security and operation of the website – legitimate interest – up to 30 days,",
            "- language cookie – see the Cookie Policy.",
            "When you contact us (email, phone, WhatsApp, Facebook, Instagram):",
            "- name, contact details, message – answering and pre-contract discussions – legitimate interest and pre-contractual steps – 3 years from the last contact.",
            "Salon accounts (owners and staff):",
            "- name, email, phone, salon name and address, company ID, role and login details (passwords stored only hashed) – providing the Service – performance of contract – for the life of the account plus 30 days,",
            "- plan, payments, receipts – contract and legal accounting and tax obligations – 10 years,",
            "- service emails and notices (account verification, trial ending, changes to terms) – performance of contract,",
            "- news about SalonGo and similar services to customers' email – legitimate interest under Section 7(3) of Act No. 480/2004 Coll. – until you unsubscribe, via the link in every email or at {email},",
            "- support requests – handling the request – legitimate interest – 3 years.",
            "Salon clients with a booking account:",
            "- name, email, phone, bookings and memberships at salons – account and booking management – performance of contract – until the account is deleted; bookings themselves are kept by the salon as controller.",
            "Apps and security:",
            "- push notification device token, app version, error reports, security logs – operation, security and bug fixing – legitimate interest and performance of contract – logs up to 90 days, longer only while handling an incident.",
            "Buying SalonGo Kasa, ordering hosting or a website:",
            "- name or company name, IČO, e-mail, billing address and payment details (card details are processed only by Stripe) – concluding and performing the contract, issuing the activation code and the receipt – performance of contract and legal obligation (accounting) – receipts 10 years, the rest for the contract term and 3 years after,",
            "- an IČO you enter is looked up in the public ARES register to fill in the name and address.",
            "SalonGo Kasa activation:",
            "- activation code, a hash of the computer identifier, computer name, app version and operating system, activation time – checking the licence and moving it to a new computer – performance of contract – for the life of the licence. Data the buyer keeps in Kasa (receipts, clients, staff) stays on their computer.",
            "Account and payment data are required to conclude the contract; without them we cannot provide the Service. Other data is voluntary.",
          ],
        },
        {
          heading: "4. Who we share data with",
          body: [
            "We do not sell or rent data. We share it only as necessary with these providers processing it for us:",
            "Website {site}:",
            "- Vercel Inc. (USA) – website hosting, servers in the EU (Frankfurt region),",
            "- GitHub Inc. (USA) – desktop app downloads (the download button forwards to GitHub).",
            "- Stripe Payments Europe, Ltd. (Ireland) – card payments for SalonGo Kasa and hosting directly on the website (Stripe payment form); only Stripe receives the card details,",
            "- Ministry of Finance of the Czech Republic (ARES) – lookup of the IČO entered in an order (only the IČO is sent).",
            "The website has no database of its own. Kasa and hosting order data is stored with Stripe and in the licence system of the SalonGo app (servers in the EU).",
            "SalonGo app ({app}, mobile and desktop apps): the app's privacy policy at {app}/legal/privacy applies, including its current list of processors (e.g. Vercel Inc. – hosting, Stripe Payments Europe Ltd. – card payments for SalonGo plans and online payments by salon customers when booking, Resend – email delivery).",
            "Also accountants, tax advisers, lawyers and public authorities where required by law.",
            "If you contact us via WhatsApp, Facebook or Instagram, Meta is a separate controller under its own terms.",
          ],
        },
        {
          heading: "5. Transfers outside the EU",
          body: [
            "Some providers are based in the USA. Transfers rely on the European Commission's adequacy decision (EU-US Data Privacy Framework) where the provider is certified, otherwise on EU Standard Contractual Clauses.",
          ],
        },
        {
          heading: "6. Your rights",
          body: [
            "You have the right of access, rectification, erasure, restriction, portability and to object to processing based on legitimate interest, including objecting to news emails (which we always honour). You may withdraw consent at any time.",
            "Send requests to {email}. We reply within 1 month; complex cases may be extended by 2 more months and we will tell you. We may verify your identity.",
            "You may lodge a complaint with the Czech Office for Personal Data Protection (ÚOOÚ), Pplk. Sochora 27, 170 00 Prague 7, www.uoou.gov.cz, or with the authority in the EU country where you live or work.",
          ],
        },
        {
          heading: "7. Security",
          body: [
            "We use encrypted connections (HTTPS), hashed passwords, separation of each salon's data, role-based access and backups. Only people who need access and are bound by confidentiality can access data.",
            "Personal data breaches are handled under Articles 33 and 34 GDPR.",
          ],
        },
        {
          heading: "8. Other information",
          body: [
            "We do not use automated decision-making or profiling with legal effects.",
            "The Service is not intended for people under 15.",
            "We may update this policy. The current version is always at {site}/en/privacy; account users are informed of material changes by email or in the app.",
          ],
        },
      ],
    },

    cookies: {
      title: "Cookie Policy",
      description: "Which cookies and similar technologies the SalonGo website and app use. We do not use advertising or analytics cookies.",
      sections: [
        {
          heading: "1. What cookies are",
          body: ["Cookies are small files a website stores in your browser. Browser local storage works similarly."],
        },
        {
          heading: "2. What we use on {site}",
          body: [
            "- NEXT_LOCALE – remembers your chosen language – necessary – until the browser is closed or up to 1 year.",
            "- Stripe cookies (e.g. __stripe_mid, __stripe_sid) – only on the Kasa and hosting payment pages, where the Stripe payment form loads; payment security and fraud prevention – necessary for a payment you request – up to 1 year.",
            "The website uses no analytics, advertising or tracking cookies, and other pages load no third-party content that sets cookies. Under Section 89(3) of Act No. 127/2005 Coll. necessary cookies may be used without consent, so we show no consent banner.",
            "Facebook, Instagram and WhatsApp links are plain links. Their cookies are set only once you open them, under their own rules.",
          ],
        },
        {
          heading: "3. What we use in the app {app}",
          body: [
            "- login and security cookies (session, CSRF protection) – necessary – while you are logged in,",
            "- local storage for language, appearance and display settings – necessary for the function you request.",
          ],
        },
        {
          heading: "4. Changes",
          body: [
            "If we introduce analytics or marketing cookies, we will activate them only with your prior consent via a banner where \"Reject\" is as easy as \"Accept\", and will update this policy.",
            "You can delete or block cookies in your browser settings. Without necessary cookies, login may not work.",
          ],
        },
      ],
    },

    dpa: {
      title: "Data Processing Agreement (DPA)",
      description:
        "Agreement under Article 28 GDPR between the salon (controller) and SalonGo (processor): scope, obligations, sub-processors, breaches and deletion.",
      sections: [
        {
          heading: "1. Parties and conclusion",
          body: [
            "This data processing agreement (the \"DPA\") is concluded between the Salon as controller and the SalonGo Operator as processor under Article 28 of Regulation (EU) 2016/679 (GDPR).",
            "The DPA forms part of the Terms of Service and is concluded when the Salon registers. It applies for as long as the Service is used and until data is deleted under section 10.",
          ],
        },
        {
          heading: "2. Subject matter, nature and purpose",
          body: [
            "The processor stores and processes personal data the Salon puts into the Service in order to provide it: calendar and bookings, client records, checkout and receipts, payroll, reports, reminders and messages to clients on the Salon's instruction, backups and support.",
          ],
        },
        {
          heading: "3. Categories of data subjects and data",
          body: [
            "Data subjects: the Salon's clients, staff and contractors.",
            "Data: name, phone, email, date of birth, booking and service history, payments and receipts, notes, photos, loyalty data; for staff also role, revenue, commission, wages and tips.",
            "Special categories (e.g. health data such as allergies) only if entered by the Salon. The Salon is responsible for having a legal basis under Article 9 GDPR.",
            "For sales reporting (EET 2.0): the taxpayer's till certificate and its password, VAT number (DIČ), premises ID, reported sales data and confirmation codes. The certificate is stored encrypted and used only to report the Salon's sales.",
          ],
        },
        {
          heading: "4. Controller's instructions",
          body: [
            "The processor processes data only on the Salon's documented instructions: this DPA, the Terms of Service and the settings and actions the Salon makes in the Service.",
            "If the processor considers an instruction unlawful, it will inform the Salon.",
            "The processor does not use the data for its own purposes, but may create anonymised aggregate statistics that are not personal data.",
          ],
        },
        {
          heading: "5. Confidentiality and security",
          body: [
            "Persons authorised to process data are bound by confidentiality.",
            "The processor implements technical and organisational measures under Article 32 GDPR, including: encrypted transfer (HTTPS/TLS), hashed passwords, logical separation of salons' data, role-based access, minimal operator access, regular backups, access logging and regular software updates.",
          ],
        },
        {
          heading: "6. Sub-processors",
          body: [
            "The Salon gives general authorisation for sub-processors. Current list:",
            "- Vercel Inc. (USA) – hosting,",
            "- Neon Inc. – database (AWS, Frankfurt),",
            "- Resend (Plus Five Five Inc.) – emails to clients and users,",
            "- Google Ireland Ltd. / Firebase Cloud Messaging – push notifications,",
            "- Functional Software Inc. (Sentry) – error reporting,",
            STRIPE_BOOKING_PAYMENTS_LINE.en,
            "- Upstash, Inc. – Redis for rate limiting and short-term caching (EU, Frankfurt),",
            "- Apple Inc. – Apple Push Notification service, push notifications to iPhone and iPad,",
            "- Cloudflare, Inc. – bot protection for the public booking form (Turnstile),",
            "- Google LLC (Google Wallet) and Apple Inc. (Apple Wallet) – only if a client adds a loyalty card to the wallet on their phone,",
            "- GitHub, Inc. – storage of encrypted database backups (encrypted before upload; GitHub has no key).",
            "The current list of the app's processors is also published in the app's privacy policy: {app}/legal/privacy.",
            "The processor will inform the Salon by email or in the app at least 14 days before adding or replacing a sub-processor. The Salon may object on reasonable grounds; if no agreement is reached, the Salon may terminate and receive the proportional part of the paid period.",
            "The processor imposes equivalent data protection obligations on sub-processors and remains responsible for their compliance.",
            "Transfers outside the EU rely only on an adequacy decision (e.g. EU-US Data Privacy Framework) or Standard Contractual Clauses.",
          ],
        },
        {
          heading: "7. Assistance with data subject rights",
          body: [
            "The Service lets the Salon find, correct, export and delete data. If the Salon cannot handle a request itself, the processor provides reasonable assistance on request.",
            "If the processor receives a request directly, it forwards it to the Salon and does not handle it unless authorised.",
          ],
        },
        {
          heading: "8. Personal data breaches",
          body: [
            "The processor notifies the Salon of a personal data breach without undue delay and no later than 48 hours after becoming aware of it, with the information available under Article 33(3) GDPR, so the Salon can meet its notification duty.",
          ],
        },
        {
          heading: "9. Further assistance and audits",
          body: [
            "The processor provides reasonable assistance with data protection impact assessments (DPIA) and prior consultation with the supervisory authority.",
            "The processor provides information needed to demonstrate compliance with this DPA. Audits require 30 days' written notice, at most once a year, during business hours, without disrupting operations and without access to other salons' data; the Salon bears the costs unless a material breach is found.",
            "The prior-notice and frequency limits do not apply where an audit is ordered by a supervisory authority or another public authority, or where a personal data breach affecting the Salon has occurred; the audit may then take place to the necessary extent without undue delay.",
          ],
        },
        {
          heading: "10. Termination: return and deletion",
          body: [
            "After termination, the Salon may export its data within 30 days or request it in a common machine-readable format. The processor then deletes the data; backups are cleared within a further 90 days at the latest, unless the law requires retention.",
            "The Salon chooses whether its data is returned (export) or deleted. Where the law requires retention (e.g. EET sales records or accounting documents), the processor keeps the data only for the statutory period and only for that purpose. Switching to another provider is governed by Article 12c of the Terms.",
          ],
        },
        {
          heading: "11. Liability and governing law",
          body: [
            "Liability is governed by Article 82 GDPR and the Terms of Service.",
            "This DPA is governed by Czech law. In case of conflict with the Terms of Service on data protection, this DPA prevails.",
          ],
        },
      ],
    },

    websiteTerms: {
      title: "Website Design and Hosting Terms",
      description:
        "Terms for website design (from {price}, up to {pages} pages) and hosting: scope, payment, timing, revisions, acceptance, rights to the site, domain, renewal and end of hosting.",
      sections: [
        {
          heading: "1. Scope",
          body: [
            "These terms govern the contract for work between the SalonGo Operator (contractor) and a salon (client) for building the salon's website. The SalonGo Terms of Service apply additionally.",
            "The service is intended for businesses. By ordering, the client confirms that it orders in the course of its business; consumer protection provisions therefore do not apply.",
          ],
        },
        {
          heading: "2. Ordering",
          body: [
            "Orders can be placed by phone, email, Facebook, Instagram or WhatsApp.",
            "The contract is concluded when SalonGo confirms the order in writing (email or message) with the chosen template, scope and price.",
          ],
        },
        {
          heading: "3. What is included",
          body: [
            "The price includes:",
            "- a website of up to {pages} pages (e.g. home, services & prices, about, gallery, contact) based on the chosen template or the client's own idea,",
            "- adding the texts, photos, colours and salon details supplied by the client,",
            "- display on desktop and mobile,",
            "- a button to SalonGo online booking, if the salon has it enabled,",
            "- two rounds of revisions after the draft is delivered.",
            "Not included: copywriting and translation beyond minor edits, photography or stock photos, domain, hosting, e-shop, integrations with other systems, guaranteed search rankings and later ongoing changes. These can be ordered separately by agreement.",
          ],
        },
        {
          heading: "4. Price and payment",
          body: [
            "The price starts at {price}, one-off, for building the website. The final price is quoted and agreed before work starts.",
            "The price is paid in advance after the order is confirmed, as stated in the confirmation. Work starts once payment and all materials are received.",
            "Hosting, the domain and site management are offered by SalonGo in the plans described in Articles 11 and 12.",
          ],
        },
        {
          heading: "5. Materials and timeline",
          body: [
            "The client supplies the name, contacts, services and prices, texts, logo and photos, and is responsible for their accuracy and for having the right to use them (copyright, trademarks, consent of people in photos).",
            "SalonGo usually delivers the draft within 14 working days of payment and receipt of all materials. The deadline is extended by any time the client takes to supply materials or feedback.",
            "If the client does not supply materials within 60 days of the order despite a reminder, SalonGo may terminate; the price is refunded less the work done, at most 50% of the price.",
            "SalonGo may refuse to publish content that is illegal or infringes third-party rights.",
          ],
        },
        {
          heading: "6. Revisions and acceptance",
          body: [
            "The client sends all feedback at once in each revision round. Additional rounds or changes to an approved brief are charged by agreement.",
            "The work is delivered when SalonGo sends the link to the finished website. If the client does not report specific defects in writing within 7 days, the work is deemed accepted without reservation. Minor defects that do not prevent use are not a reason to refuse acceptance; SalonGo will fix them within a reasonable time.",
          ],
        },
        {
          heading: "7. Warranty and liability",
          body: [
            "Website bugs (e.g. broken links, display errors) reported within 30 days of delivery are fixed free of charge.",
            "SalonGo is not responsible for content supplied by the client, search rankings, the salon's revenue, or outages of third-party domains and hosting.",
            "SalonGo's total liability under this contract is limited to the price paid. This limitation does not apply to damage caused intentionally or by gross negligence.",
            "The client will indemnify SalonGo against third-party claims relating to materials the client supplied.",
          ],
        },
        {
          heading: "8. Rights to the website",
          body: [
            "After full payment, the client receives a non-exclusive, perpetual licence to use the finished website to promote its salon, including the texts and photos it supplied.",
            "Templates, design, source code and generic elements remain SalonGo's property; the client may not resell them or use them for other websites. Handover of the source code can be agreed separately for a fee.",
            "SalonGo may show the website among its references and examples. The client may object at any time by email.",
          ],
        },
        {
          heading: "9. Cancellation before completion",
          body: [
            "Before work starts, the client may cancel and receive a full refund.",
            "After work has started, the refund is reduced by the value of work done. After delivery, no refund is given.",
          ],
        },
        {
          heading: "10. Legal information on the salon's website",
          body: [
            "As the website's operator, the salon is responsible for its legal content, in particular business details (name, company ID, address), privacy and cookie information. SalonGo adds the texts and details the client supplies.",
            "If the salon stops using SalonGo, the online booking button stops working. The website stays with the client under Article 8; hosting is governed by Articles 11 and 12.",
          ],
        },
        {
          heading: "11. Hosting and site management",
          body: [
            "Hosting ordered at {site}/website is a subscription to the Hosting Yearly, Hosting or Hosting + content edits plan, monthly or yearly (Hosting Yearly is billed yearly only), at the price shown for the plan at the time of order.",
            "The Hosting Yearly plan includes running the website and an HTTPS certificate on a domain the client already owns; no domain is included. The Hosting plan includes a .cz domain for the salon, running the website and an HTTPS certificate. The Hosting + content edits plan also includes changes to texts, photos, prices and services on request, usually done the same working day. Edits do not include new pages, a new design or new features.",
            "Payment is made in advance by card through Stripe. The plan renews automatically for the same period and the card is charged until the client cancels renewal. It can be cancelled at any time in Payment management or by e-mail to {email}; the site runs until the end of the paid period. The paid period is not refunded unless hosting was unavailable for more than 7 consecutive days for reasons on SalonGo's side.",
            "If a payment fails, Stripe retries it and notifies the client. After 14 days without payment SalonGo may suspend the site; it goes back online once paid.",
            "SalonGo announces a price change by e-mail at least 30 days in advance; the new price applies from the next period and the client may cancel renewal before then.",
            "The client is responsible for the site's content; reporting illegal content is governed by Article 11 of the SalonGo Terms. Personal data of site visitors (e.g. server logs) is processed by SalonGo for the client as a processor; the Data Processing Agreement (DPA) applies accordingly.",
          ],
        },
        {
          heading: "12. Domain and end of hosting",
          body: [
            "The domain is registered in the client's name as the holder, unless the parties agree otherwise in writing. During hosting SalonGo manages and renews it. When hosting ends, SalonGo provides free of charge, on request, the details needed to transfer the domain to another registrar.",
            "After the paid period ends, SalonGo may switch the site off. On a request made within 30 days after that, SalonGo returns the texts and photos the client supplied; handing over source code is governed by Article 8.",
          ],
        },
        {
          heading: "13. Final provisions",
          body: [
            "The contract is governed by Czech law, in particular Sections 2586 et seq. of the Civil Code. Other matters are governed by the SalonGo Terms of Service.",
          ],
        },
      ],
    },

    kasaTerms: {
      title: "SalonGo Kasa Licence Terms",
      description:
        "Terms of the one-time licence for the SalonGo Kasa till program: scope, computer and number of IČO, activation, moving to a new computer, updates, EET 2.0, support, defects, data and backups.",
      sections: [
        {
          heading: "1. Introduction",
          body: [
            "These licence terms govern the licence to the SalonGo Kasa till program for Windows and macOS computers (\"Kasa\") between the Operator named above (\"SalonGo\") and the buyer (\"Licensee\"). The licence agreement is governed by Sections 2358 et seq. of the Czech Civil Code.",
            "Kasa is a separate product paid once. The subscription provisions of the SalonGo Terms (trial, plans, automatic renewal, access restrictions for non-payment) do not apply to Kasa. For contact and content reporting, the Terms apply accordingly.",
          ],
        },
        {
          heading: "2. Contract and price",
          body: [
            "The contract is concluded when the price is paid by card on {site} or when a bank transfer is received. SalonGo then sends the Licensee the activation code.",
            "The price is paid once and depends on how many IČO can be used in Kasa on one computer (package up to 5, 10 or 15 IČO), according to the price list at {site}/kasa at the time of order. Larger packages are agreed individually.",
            "There is no monthly or yearly fee for using Kasa, and the Licensee is not required to buy paid maintenance or support.",
            "Kasa is a till program for businesses. A buyer who provides an IČO acts in the course of their business, and consumer protection provisions do not apply to them.",
          ],
        },
        {
          heading: "3. Scope of the licence",
          body: [
            "SalonGo grants the Licensee a non-exclusive licence without time limit to use Kasa for its business.",
            "One activation code is valid for one computer. That computer can manage as many IČO as the purchased package includes; each IČO has its own receipts, EET reporting and PIN. Another computer needs another code.",
            "The Licensee may not copy Kasa except for backup, modify or decompile it (except where the law allows), rent it out or provide it to third parties. Transferring the licence to another business (e.g. when selling the salon) can be agreed with SalonGo.",
          ],
        },
        {
          heading: "4. Activation and offline use",
          body: [
            "Kasa is activated once online with the activation code. Activation sends the code, a hash of the computer identifier, the computer name, the app version and the operating system; no other data from the computer is sent.",
            "After activation Kasa can be used without an internet connection. Internet is needed to send EET data, download updates and move the licence.",
            "If SalonGo's activation service is unavailable, an activated Kasa keeps working and the data stays on the Licensee's computer. Should SalonGo cease operating, it will use reasonable efforts to publish in advance how to activate Kasa on a new computer without the activation service.",
          ],
        },
        {
          heading: "5. Moving to a new computer",
          body: [
            "When the computer is replaced, SalonGo releases the code from the old computer free of charge on request and the Licensee activates it on the new one. Data is moved by restoring a backup (Article 9).",
            "SalonGo may refuse in cases of obvious misuse, such as alternating one code between several computers.",
          ],
        },
        {
          heading: "6. Updates",
          body: [
            "Bug fixes and security updates are provided free of charge.",
            "Changes needed for Kasa to comply with Act No. 180/2026 Coll. on sales reporting and the Financial Administration's technical specification are provided free of charge for as long as SalonGo sells Kasa, and in any case for at least 2 years from the purchase of the licence.",
            "New features may be part of free updates or offered separately. The Licensee does not have to buy them and keeps the features it has.",
          ],
        },
        {
          heading: "7. EET 2.0 in Kasa",
          body: [
            "The duty to report sales lies with the Licensee as the taxpayer. Kasa sends contact-payment data with the Licensee's till certificate; each IČO uses its own certificate.",
            "Selling continues offline and Kasa sends unsent sales once the connection is back; the Licensee makes sure the computer is online within 48 hours of the sale (Section 20 of Act No. 180/2026 Coll.). Printing the confirmation code (POK) on the receipt is optional.",
            "The Licensee is responsible for the taxpayer details, the validity of the certificate and for deciding which payments are reported.",
          ],
        },
        {
          heading: "8. Support",
          body: [
            "SalonGo provides free support by e-mail, phone and WhatsApp in Czech and Vietnamese, in particular with installation, activation, moving to a new computer and EET setup.",
            "Support does not cover managing the Licensee's computer, printers and network, or accounting and tax advice.",
          ],
        },
        {
          heading: "9. Data, backups and recovery",
          body: [
            "Kasa data (receipts, sales, price list, staff, clients) is stored on the Licensee's computer. SalonGo has no access to it and cannot restore it. The Licensee is the controller of personal data in Kasa.",
            "Kasa offers an automatic daily backup to a USB drive or a synced folder (e.g. Google Drive). The Licensee is responsible for switching backups on, checking them and keeping records for the period required by law.",
          ],
        },
        {
          heading: "10. Defects, complaints and withdrawal",
          body: [
            "Report a defect (Kasa does not work as described) to {email}. SalonGo fixes it by a correction or update within a reasonable time. If it cannot be fixed, the Licensee is entitled to a reasonable discount or may withdraw from the contract and get the price back.",
            "If the Licensee is a consumer, they have the rights for defective digital content under Sections 2389a et seq. of the Civil Code and may withdraw from the contract without giving a reason within 14 days of its conclusion, except in the case described in the next paragraph; SalonGo then refunds the price within 14 days and deactivates the activation code. Consumers may turn to the Czech Trade Inspection Authority (www.coi.cz) for out-of-court dispute resolution.",
            "When ordering, the buyer expressly asks SalonGo to send the activation code before the withdrawal period ends and acknowledges that a consumer thereby loses the right of withdrawal once the code is sent (Section 1837(l) of the Civil Code). SalonGo confirms the contract, including this consent, by email.",
            "Outside the cases in this article and in the law, the price paid is not refunded.",
          ],
        },
        {
          heading: "11. Liability",
          body: [
            "SalonGo is not liable for lost profit or for damage caused by incorrect data, an invalid certificate, missing backups, computer failure or outages of the Financial Administration's systems.",
            "SalonGo's total liability is limited to the licence price. This limit does not apply to damage caused intentionally or by gross negligence, to harm to natural rights of a person, or towards consumers to the extent the law does not allow it.",
          ],
        },
        {
          heading: "12. Personal data",
          body: [
            "SalonGo processes buyer and activation data as a controller under the Privacy Policy at {site}/en/privacy.",
          ],
        },
        {
          heading: "13. Final provisions",
          body: [
            "The contract is governed by Czech law. Translations are for information; in case of conflict the Czech version prevails.",
            "A change of these terms does not reduce the rights under a licence granted earlier.",
          ],
        },
      ],
    },
  },
};
