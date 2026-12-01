// Terms of Service and Privacy Notice, carried over from angelb-beautystudio.com.
// The wording is hers, with these changes for the new site (review with Angel):
//   - removed references to Magic Merlin Inc., which built and hosted the old site,
//     including Privacy section 4 (data collected by Merlin); later sections renumbered
//   - "contact us at contact form" now gives her email and phone
//   - the booking form is described as opening WhatsApp
//   - privacy link points to this site; "last updated" set to December 2026

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalSection = { id: string; heading?: string; blocks: LegalBlock[] };

export type LegalDoc = {
  title: string;
  updated: string;
  description: string;
  intro: LegalBlock[];
  sections: LegalSection[];
};

const CONTACT = "angelfolly5050@yahoo.com or (682) 256-5664";

const p = (text: string): LegalBlock => ({ type: "p", text });

export const terms: LegalDoc = {
  title: "Terms of Service",
  updated: "December 2026",
  description: "The rules for using the AngelB Beauty Studio website.",
  intro: [],
  sections: [
    {
      id: "terms",
      heading: "1. These Terms",
      blocks: [
        p(
          `We at AngelB Beauty Studio ("Provider," "us," "our," or "we"), are happy to provide you with this website and the services available thereon (the "Site" and "Services", respectively). The term "Services" shall also reference the Site where applicable. These Terms of Service (the "Terms") set out the rules by which you may use the Services. When we use the term "you," we mean any individual visiting our Site and using our Services. These Terms form a legally binding contract between you and us and by continuing to use our Services, you accept these Terms. If you do not agree, do not continue browsing the website and using the Services. If you have any questions, please contact us at ${CONTACT}. We may update these Terms from time to time and will post the updated version on this page with the date it was published. If you continue to use our Services after an update, you agree to and accept the updated Terms.`,
        ),
      ],
    },
    {
      id: "services",
      heading: "2. Our Services",
      blocks: [
        p(
          "Subject to these Terms, Provider allows you to use the Services on a non-exclusive basis for your personal or internal business purposes.",
        ),
      ],
    },
    {
      id: "restrictions",
      heading: "3. Use Restrictions",
      blocks: [
        p(
          `We may provide certain materials through the Services, such as images, diagrams, articles, posts, videos, and reports ("Content"). You may not do or attempt to do or facilitate a third party in doing any of the following: (1) decipher, decompile, disassemble, or reverse-engineer any of the software and/or code, if and as applicable, used to provide the Services without our prior written authorization, including framing or mirroring any part of the Services; (2) copy, modify, or distribute the Services in any manner not permitted by these Terms; (3) circumvent, disable, or otherwise interfere with security-related features of the Services or features that prevent or restrict use or copying of any Content; (4) use the Site, Services, or Content thereon in connection with any commercial endeavors in any manner, except for the purposes specifically set forth in these Terms; (5) use any robot, spider, site search or retrieval application, or any other manual or automatic device or process to retrieve, index, data-mine, or in any way reproduce the Content or circumvent the navigational structure or presentation of the Services in any other way; (6) remove, alter, or conceal any copyright, trademark, service mark or other such notices incorporated in the Services; and (7) use the Site, Services, or Content in any manner not permitted by these Terms or applicable law. We will cooperate with any law enforcement authorities and comply with any court order where we suspect that you or any other visitor to the Site has violated applicable law or these Terms.`,
        ),
      ],
    },
    {
      id: "representations",
      heading: "4. Representations",
      blocks: [
        p(
          "By accepting these Terms, you represent that you are at least 18 years old and have the ability to form a binding contract. You also represent that your use of the Services will not violate any applicable law or any obligation you have to a third party.",
        ),
      ],
    },
    {
      id: "intellectual-property",
      heading: "5. Intellectual Property",
      blocks: [
        p(
          "5.1 Our Property. We or our licensors retain all worldwide intellectual property rights, title, and interest in our Site and Services, including its overall appearance and any text, graphics, designs, videos, interfaces, and underlying source files of the Services, any Content we provide, and our name, trademarks, and logos. In some cases we have obtained the right to use certain elements from others as part of our Services and in that case, those elements are owned by their respective owner/s. Even though we're allowing you to use our Services, that doesn't mean that we're transferring ownership or any other rights to you or that we're allowing you to use our name, any trademarks, logos, or similar property as your own.",
        ),
      ],
    },
    {
      id: "privacy",
      heading: "6. Privacy",
      blocks: [
        p(
          "When you use our Services, we collect Personal Data (as defined in the Privacy Notice) about you. Check out our Privacy Notice at angelb-beautystudio.com/legal/privacy for details about the types of Personal Data we collect, what we do with it, the security measures we use to keep it safe, and the rights you have regarding your Personal Data.",
        ),
      ],
    },
    {
      id: "disclaimers",
      heading: "7. Disclaimers and Disclaimer of Warranty",
      blocks: [
        p(
          "7.1 All information and content posted on the Site is for informational purposes only and Provider provides no guarantees with respect thereto. Your use of the Services is at your sole discretion and risk. The Services and any Content are provided on an AS IS and AS AVAILABLE basis without warranties of any kind. We do not represent or warrant that the Services will be accurate or useful for your needs.",
        ),
        p(
          "7.2 OTHER THAN THE WARRANTIES MADE EXPLICITLY IN THESE TERMS, WE DO NOT MAKE ANY ADDITIONAL WARRANTIES (IMPLIED, STATUTORY, OR OTHERWISE) ABOUT THE SITE, SERVICES OR ANY CONTENT, INCLUDING WITHOUT LIMITATION THAT THE SERVICES AND/OR ANY CONTENT WILL BE OF GOOD QUALITY, USEFUL FOR YOUR SPECIFIC NEEDS OR ANY PARTICULAR PURPOSE, ACCURATE, ERROR-FREE (OR THAT ERRORS WILL BE CORRECTED), RELIABLE, SECURE, COMPLETE, CURRENT, NON-INFRINGING, OR THAT THE SERVICES WILL BE PROVIDED IN A TIMELY MANNER.",
        ),
        p(
          "7.3 We cannot control the functionality of services provided by third parties and assume no responsibility for any telephone or network line failure or interruption, or traffic congestion on the internet or on the Services themselves. We cannot control the actions of bad actors and do not guarantee that we will successfully prevent unauthorized access to or alteration of the Services.",
        ),
        p(
          "7.4 Our Site may provide you with links (including ads) to third-party sites. We make no promises regarding and are not liable for the content, goods, or services provided by such third parties, including any payments submitted through such links. We also cannot make any promises about and are not liable for another party's data protection policies. When you click on any of these links, you do so at your own risk. We urge you to exercise caution when using third-party services.",
        ),
        p(
          "7.5 In light of the above, you understand that using the Services entails some degree of risk. When you choose to use the Services, you do so at your sole discretion and risk. Some jurisdictions do not allow the exclusion of certain warranties and therefore some of the above exclusions may not apply to you. Check your local laws for any restrictions regarding the exclusion of implied warranties.",
        ),
      ],
    },
    {
      id: "indemnification",
      heading: "8. Indemnification",
      blocks: [
        p(
          "8.1 You agree to indemnify, defend, and hold harmless Provider, his/her/its affiliates, and his/her/its/their respective directors, officers, employees, subcontractors, and agents from and against any claim, damage, or loss, including reasonable court costs, attorneys' fees, and any fines that may be incurred, that arise directly or indirectly from your: (a) breach of these Terms, including any of your representations or warranties, whether by you, your employees, agents, or anyone using your account or device, and whether or not that use was authorized by you; (b) use or misuse of the Services; (c) violation of any law or regulation, including breach of applicable data protection laws; and (d) infringement of any right of any third party.",
        ),
        p(
          "8.2 We agree to indemnify, defend, and hold you harmless from and against any claim, damage, or loss, including reasonable court costs, attorneys' fees, and any fines that you may incur in connection with any actual or threatened claim, demand, action or other proceeding by any third party arising from or relating to a claim that the Services, as delivered, infringe any patent or copyright or misappropriate any trade secret, provided however, that we shall have no responsibility or liability for any claim to the extent resulting from or arising out of (a) the use of the Services not in compliance with these Terms or applicable law; (b) the combination of the Services with any services that we did not provide; (c) the modification of the Services by any party other than us; or (d) the use of any version of the Services that is not the most up-to-date version.",
        ),
        p(
          `8.3 Either party claiming indemnification under this Section ("Indemnitee") shall: (i) provide the other party ("Indemnifying Party") with written notice of a claim promptly upon becoming aware thereof; (ii) allow Indemnifying Party to control the defense and settlement of the claim, provided that no settlement may be entered into without the consent of Indemnitee if such settlement would require any action on the part of Indemnitee and further provided that Indemnitee may engage its own counsel at its own expense; and (iii) reasonably cooperate with Indemnifying Party, at Indemnifying Party's expense, in the defense and settlement of the claim.`,
        ),
      ],
    },
    {
      id: "liability",
      heading: "9. Limitation of Liability",
      blocks: [
        p(
          "TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, PROVIDER (AND HIS/HER/ITS AFFILIATES OR ANY OF THEIR RESPECTIVE OFFICERS, EMPLOYEES, OR SUBCONTRACTORS) SHALL NOT BE RESPONSIBLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, PUNITIVE, OR CONSEQUENTIAL DAMAGES, WHETHER OR NOT SUCH DAMAGES ARE FORESEEABLE AND WHETHER OR NOT PROVIDER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR MAXIMUM AND AGGREGATE LIABILITY UNDER THESE TERMS AND UNDER ANY CAUSE OF ACTION WILL NOT EXCEED A CUMULATIVE AMOUNT OF USD $50.",
        ),
      ],
    },
    {
      id: "general",
      heading: "10. General",
      blocks: [
        p(
          "These Terms will take effect when you first use the Services and shall continue in full force and effect as long as you continue to use the Services. We reserve the right to suspend or terminate your access to the Services at any time, for any reason, with or without notice. These Terms constitute the entire agreement between us and you regarding our Services. We may assign our rights and obligations in these Terms to any third party. You may not assign any of your rights or obligations in these Terms to anyone else and any attempt to do so will be void. If either party waives any rights regarding any breach or default of these Terms, that waiver shall not be deemed to waive any other breach or default. The courts in the State of Delaware shall have exclusive jurisdiction over any disputes regarding these Terms. The laws of the State of Delaware shall govern these Terms without regard to the United Nations Convention on the International Sales of Goods. In the event that a court rules that a provision of these Terms is unenforceable, that provision shall be replaced with an enforceable provision which most closely achieves the effect of the original and the remaining terms of these Terms shall remain in full force and effect. Nothing in these Terms creates any agency, employment, joint venture, or partnership relationship between us and you, and nothing in these Terms enables you to act on our behalf. If we are required to provide notice to you hereunder, we may provide such notice to the contact details you provided when contacting us or registering for the Services.",
        ),
      ],
    },
  ],
};

