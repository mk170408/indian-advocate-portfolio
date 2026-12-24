/* ==========================================================================
   SITE CONFIGURATION — Centralized Editable Settings
   Edit the placeholder values below to personalize all 8 pages at once.
   Note: Never fabricate credentials, Bar Council numbers, or case outcomes.
   ========================================================================== */

window.SITE_CONFIG = {
  // Brand & Advocate Identity
  brandName: "[Advocate Name]",
  brandSubtitle: "Advocate & Legal Counsel",
  firmShortName: "Chambers of [Advocate Name]",
  tagline: "Committed to Justice. Dedicated to Your Rights.",
  barCouncilPlaceholder: "[State Bar Council Enrolment No. — e.g., MAH/XXXX/YYYY]",
  courtJurisdictionPlaceholder: "[District Courts / High Court / Tribunals — Edit Here]",
  establishedPlaceholder: "[Year of Enrolment]",

  // Contact Details (Placeholders — update before publishing)
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneHref: "tel:+91XXXXXXXXXX",
  emailDisplay: "advocate@example.com",
  emailHref: "mailto:advocate@example.com",
  whatsappNumber: "91XXXXXXXXXX", // Country code + number, digits only (no + or spaces)
  whatsappMessage: "Hello, I would like to enquire regarding a legal consultation appointment.",
  officeAddress: "[Chamber / Office No., Building Name, Street, City, State – PIN Code]",
  officeHours: "Mon – Sat: 10:00 AM – 6:30 PM (By Prior Appointment)",

  // Social & External Profiles
  advocateLinkedIn: "https://www.linkedin.com/",
  googleMapsEmbedUrl: "", // Paste Google Maps iframe embed URL here (https://www.google.com/maps/embed?...)

  // Optional EmailJS Integration (leave blank until configured)
  // Documentation: https://www.emailjs.com/docs/
  emailJS: {
    enabled: false,
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
  },

  // Footer Designer Credit (Displayed on every page)
  designerCredit: {
    prefix: "Designed & Developed By",
    name: "Manushri Kale",
    linkedinUrl: "https://www.linkedin.com/in/manushri-kale-653404357?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },

  // Disclaimer Notice
  disclaimerShort:
    "Website content is provided solely for general informational purposes and does not constitute legal advice or establish an advocate-client relationship.",

  // Practice Areas Data (powers interactive detail modal on practice-areas.html)
  practiceAreas: [
    {
      id: "criminal-law",
      title: "Criminal Law",
      icon: "bi-shield-shaded",
      category: "Litigation & Defence",
      summary: "Representation and legal advisory across criminal proceedings, bail applications, trial preparation, and statutory remedies.",
      assistance: [
        "Anticipatory and regular bail applications",
        "Criminal trial representation and defence strategy",
        "Quashing petitions and revision applications",
        "Advisory on FIRs, charge-sheets, and summons"
      ],
      details:
        "Criminal matters require careful scrutiny of procedural safeguards, evidentiary records, and statutory timelines. Chambers provide objective assessment and representation before Magistrate Courts, Sessions Courts, and High Courts as applicable, strictly in accordance with the facts of each matter and applicable criminal statutes."
    },
    {
      id: "civil-litigation",
      title: "Civil Litigation",
      icon: "bi-bank2",
      category: "Dispute Resolution",
      summary: "Representation in civil suits, injunctions, recovery proceedings, declarations, and appellate litigation before civil courts.",
      assistance: [
        "Declaratory suits and permanent injunctions",
        "Money recovery and summary suits",
        "Execution petitions and civil appeals",
        "Specific performance and breach of contract claims"
      ],
      details:
        "Civil litigation covers private rights, contractual obligations, and equitable relief. Assistance includes drafting pleadings, evaluating documentary evidence, filing interlocutory applications, and representing parties throughout trial and appellate stages."
    },
    {
      id: "family-matrimonial",
      title: "Family and Matrimonial Law",
      icon: "bi-people",
      category: "Personal Law",
      summary: "Sensitive, confidential guidance in matrimonial disputes, maintenance matters, child custody, and family settlements.",
      assistance: [
        "Mutual consent and contested divorce proceedings",
        "Maintenance and alimony applications",
        "Child custody, visitation, and guardianship",
        "Mediation support and domestic violence matters"
      ],
      details:
        "Family disputes often benefit from dignified communication and structured legal preparation. Support is offered with confidentiality across personal laws applicable in India, covering both negotiated settlements and representation before Family Courts."
    },
    {
      id: "property-real-estate",
      title: "Property and Real Estate Law",
      icon: "bi-building",
      category: "Property & Conveyancing",
      summary: "Due diligence, title verification, property dispute resolution, partition suits, and conveyance documentation.",
      assistance: [
        "Title search and property document review",
        "Sale deeds, gift deeds, lease deeds, and MoUs",
        "Partition suits and boundary/possession disputes",
        "Landlord-tenant and society-related disputes"
      ],
      details:
        "Real estate transactions and disputes carry significant financial implications. Advisory spans pre-purchase verification, drafting of conveyance instruments, and litigation involving ownership, possession, easements, and inheritance."
    },
    {
      id: "corporate-business",
      title: "Corporate and Business Law",
      icon: "bi-briefcase",
      category: "Commercial Advisory",
      summary: "Practical legal counsel for startups, SMEs, partnerships, and commercial entities on contracts, compliance, and disputes.",
      assistance: [
        "Commercial contracts and vendor agreements",
        "Partnership deeds, LLP agreements, and NDAs",
        "Shareholder advisory and corporate governance",
        "Commercial dispute resolution and arbitration"
      ],
      details:
        "Businesses rely on clear legal frameworks to reduce operational friction and manage contractual risk. Support includes drafting and reviewing day-to-day commercial documentation and representing business interests in commercial disputes."
    },
    {
      id: "consumer-protection",
      title: "Consumer Protection Law",
      icon: "bi-bag-check",
      category: "Statutory Remedies",
      summary: "Legal representation in consumer complaints involving deficiency in service, defective goods, and unfair trade practices.",
      assistance: [
        "Drafting and issuing pre-complaint legal notices",
        "Filing complaints before District and State Commissions",
        "Builder delay, insurance, and banking service disputes",
        "Defence representation for businesses and service providers"
      ],
      details:
        "Under the Consumer Protection Act, 2019, individuals and businesses have structured forums to seek redressal. Guidance covers evaluating jurisdiction, limitation periods, supporting invoices, and drafting factual complaints or written versions."
    },
    {
      id: "labour-employment",
      title: "Labour and Employment Law",
      icon: "bi-person-badge",
      category: "Workplace Advisory",
      summary: "Advisory on employment contracts, workplace policies, termination disputes, and statutory labour compliance.",
      assistance: [
        "Employment agreements and HR policy drafting",
        "Wrongful termination and dues recovery notices",
        "Non-compete, confidentiality, and severance review",
        "Representation before Labour Courts and Tribunals"
      ],
      details:
        "Workplace relationships require balancing statutory protections with clear contractual terms. Services cover drafting employment terms, responding to show-cause notices, and handling disputes relating to wages, gratuity, or termination."
    },
    {
      id: "documentation-drafting",
      title: "Documentation and Legal Drafting",
      icon: "bi-file-earmark-text",
      category: "Non-Litigation",
      summary: "Precision drafting and vetting of legal notices, affidavits, agreements, wills, powers of attorney, and deeds.",
      assistance: [
        "Legal notices and formal replies",
        "Wills, probate petitions, and family arrangements",
        "General and special Powers of Attorney",
        "Affidavits, indemnity bonds, and undertakings"
      ],
      details:
        "Thoughtfully drafted documents minimize ambiguity and prevent costly disputes. Every instrument is prepared after reviewing the client's factual instructions, relevant Indian stamp and registration norms, and applicable statutory provisions."
    },
    {
      id: "banking-financial",
      title: "Banking and Financial Disputes",
      icon: "bi-coin",
      category: "Financial & Recovery",
      summary: "Legal assistance in loan disputes, SARFAESI notices, debt recovery proceedings, and financial contract matters.",
      assistance: [
        "Responses to statutory notices from banks and NBFCs",
        "Loan agreement and guarantee review",
        "Debt Recovery Tribunal (DRT) representation",
        "One-time settlement advisory and documentation"
      ],
      details:
        "Financial disputes involve strict statutory timelines and documentation. Assistance includes reviewing sanction letters and security agreements, responding to recovery notices, and representing clients before appropriate tribunals and civil courts."
    },
    {
      id: "constitutional-administrative",
      title: "Constitutional and Administrative Law",
      icon: "bi-columns-gap",
      category: "Public Law",
      summary: "Writ remedies, service matters, and challenges to administrative actions before High Courts and statutory tribunals.",
      assistance: [
        "Writ petitions under Articles 226 and 227",
        "Administrative and regulatory order challenges",
        "Government service and disciplinary matters",
        "Fundamental rights and procedural fairness review"
      ],
      details:
        "Public law remedies provide oversight of administrative and statutory authorities. Representation focuses on careful legal research, concise pleadings, and constitutional principles governing fairness, jurisdiction, and natural justice."
    },
    {
      id: "cheque-bounce",
      title: "Cheque Bounce Cases",
      icon: "bi-receipt-cutoff",
      category: "Negotiable Instruments",
      summary: "Handling statutory notices, complaints, and defence under Section 138 of the Negotiable Instruments Act, 1881.",
      assistance: [
        "Statutory demand notices within limitation periods",
        "Filing criminal complaints under Section 138 NI Act",
        "Defence representation and evidence preparation",
        "Compounding and negotiated settlement support"
      ],
      details:
        "Dishonour of cheque proceedings carry strict statutory deadlines for issuing notices and filing complaints. Legal assistance ensures procedural accuracy, proper collation of bank memos and invoices, and structured courtroom representation."
    },
    {
      id: "legal-consultation",
      title: "Legal Consultation",
      icon: "bi-chat-left-text",
      category: "Advisory",
      summary: "Structured one-on-one consultations to evaluate legal questions, review papers, and outline available procedural options.",
      assistance: [
        "In-person, phone, or scheduled online consultations",
        "Preliminary document and notice evaluation",
        "Procedural roadmap and forum identification",
        "Second legal opinion on pending matters"
      ],
      details:
        "An initial consultation helps clarify facts, applicable Indian laws, limitation considerations, and practical next steps before committing to formal legal action or litigation."
    }
  ],

  // Legal Insights Educational Sample Articles (clearly labeled educational — NOT legal advice)
  insights: [
    {
      id: "ni-act-138-basics",
      category: "Criminal Law",
      date: "Educational Guide",
      readTime: "4 min read",
      image: "assets/images/legal-drafting.jpg",
      title: "Understanding Statutory Timelines in Cheque Dishonour Matters",
      excerpt: "An overview of key notice and filing windows generally prescribed under Section 138 of the Negotiable Instruments Act, 1881.",
      disclaimer: "Educational summary only — statutory applicability depends on exact dates and facts.",
      content: [
        "Under Section 138 of the Negotiable Instruments Act, 1881, specific statutory steps govern proceedings relating to the dishonour of a cheque issued for a legally enforceable debt or liability.",
        "In general terms, a cheque must be presented within its validity period. Once a bank issues a return memo, the payee is typically required to issue a written statutory demand notice within 30 days of receiving information of dishonour.",
        "If the drawer does not make payment within 15 days of receiving the demand notice, a complaint may generally be filed before the competent Magistrate within one month from the expiry of that 15-day period, subject to applicable judicial precedents on condonation of delay.",
        "Because limitation rules and jurisdiction depend closely on documentary proof—such as postal receipts, delivery tracking, and bank memos—individuals facing such issues should consult a qualified advocate with original documents."
      ]
    },
    {
      id: "property-due-diligence",
      category: "Property Law",
      date: "Educational Guide",
      readTime: "5 min read",
      image: "assets/images/hero-chambers.jpg",
      title: "Checklist: Essential Documents to Review Before Purchasing Property",
      excerpt: "A general educational checklist highlighting common records reviewed during title verification and real estate due diligence in India.",
      disclaimer: "Property laws and municipal requirements vary by Indian State.",
      content: [
        "Purchasing immovable property involves verifying both ownership lineage and regulatory compliance. A structured document review helps buyers identify potential encumbrances early.",
        "Commonly reviewed documents include the chain of previous sale deeds (title flow), the current Encumbrance Certificate (EC), revenue or municipal mutation records (such as 7/12 extracts or khata records depending on the state), and property tax receipts.",
        "Where applicable, approved building plans, completion/occupancy certificates, society share certificates, no-objection certificates (NOCs), and project registration details under RERA are also examined.",
        "This checklist is purely illustrative. Requirements differ across urban, rural, freehold, leasehold, and co-operative housing properties, so independent title verification by a local practitioner is recommended prior to execution."
      ]
    },
    {
      id: "civil-vs-criminal",
      category: "Legal Awareness",
      date: "Educational Guide",
      readTime: "3 min read",
      image: "assets/images/courtroom-architecture.jpg",
      title: "Civil Disputes vs. Criminal Proceedings: Key Differences Explained",
      excerpt: "A foundational overview explaining how remedies, burden of proof, and court forums differ between civil and criminal law in India.",
      disclaimer: "General legal awareness material; not tailored to any individual case.",
      content: [
        "In the Indian legal system, disputes broadly fall under civil or criminal frameworks, though certain factual situations can give rise to both types of proceedings independently.",
        "Civil law generally addresses private rights and obligations—such as contracts, property ownership, family matters, and monetary recovery—where remedies commonly include compensation, injunctions, or specific performance.",
        "Criminal law addresses offences defined by statute against society and public order. Proceedings are generally evaluated under a stricter standard of proof ('beyond reasonable doubt') compared to the civil standard ('preponderance of probabilities').",
        "Choosing the appropriate forum and remedy requires analysing the underlying facts, documentary evidence, and statutory provisions applicable to the dispute."
      ]
    },
    {
      id: "contract-drafting-basics",
      category: "Corporate Law",
      date: "Educational Guide",
      readTime: "4 min read",
      image: "assets/images/legal-library.jpg",
      title: "Key Clauses Every Commercial Agreement Should Clearly Define",
      excerpt: "Why precise language on scope, payment terms, termination, confidentiality, and dispute resolution helps reduce business friction.",
      disclaimer: "Educational template overview; not a substitute for contract review.",
      content: [
        "Well-drafted commercial agreements act as practical roadmaps for business relationships rather than merely formal paperwork.",
        "Core clauses typically deserving close review include: precise scope of deliverables, payment milestones and late-payment terms, intellectual property ownership, confidentiality obligations, indemnity and limitation of liability, termination rights, and notice procedures.",
        "Equally important is the dispute resolution and governing law clause—specifying jurisdiction, negotiation/mediation steps, or arbitration seat where appropriate.",
        "Stamp duty requirements in India vary by state and document type, so reviewing execution formalities before signing is always advisable."
      ]
    },
    {
      id: "consumer-act-overview",
      category: "Consumer Law",
      date: "Educational Guide",
      readTime: "4 min read",
      image: "assets/images/advocate-profile.jpg",
      title: "Overview of Consumer Redressal Forums Under the 2019 Act",
      excerpt: "How pecuniary jurisdiction, e-filing concepts, and written documentation generally operate under India's Consumer Protection Act, 2019.",
      disclaimer: "Jurisdictional limits are subject to statutory rules and amendments.",
      content: [
        "The Consumer Protection Act, 2019 replaced the 1986 legislation to modernize consumer grievance redressal, covering both offline and e-commerce transactions.",
        "Complaints regarding defective goods, deficiency in services, or unfair trade practices may be brought before District, State, or National Consumer Disputes Redressal Commissions depending on the value of goods or services paid as consideration and applicable statutory rules.",
        "Maintaining clear records—invoices, warranty cards, email exchanges, service tickets, and legal notices—is essential when presenting or defending a consumer dispute.",
        "Because limitation periods (generally two years from the cause of action) and pecuniary rules are governed by statute and notified amendments, consult current official rules or legal counsel before filing."
      ]
    },
    {
      id: "legal-notice-purpose",
      category: "Legal Updates",
      date: "Educational Guide",
      readTime: "3 min read",
      image: "assets/images/legal-drafting.jpg",
      title: "What to Do If You Receive a Formal Legal Notice",
      excerpt: "Practical, calm first steps when responding to a legal notice—preserving documents, checking dates, and seeking timely counsel.",
      disclaimer: "General informational guidance only.",
      content: [
        "Receiving a formal legal notice does not necessarily mean a court case has already been filed; in many matters, it serves as formal written communication stating a claim, demand, or statutory precondition.",
        "Recommended initial steps include keeping the original envelope (to verify the date of receipt), reading the notice carefully without reacting impulsively, gathering relevant contracts, payment proofs, or messages, and noting any stated response timeline.",
        "Ignoring a statutory notice—particularly in cheque dishonour, tenancy, or debt recovery matters—can carry legal consequences. Seeking a timely consultation helps assess whether a structured reply, negotiation, or preventive step is appropriate."
      ]
    }
  ]
};