export const privacy: LegalDoc = {
  title: "Privacy Notice",
  updated: "December 2026",
  description: "What personal data AngelB Beauty Studio collects, how it is used, and your rights.",
  intro: [
    p(
      "This Privacy Notice provides you with information about what personal data we collect about you, how and why we use it, with whom we share it, how we store it, and your rights with respect to your data. This Privacy Notice is meant to be read together with our Terms of Service, which you can find at angelb-beautystudio.com/legal/terms.",
    ),
    p(
      `We at AngelB Beauty Studio ("us", "we", or "our") recognize and respect the importance of maintaining the privacy of our customers or visitors. This Privacy Notice describes the types of information we collect from you when you visit our site and/or use our services thereon (such services, together with the site, the "services"). "You" means an individual using the services, and "personal data" means any information that refers, is related to, or is associated with an identified or identifiable individual or as otherwise may be defined by applicable law. This Privacy Notice details which personal data we collect when we provide the Services to you.`,
    ),
    p(
      "You have no legal obligation to provide us with any personal data. Note that if you do not provide us with certain personal data, we may not be able to provide you with some or all of the associated services.",
    ),
  ],
  sections: [
    {
      id: "data-we-collect",
      heading: "1. Personal Data We Collect",
      blocks: [
        p(
          "1.1 Communications. When you send us a message through the booking form on our site (which emails your request to us through our form provider, Web3Forms), by WhatsApp, phone, email or other means, request information from us, sign up for our email list, complete online forms, or contact us for any other reason we collect any data you provide, such as your name, company, email, and the content of your message.",
        ),
        p(
          "1.2 Activity and System Data (including Cookies). In addition, when you use the site, we may gather certain information automatically about your computer or mobile device, such as your operating system, your IP address, device ID, as well as your browsing history (e.g. the other sites you've visited before ours) and any other information regarding your use of our site. This data may be collected via essential cookies, which are necessary for the proper functioning of the site, as well as non-essential cookies, which you may choose to disable or remove at any time (for more information about the cookies we use and how to manage your preferences, see cookies section below).",
        ),
      ],
    },
    {
      id: "how-we-use",
      heading: "2. How We Use Your Personal Data",
      blocks: [
        p(
          "2.1 General. We and any of our trusted third-party subcontractors and service providers use the personal data we collect from and about you for any of the following purposes: (1) to provide you with the services; (2) to respond to your inquiries or requests, contact and communicate with you; (3) to develop new products or services and conduct analyses to improve our current content, products, and services; (4) to provide you with customized content, targeted offers, and advertising on the site, on other third-party sites or apps you may visit, or via e-mail; (5) to contact you with informational newsletters and promotional materials relating to our site and services; (6) to review the usage and operations of our site and services; (7) to use your data in an aggregated, non-specific format for analytical purposes (as detailed below); (8) to prevent fraud, protect the security of our site and services, and address any problems with the site and/or services; (9) to provide customer support; (10) for the management and strategy development of our business, including to act upon our customer retention efforts, including predicting customer preferences (including their desire to terminate their engagement with us) and identify trends and preferences in the market and among customers; and (11) if necessary, to establish, exercise, or defend our legal rights or those of others, including enforcing our Terms and this Privacy Notice, and for dispute resolution purposes.",
        ),
        p(
          "2.2 Statistical Information and Analytics. We and/or our service providers use analytics tools to collect and analyze information about the use of the services, such as how often users visit the site, what pages they visit when they do so, and what other sites and mobile applications they used prior to visiting the site. By analyzing the information we receive, we may compile statistical information across a variety of platforms and users. This helps us improve our services by allowing us to identify new trends and customer needs, which in turn allows us to consider new products and services or tailor existing products and services accordingly. As part of our use of analytic tools, we may use Google Analytics. You can find more information about how Google collects information and how you can control such use at policies.google.com/technologies/partner-sites.",
        ),
      ],
    },
    {
      id: "sharing",
      heading: "3. Sharing the Personal Data We Collect",
      blocks: [
        p("We share your information, including personal data, as follows:"),
        p(
          "3.1 Access-Holders. Access-holders who have access to personal data are personnel who have a need to know and process personal data in accordance with this Privacy Notice, and who are bound by confidentiality obligations towards us. It is hereby clarified that the identity and/or type of access-holders may change from time to time in accordance with our business needs. In case there is a material change in the types of access-holders, we will use commercially reasonable efforts to update you about such change.",
        ),
        p(
          "3.2 Affiliates. We share information, including your personal data, with our affiliated companies, where this is necessary to provide you with our products and services, and for business management purposes.",
        ),
        p(
          "3.3 Service Providers and Subcontractors. We disclose information, including personal data we collect from and/or about you, to our trusted service providers and subcontractors, who use such information to: (1) help us provide you with the services; (2) aid in their understanding of how users are using our services; (3) for the purpose of direct marketing (see above for more details).",
        ),
        {
          type: "table",
          head: ["Type of service", "Description", "Personal data shared"],
          rows: [
            [
              "Cloud Computing",
              "We use service providers that offer cloud computing services. They offer us space on their servers for us to store our files and programs, including your personal data.",
              "All personal data that we collect from you is stored on third party servers.",
            ],
            [
              "Customer Relationship Management (CRM)",
              "We use an external CRM tool to help us keep track of our customers and information related to them, including their personal data.",
              "Your name, company, position, email address, and phone number.",
            ],
            [
              "Email Marketing",
              "We use an independent vendor to send out marketing emails on our behalf.",
              "Your name and email address.",
            ],
            [
              "Bookkeeping Services",
              "We use the services of a third-party bookkeeping service to manage our financial transactions and records.",
              "Your name, age, marital status, position in the company, address, and bank account information.",
            ],
            [
              "Analytics Providers",
              "We use a service provider to assist us with analytics services.",
              "Data collected automatically through our site, including IP addresses and cookie information.",
            ],
            [
              "Online Advertising",
              "External service providers assist us in placement of online advertisements.",
              "Data collected automatically through our site, including IP addresses and cookie information.",
            ],
          ],
        },
        p(
          "3.4 International Transfers. By accepting this Privacy Notice, you acknowledge and agree that we may use subcontractors and service providers who are located in countries other than your own and may send them information we receive (including personal data). All of our subcontractors and service providers will be subject to non-disclosure and non-use obligations.",
        ),
        p(
          "3.5 Business Transfers. Your personal data may be disclosed as part of, or during negotiations of, any merger, sale of company assets or acquisition (including in cases of liquidation). In such case, your personal data shall continue being subject to the provisions of this Privacy Notice.",
        ),
        p(
          "3.6 Law Enforcement Related Disclosure. We may share your personal data with third parties: (i) if we believe in good faith that disclosure is appropriate to protect our or a third party's rights, property or safety (including the enforcement of the Terms and this Privacy Notice); (ii) as is necessary to comply with any legal and/or regulatory obligation; or (iii) when required by subpoena, court order or the order of another governmental or law enforcement authority.",
        ),
        p(
          "3.7 Legal Uses. We may use your personal data as required or permitted by any applicable law, for example, to comply with audit and other legal requirements.",
        ),
        p(
          "3.8 Advertisers. When you click on an ad, whether or not it's on our site, the relevant advertiser will be alerted that someone has visited the page on which the relevant advertisement was displayed, and may be able to identify that it was you by using certain mechanisms, like cookies. Advertisers are able to combine the personal data they collect independently with the personal data we share.",
        ),
      ],
    },
    {
      id: "security",
      heading: "4. Security",
      blocks: [
        p(
          "We make efforts to follow generally accepted industry standards to protect the personal data submitted to and collected by us, both during transmission and once we receive it. However, no method of transmission over the internet or method of electronic storage is 100% secure. Therefore, while we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security. As the security of information depends in part on the security of the computer you use to communicate with us and the security you use to protect user IDs and passwords, please take appropriate measures to protect this information.",
        ),
      ],
    },
    {
      id: "rights",
      heading: "5. Your Rights",
      blocks: [
        p(
          `Subject to applicable law, you may request to access any personal data you have provided to us and request that such personal data be corrected, updated, or deleted, including in accordance with applicable law. To make a request, contact us at ${CONTACT}.`,
        ),
      ],
    },
    {
      id: "retention",
      heading: "6. Data Retention",
      blocks: [
        p(
          "Subject to applicable law, we retain personal data as necessary for the purposes set forth above and then delete the personal data once we deem it is no longer necessary for these purposes. In some circumstances, however, we may store your personal data for longer periods of time, for instance where we are required to do so in accordance with legal, regulatory, tax, audit, accounting requirements and so that we have an accurate record of your dealings with us in the event of any complaints or challenges, or if we reasonably believe there is a prospect of litigation relating to your personal data or dealings.",
        ),
      ],
    },
    {
      id: "cookies",
      heading: "7. Cookies and Similar Technologies",
      blocks: [
        p(
          "We use cookies and similar technologies for a number of reasons, including to help personalize your experience and to personalize the ads we serve you. Third parties through which we provide the services and/or our business partners may be placing and reading cookies on your browser or using web beacons to collect information in the course of advertising being served on different websites. When visiting this site, you shall be notified of the use and placement of cookies and other similar technologies on your device as specified herein.",
        ),
        p(
          "7.1 What are Cookies? A cookie is a small piece of text that is sent to a user's browser or device. The browser provides this piece of text to the device of the originating user when this user returns.",
        ),
        p('7.1.1 A "session cookie" is temporary and will remain on your device until you leave the site.'),
        p(
          '7.1.2 A "persistent" cookie may be used to help save your settings and customizations across visits. It will remain on your device until you delete it.',
        ),
        p(
          "7.1.3 First-party cookies are placed by us, while third-party cookies may be placed by a third party. We use both first- and third-party cookies.",
        ),
        p(
          '7.1.4 We may use the terms "cookies" to refer to all technologies that we may use to store data in your browser or device or that collect information or help us identify you in the manner described above, such as web beacons or "pixel tags".',
        ),
        p("7.2 How We Use Cookies. We use cookies and similar technologies for a number of reasons, as specified below."),
        p(
          "The specific names and types of the cookies, web beacons, and other similar technologies we use may change from time to time. However, the cookies we use generally fall into one of the following categories:",
        ),
        {
          type: "table",
          head: ["Type of cookie", "Why we use these cookies"],
          rows: [
            [
              "Necessary",
              "These cookies are necessary in order to allow the site to work correctly. They enable you to access the site, move around, and access different services, features, and tools. Examples include remembering previous actions (e.g. entered text) when navigating back to a page in the same session. These cookies cannot be disabled.",
            ],
            [
              "Functionality",
              "These cookies remember your settings and preferences and the choices you make (such as language or regional preferences) in order to help us personalize your experience and offer you enhanced functionality and content.",
            ],
            [
              "Security",
              "These cookies can help us identify and prevent security risks. They may be used to store your session information to prevent others from changing your password without your login information.",
            ],
            [
              "Performance/Analytics",
              "These cookies can help us collect information to help us understand how you use our site, for example whether you have viewed messages or specific pages and how long you spent on each page. This helps us improve the performance of our site.",
            ],
            [
              "Advertising",
              "These cookies are placed in order to deliver content, including ads relevant and meaningful to you and your interests. They may also be used to deliver targeted advertising or to limit the number of times you see an advertisement. This can help us track how efficient advertising campaigns are, both for our own services and for other websites. Such cookies may track your browsing habits and activity when visiting our site and those of third parties.",
            ],
          ],
        },
        p(
          "7.3 How to Adjust Your Preferences. Most web browsers are initially configured to accept cookies, but you can change this setting so your browser either refuses all cookies or informs you when a cookie is being sent. In addition, you are free to delete any existing cookies at any time. Please note that some features of the services may not function properly when cookies are disabled or removed. For example, if you delete cookies that store your account information or preferences, you will be required to input these each time you visit.",
        ),
        p(
          '7.4 Do Not Track Signals. Some web browsers offer a "Do Not Track" ("DNT") setting or similar mechanisms that let you signal that you do not want your online activities tracked over time and across third-party websites or online services. Because there is not yet a common industry standard for recognizing or honoring DNT signals, our site does not currently respond to DNT signals or similar mechanisms. As described in this Privacy Notice, we and third parties, including our advertising and analytics service providers, may collect personal data about your online activities over time and across different websites or online services when you use our site. You can manage non-essential cookies as described in Section 7.3 above.',
        ),
      ],
    },
    {
      id: "third-parties",
      heading: "8. Third-Party Applications and Services",
      blocks: [
        p(
          "All use of third-party applications or services is at your own risk and subject to such third party's terms and privacy policies. We do not take any responsibility for the performance of other services.",
        ),
      ],
    },
    {
      id: "communications",
      heading: "9. Communications",
      blocks: [
        p(
          `We reserve the right to send you service-related communications, including service announcements and administrative messages, without offering you the opportunity to opt out of receiving them. Should you not wish to receive such communications, please contact us at ${CONTACT}.`,
        ),
      ],
    },
    {
      id: "children",
      heading: "10. Children",
      blocks: [
        p(
          "We do not knowingly collect personal data from children under the age of eighteen (18). In the event that you become aware that an individual under the age of eighteen (18) has enrolled without parental permission, please advise us immediately.",
        ),
      ],
    },
    {
      id: "changes",
      heading: "11. Changes to the Privacy Notice",
      blocks: [
        p(
          "We may update this Privacy Notice from time to time to keep it up to date with legal requirements and the way we operate our business, and we will place any updates on this webpage. Please come back to this page every now and then to make sure you are familiar with the latest version. If we make material changes to this Privacy Notice, we will seek to inform you by notice on our site or via email.",
        ),
      ],
    },
    {
      id: "questions",
      heading: "12. Comments and Questions",
      blocks: [
        p(
          `If you have any comments or questions about this Privacy Notice or if you wish to exercise any of your legal rights as set out herein, please contact us at ${CONTACT}.`,
        ),
      ],
    },
  ],
};
