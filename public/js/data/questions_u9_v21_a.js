// Unit 9 Expansion Pack A (v2.1): +90 New Questions for Stars 1, 2, 3
// Star 1: +30 (7 sp, 7 mcq, 8 fb, 8 mt)
// Star 2: +30 (8 sp, 8 mcq, 7 fb, 7 mt)
// Star 3: +30 (7 sp, 7 mcq, 8 fb, 8 mt)

export const QUESTIONS_U9_V21_A = [
  // =========================================================================
  // UNIT 9 — 1-STAR EXPANSION (+30: 7 sp, 7 mcq, 8 fb, 8 mt)
  // =========================================================================
  {
    id: "u9_1_sp_06", unit: 9, stars: 1, type: "spelling", topic: "9.1 Factors",
    prompt: "Spell the global computer network whose rapid development lets businesses trade online anytime, anywhere.",
    answer: "Internet",
    explanation: "The rapid development of the Internet and communication networks drives economic globalisation."
  },
  {
    id: "u9_1_sp_07", unit: 9, stars: 1, type: "spelling", topic: "9.1 Factors",
    prompt: "Spell the goods carried by planes, ships or trucks across countries (e.g., air ______).",
    answer: "cargo",
    explanation: "Air cargo transports goods rapidly across continents, supporting global trade."
  },
  {
    id: "u9_1_sp_08", unit: 9, stars: 1, type: "spelling", topic: "9.1 Organisations",
    prompt: "Spell the state of being extremely poor that the World Bank aims to reduce globally.",
    answer: "poverty",
    explanation: "The World Bank aims to facilitate fair development, reduce poverty and promote prosperity."
  },
  {
    id: "u9_1_sp_09", unit: 9, stars: 1, type: "spelling", topic: "9.2 HK as IFC",
    prompt: "Spell the person who puts money into stocks, bonds or businesses hoping to earn a return.",
    answer: "investor",
    accept: ["investor", "investors"],
    explanation: "Hong Kong's free capital flow, simple low taxes and sound legal system attract global investors."
  },
  {
    id: "u9_1_sp_10", unit: 9, stars: 1, type: "spelling", topic: "9.2 HK Geography",
    prompt: "Spell the entrance passage role Hong Kong plays for Mainland investors entering global markets (a ______).",
    answer: "gateway",
    explanation: "Hong Kong is the country's southern gateway and a springboard for foreign investors into the Mainland."
  },
  {
    id: "u9_1_sp_11", unit: 9, stars: 1, type: "spelling", topic: "9.1 Negative Impacts",
    prompt: "Spell the money paid to workers for their work (globalisation can drive ______ down in low-cost factories).",
    answer: "wages",
    accept: ["wages", "wage"],
    explanation: "When firms move factories to cut costs, local factories may offer very low wages to attract foreign investment."
  },
  {
    id: "u9_1_sp_12", unit: 9, stars: 1, type: "spelling", topic: "9.2 Challenges",
    prompt: "Spell the innovative Mainland city bordering Hong Kong (alongside Shanghai) that is developing fast in finance and tech.",
    answer: "Shenzhen",
    explanation: "Shanghai and Shenzhen are major Mainland cities that both compete and cooperate with Hong Kong."
  },

  {
    id: "u9_1_mcq_06", unit: 9, stars: 1, type: "mcq", topic: "9.1 Characteristics",
    prompt: "A shopper in Australia walks into a store owned by a European clothing brand and buys a jacket. Which characteristic of economic globalisation is this?",
    options: [
      "Sale of goods and services worldwide",
      "Trade barrier",
      "Foreign exchange control",
      "Economic deflation"
    ],
    answerIndex: 0,
    explanation: "Enterprises open shops around the world to sell their goods and services directly to overseas consumers."
  },
  {
    id: "u9_1_mcq_07", unit: 9, stars: 1, type: "mcq", topic: "9.1 Characteristics",
    prompt: "Foreign clothing manufacturers buy high-quality, affordable cotton directly from farms in Brazil. Which characteristic of globalisation is shown?",
    options: [
      "Global sourcing of raw materials",
      "International talent mobility",
      "Local protectionism",
      "Tariff increase"
    ],
    answerIndex: 0,
    explanation: "Global sourcing of raw materials means buying cheaper or higher-quality inputs from around the world."
  },
  {
    id: "u9_1_mcq_08", unit: 9, stars: 1, type: "mcq", topic: "9.1 Positive Impacts",
    prompt: "A foreign carmaker opens a new manufacturing plant in a developing country, hiring thousands of local skilled workers. Which positive impact of globalisation is this?",
    options: [
      "Brings more job opportunities",
      "Increases risk of financial crises",
      "Reduces consumer choices",
      "Closes local transport links"
    ],
    answerIndex: 0,
    explanation: "When foreign enterprises expand or relocate production lines, they create job opportunities for local workers."
  },
  {
    id: "u9_1_mcq_09", unit: 9, stars: 1, type: "mcq", topic: "9.2 IFC Characteristics",
    prompt: "Which of the following is NOT one of the five characteristics of an international financial centre?",
    options: [
      "Booming economic activities",
      "Free flow of capital",
      "Availability of talents",
      "Strict foreign exchange controls banning money transfers"
    ],
    answerIndex: 3,
    explanation: "An IFC requires FREE flow of capital with NO foreign exchange controls."
  },
  {
    id: "u9_1_mcq_10", unit: 9, stars: 1, type: "mcq", topic: "9.1 Organisations",
    prompt: "Which international organisation provides financial support to developing countries to reduce poverty and promote fair development?",
    options: [
      "World Bank",
      "World Health Organization",
      "International Air Transport Association",
      "Local Chamber of Commerce"
    ],
    answerIndex: 0,
    explanation: "The World Bank (founded 1944) reduces poverty and funds fair development in developing countries."
  },
  {
    id: "u9_1_mcq_11", unit: 9, stars: 1, type: "mcq", topic: "9.2 Future Opportunities",
    prompt: "Managing bank accounts, making cross-border payments and applying for loans anytime via a smartphone app is an example of:",
    options: [
      "Fintech (financial technology)",
      "Primary production",
      "Salt flat farming",
      "Trade embargo"
    ],
    answerIndex: 0,
    explanation: "Fintech uses the Internet and technology to deliver fast, convenient financial services anytime, anywhere."
  },
  {
    id: "u9_1_mcq_12", unit: 9, stars: 1, type: "mcq", topic: "9.1 Negative Impacts",
    prompt: "A local toy shop closes down because imported foreign toys are much cheaper. Which negative impact of economic globalisation does this illustrate?",
    options: [
      "Affects local industries through external competition",
      "Provides more consumer choices",
      "Promotes international talent mobility",
      "Improves telecommunications"
    ],
    answerIndex: 0,
    explanation: "Opening up markets exposes local businesses to intense price competition from imported goods."
  },

  {
    id: "u9_1_fb_06", unit: 9, stars: 1, type: "fill_blank", topic: "9.1 Globalisation",
    prompt: "Economic globalisation refers to the free movement of goods, services, ______ and labour force across countries.",
    answer: "capital",
    accept: ["capital", "money", "funds"],
    explanation: "Goods, services, capital and labour force are the four flows defining economic globalisation."
  },
  {
    id: "u9_1_fb_07", unit: 9, stars: 1, type: "fill_blank", topic: "9.1 Factors",
    prompt: "International economic organisations work to remove trade ______ (such as tariffs) and promote fair trade.",
    answer: "barriers",
    accept: ["barriers", "barrier", "restrictions"],
    explanation: "The WTO and similar organisations set up agreements to remove trade barriers and restrictions."
  },
  {
    id: "u9_1_fb_08", unit: 9, stars: 1, type: "fill_blank", topic: "9.1 Positive Impacts",
    prompt: "Because goods from all over the world are sold globally, consumers enjoy a greater variety of ______.",
    answer: "choices",
    accept: ["choices", "choice", "products", "options"],
    explanation: "Providing more choices to consumers is one of the three positive impacts of economic globalisation."
  },
  {
    id: "u9_1_fb_09", unit: 9, stars: 1, type: "fill_blank", topic: "9.2 HK as IFC",
    prompt: "Hong Kong has a simple tax system with ______ tax rates and few tax types, helping companies keep operating costs low.",
    answer: "low",
    accept: ["low"],
    explanation: "Simple tax rules and low tax rates let businesses retain larger profits, attracting foreign investors."
  },
  {
    id: "u9_1_fb_10", unit: 9, stars: 1, type: "fill_blank", topic: "9.2 IFC Characteristics",
    prompt: "An international financial centre attracts a deep pool of professional ______ in law, accounting, insurance and finance.",
    answer: "talents",
    accept: ["talents", "talent", "workers", "professionals"],
    explanation: "Availability of finance-related talents is one of the five core characteristics of an IFC."
  },
  {
    id: "u9_1_fb_11", unit: 9, stars: 1, type: "fill_blank", topic: "9.1 Negative Impacts",
    prompt: "A stock market crash in one country can spread rapidly and trigger a global ______ crisis.",
    answer: "financial",
    accept: ["financial", "economic"],
    explanation: "Economic interdependence increases the risk of cross-border global financial crises."
  },
  {
    id: "u9_1_fb_12", unit: 9, stars: 1, type: "fill_blank", topic: "9.2 Belt & Road",
    prompt: "The Belt and Road Initiative involves massive ______ projects (such as railways and ports) that need huge financing.",
    answer: "infrastructure",
    accept: ["infrastructure"],
    explanation: "Large-scale infrastructure projects along the Belt and Road create huge financing opportunities for HK."
  },
  {
    id: "u9_1_fb_13", unit: 9, stars: 1, type: "fill_blank", topic: "9.1 Factors",
    prompt: "Better ______ (such as fast air cargo and shipping) speeds up travel and reduces delivery costs worldwide.",
    answer: "transportation",
    accept: ["transportation", "transport", "logistics"],
    explanation: "Development of transportation is one of the four factors driving economic globalisation."
  },

  {
    id: "u9_1_mt_06", unit: 9, stars: 1, type: "matching", topic: "9.1 Characteristics",
    prompt: "Match each everyday scene to its economic globalisation characteristic.",
    pairs: [
      { left: "Opening brand stores in 50 countries", right: "Sale of goods worldwide" },
      { left: "Buying coffee beans from South America", right: "Global sourcing of raw materials" },
      { left: "Listing shares on overseas stock markets", right: "International capital flows" }
    ],
    explanation: "Worldwide retail, raw-material sourcing and cross-border listings are core signs of globalisation."
  },
  {
    id: "u9_1_mt_07", unit: 9, stars: 1, type: "matching", topic: "9.1 Positive vs Negative",
    prompt: "Match each headline to whether it is a Positive or Negative impact of globalisation.",
    pairs: [
      { left: "Global trade boosts world GDP", right: "Positive: Promotes global economy" },
      { left: "New foreign factories hire locals", right: "Positive: Brings job opportunities" },
      { left: "Workers paid too little with poor safety", right: "Negative: Damages interests of labour" }
    ],
    explanation: "Unit 9 contrasts three positive impacts against three negative impacts of economic globalisation."
  },
  {
    id: "u9_1_mt_08", unit: 9, stars: 1, type: "matching", topic: "9.2 HK Advantages",
    prompt: "Match each Hong Kong strength to why foreign investors love it.",
    pairs: [
      { left: "No foreign exchange control", right: "Easy to move money in and out" },
      { left: "Low & simple taxes", right: "Keeps business costs down" },
      { left: "Common law & clear rules", right: "Gives investors strong legal confidence" }
    ],
    explanation: "Free capital, low taxes and trusted legal systems are pillars of Hong Kong's IFC success."
  },
  {
    id: "u9_1_mt_09", unit: 9, stars: 1, type: "matching", topic: "9.2 Future Opportunities",
    prompt: "Match each future move for Hong Kong to its goal.",
    pairs: [
      { left: "Attract fintech companies", right: "Upgrade banking & payment tech" },
      { left: "Host international financial forums", right: "Open up Middle East & ASEAN markets" },
      { left: "Join Belt & Road financing", right: "Raise funds for cross-border projects" }
    ],
    explanation: "Fintech, new markets and Belt & Road help Hong Kong stay competitive globally."
  },
  {
    id: "u9_1_mt_10", unit: 9, stars: 1, type: "matching", topic: "9.1 Organisations",
    prompt: "Match each acronym to its full international organisation name.",
    pairs: [
      { left: "WTO", right: "World Trade Organization" },
      { left: "IMF", right: "International Monetary Fund" },
      { left: "MNC", right: "Multinational Corporation" }
    ],
    explanation: "WTO, IMF and MNCs are essential terms throughout Unit 9."
  },
  {
    id: "u9_1_mt_11", unit: 9, stars: 1, type: "matching", topic: "9.2 Global IFCs",
    prompt: "Match each global financial hub to a textbook highlight.",
    pairs: [
      { left: "New York", right: "Two largest stock exchanges by market value" },
      { left: "London", right: "Long-established insurance & forex hub" },
      { left: "Singapore", right: "600+ financial institutions & 3,000+ pros" }
    ],
    explanation: "Unit 9 introduces New York, London and Singapore alongside Hong Kong as premier IFCs."
  },
  {
    id: "u9_1_mt_12", unit: 9, stars: 1, type: "matching", topic: "9.2 HK Roles",
    prompt: "Match each Hong Kong positioning slogan to its meaning.",
    pairs: [
      { left: "Rooted in Motherland", right: "Deeply connected to the Mainland market" },
      { left: "Facing the world", right: "Connected to global investors & markets" },
      { left: "Super-connector", right: "Bridges Mainland & Belt and Road nations" }
    ],
    explanation: "Hong Kong's dual connection to the Mainland and the world is its signature competitive edge."
  },
  {
    id: "u9_1_mt_13", unit: 9, stars: 1, type: "matching", topic: "9.1 Supply Chains",
    prompt: "Match each McDonald's ingredient to where Unit 9 says it is sourced from.",
    pairs: [
      { left: "Potatoes", right: "USA" },
      { left: "Coffee beans", right: "The Americas" },
      { left: "Orange juice", right: "The Netherlands" }
    ],
    explanation: "McDonald's sources ingredients worldwide to ensure quality and steady supply."
  },

  // =========================================================================
  // UNIT 9 — 2-STAR EXPANSION (+30: 8 sp, 8 mcq, 7 fb, 7 mt)
  // =========================================================================
  {
    id: "u9_2_sp_06", unit: 9, stars: 2, type: "spelling", topic: "9.1 Organisations",
    prompt: "Spell the state of wealth, thriving growth and success promoted by the World Bank and IMF.",
    answer: "prosperity",
    explanation: "Both the World Bank and IMF aim to promote sustainable growth and prosperity for members."
  },
  {
    id: "u9_2_sp_07", unit: 9, stars: 2, type: "spelling", topic: "9.1 Negative Impacts",
    prompt: "Spell the legal safeguards for worker wages and safety (cheap factories may lack adequate labour ______).",
    answer: "protection",
    explanation: "Shifting low-skilled production to the cheapest regions can mean inadequate labour protection."
  },
  {
    id: "u9_2_sp_08", unit: 9, stars: 2, type: "spelling", topic: "9.2 HK as IFC",
    prompt: "Spell the professional field of managing financial records and audits (one of HK's key talent pools).",
    answer: "accounting",
    explanation: "Hong Kong has over 6,700 accounting, bookkeeping, auditing and tax advisory professionals."
  },
  {
    id: "u9_2_sp_09", unit: 9, stars: 2, type: "spelling", topic: "9.2 IFC Characteristics",
    prompt: "Spell the debt certificates issued by companies or governments to raise funds on financial markets (plural: ______).",
    answer: "bonds",
    accept: ["bonds", "bond"],
    explanation: "Booming IFCs attract enterprises to list shares and issue bonds."
  },
  {
    id: "u9_2_sp_10", unit: 9, stars: 2, type: "spelling", topic: "9.1 Factors",
    prompt: "Spell the formal trade deals signed via the WTO to lower tariffs and restrictions (trade ______).",
    answer: "agreements",
    accept: ["agreements", "agreement"],
    explanation: "The WTO sets up trade agreements to reduce trade restrictions and resolve disputes."
  },
  {
    id: "u9_2_sp_11", unit: 9, stars: 2, type: "spelling", topic: "9.2 Challenges",
    prompt: "Spell the main regional office where a multinational corporation directs its Asian operations (regional ______).",
    answer: "headquarters",
    accept: ["headquarters", "headquarter"],
    explanation: "Both Hong Kong and Singapore compete to attract MNCs to set up regional headquarters."
  },
  {
    id: "u9_2_sp_12", unit: 9, stars: 2, type: "spelling", topic: "9.2 Future Opportunities",
    prompt: "Spell the major public conferences Hong Kong organises to showcase its financial services to foreign markets.",
    answer: "forums",
    accept: ["forums", "forum"],
    explanation: "Organising international financial forums helps HK connect with markets like Russia, Middle East and ASEAN."
  },
  {
    id: "u9_2_sp_13", unit: 9, stars: 2, type: "spelling", topic: "9.1 Positive Impacts",
    prompt: "Spell the verb meaning 'to move a factory or production line to another region or country'.",
    answer: "relocate",
    explanation: "Enterprises may expand into new markets or relocate production lines, creating jobs across countries."
  },

  {
    id: "u9_2_mcq_06", unit: 9, stars: 2, type: "mcq", topic: "9.1 Factors",
    prompt: "Which of the following are factors contributing to economic globalisation? (i) Advancement of information technology (ii) Development of transportation (iii) Facilitation by multinational corporations (iv) Establishment of international economic organisations",
    options: [
      "(i) and (ii) only",
      "(i), (ii) and (iii) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 3,
    explanation: "All four — IT, transportation, MNCs, and international economic organisations — drive economic globalisation."
  },
  {
    id: "u9_2_mcq_07", unit: 9, stars: 2, type: "mcq", topic: "9.1 Characteristics",
    prompt: "Company M builds factories in Vietnam, opens retail shops in France, and lists its shares on the Hong Kong Stock Exchange to raise money. Which globalisation characteristic does listing shares on HKEX best demonstrate?",
    options: [
      "International capital flows",
      "Global sourcing of raw materials",
      "Tariff imposition",
      "Local protectionism"
    ],
    answerIndex: 0,
    explanation: "Listing on overseas financial markets to raise capital and investing abroad demonstrates international capital flows."
  },
  {
    id: "u9_2_mcq_08", unit: 9, stars: 2, type: "mcq", topic: "9.2 HK as IFC",
    prompt: "Which statement about Hong Kong's legal and regulatory environment is INCORRECT?",
    options: [
      "Hong Kong practises a common law system familiar to multinational corporations",
      "Hong Kong is one of the cleanest places in the world with judicial independence",
      "Its transparent financial regulatory system aligns with international standards",
      "Its financial policies are secretly decided without any legal framework"
    ],
    answerIndex: 3,
    explanation: "Article 110 of the Basic Law prescribes HK's monetary/financial systems by law, ensuring high transparency and rule of law."
  },
  {
    id: "u9_2_mcq_09", unit: 9, stars: 2, type: "mcq", topic: "9.1 Positive Impacts",
    prompt: "Which of the following are POSITIVE impacts of economic globalisation? (i) Promote global economy (ii) Bring more job opportunities (iii) Provide more choices to consumers (iv) Damage interests of labour",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Damaging interests of labour is a NEGATIVE impact; the first three are the textbook positive impacts."
  },
  {
    id: "u9_2_mcq_10", unit: 9, stars: 2, type: "mcq", topic: "9.2 Challenges",
    prompt: "Why does Singapore pose strong competition to Hong Kong as a regional financial centre? (i) Low tax rates (ii) Effective government policies (iii) High-quality labour force (iv) Advanced infrastructure",
    options: [
      "(i) and (ii) only",
      "(i), (iii) and (iv) only",
      "(ii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 3,
    explanation: "All four advantages make Singapore a highly competitive business hub attracting MNC regional HQs."
  },
  {
    id: "u9_2_mcq_11", unit: 9, stars: 2, type: "mcq", topic: "9.1 Organisations",
    prompt: "Two member countries have a fierce disagreement over unfair import taxes on electronics. Which international economic organisation resolves trade disputes between members?",
    options: [
      "World Trade Organization (WTO)",
      "World Bank",
      "International Monetary Fund (IMF)",
      "Hong Kong Observatory"
    ],
    answerIndex: 0,
    explanation: "The WTO sets trade agreements to lower tariffs and resolves trade disputes between member economies."
  },
  {
    id: "u9_2_mcq_12", unit: 9, stars: 2, type: "mcq", topic: "9.2 HK as IFC",
    prompt: "A foreign CEO says: 'I set up my regional headquarters in Hong Kong because it is close to China and has professionals who understand both Chinese and global markets.' Which TWO favourable conditions of HK is the CEO praising?",
    options: [
      "Ideal geographical location AND Talented workforce",
      "Large oil reserves AND High tariffs",
      "Strict forex controls AND Cheap farmland",
      "Closed borders AND Manufacturing subsidies"
    ],
    answerIndex: 0,
    explanation: "Proximity to the Mainland/Asia-Pacific (geography) and bilingual global-minded professionals (talented workforce) attract MNC HQs."
  },
  {
    id: "u9_2_mcq_13", unit: 9, stars: 2, type: "mcq", topic: "9.2 Belt & Road",
    prompt: "Which statement about Hong Kong's role in the Belt and Road Initiative is INCORRECT?",
    options: [
      "HK financial institutions offer diverse financing channels for infrastructure projects",
      "HK professionals provide engineering, architectural, accounting and legal support",
      "HK acts as a 'super-connector' bridging China and partner nations",
      "HK participates only by exporting raw coal and crude oil"
    ],
    answerIndex: 3,
    explanation: "Hong Kong has limited natural resources; it contributes financing channels and high-end professional services."
  },

  {
    id: "u9_2_fb_06", unit: 9, stars: 2, type: "fill_blank", topic: "9.1 Factors",
    prompt: "Multinational corporations (MNCs) expand globally to raise capital, source raw materials, divide production and employ workers at lower ______.",
    answer: "wages",
    accept: ["wages", "costs", "cost", "pay"],
    explanation: "MNCs optimise global operations by sourcing materials and hiring experienced or lower-wage workers across countries."
  },
  {
    id: "u9_2_fb_07", unit: 9, stars: 2, type: "fill_blank", topic: "9.2 IFC Characteristics",
    prompt: "Free flow of ______ ensures transparency so global investors can access timely market news and make informed decisions.",
    answer: "information",
    accept: ["information", "news", "data"],
    explanation: "Free flow of information is one of the five essential characteristics of an international financial centre."
  },
  {
    id: "u9_2_fb_08", unit: 9, stars: 2, type: "fill_blank", topic: "9.2 HK Geography",
    prompt: "Hong Kong is located in a favourable ______ zone, opening after New York closes and trading right up to London's open.",
    answer: "time",
    accept: ["time", "time zone"],
    explanation: "Hong Kong's time zone bridges New York and London so global financial markets operate round the clock."
  },
  {
    id: "u9_2_fb_09", unit: 9, stars: 2, type: "fill_blank", topic: "9.2 Challenges",
    prompt: "Situated in the Yangtze River Delta, ______ has long served as a major economic and financial centre of the country.",
    answer: "Shanghai",
    accept: ["shanghai"],
    explanation: "Shanghai sits in the Yangtze River Delta and actively promotes financial reforms alongside Shenzhen and Hong Kong."
  },
  {
    id: "u9_2_fb_10", unit: 9, stars: 2, type: "fill_blank", topic: "9.2 Future Opportunities",
    prompt: "With the country's support, Hong Kong can develop new financial ______ linked to Mainland markets to create more business opportunities.",
    answer: "products",
    accept: ["products", "services", "instruments"],
    explanation: "Developing new financial products is one of Hong Kong's four future opportunity strategies."
  },
  {
    id: "u9_2_fb_11", unit: 9, stars: 2, type: "fill_blank", topic: "9.1 Negative Impacts",
    prompt: "When markets open globally, ______ industries are affected as they face fierce price competition from imported goods.",
    answer: "local",
    accept: ["local", "domestic"],
    explanation: "Affecting local industries is one of the three major negative impacts of economic globalisation."
  },
  {
    id: "u9_2_fb_12", unit: 9, stars: 2, type: "fill_blank", topic: "9.2 HK as IFC",
    prompt: "Hong Kong's service industries dominate its economy, whereas in Singapore service industries account for ______% of GDP.",
    answer: "70",
    accept: ["70", "70%"],
    explanation: "Unit 9 compares HK (~93.5% services) with Singapore (service industries accounting for 70% of GDP)."
  },

  {
    id: "u9_2_mt_06", unit: 9, stars: 2, type: "matching", topic: "9.1 Air Cargo Facts",
    prompt: "Match each 24-hour global air cargo figure (IATA) to the item delivered.",
    pairs: [
      { left: "140,000 tonnes", right: "Total goods transported daily" },
      { left: "1.1 million", right: "Smartphones delivered in 24 hours" },
      { left: "20 million", right: "Parcels delivered in 24 hours" }
    ],
    explanation: "IATA figures illustrate how advanced air transport underpins high-speed economic globalisation."
  },
  {
    id: "u9_2_mt_07", unit: 9, stars: 2, type: "matching", topic: "9.2 HK Six Conditions",
    prompt: "Match each investor's quote to the Hong Kong IFC advantage it describes.",
    pairs: [
      { left: "'Clear, fair financial rules give me trust'", right: "Well-established systems" },
      { left: "'Fast 5G keeps me updated on live trades'", right: "Comprehensive communication facilities" },
      { left: "'Zero restrictions on currency switching'", right: "No forex & capital controls" }
    ],
    explanation: "Investors choose Hong Kong for its rule of law, fast telecoms and unrestricted capital mobility."
  },
  {
    id: "u9_2_mt_08", unit: 9, stars: 2, type: "matching", topic: "9.1 Organisations Objectives",
    prompt: "Match each international economic organisation to its core objective.",
    pairs: [
      { left: "WTO", right: "Open trade for the benefit of all members" },
      { left: "World Bank", right: "Fair development & poverty reduction" },
      { left: "IMF", right: "Sustainable growth & stable policies" }
    ],
    explanation: "Each of the three major economic organisations serves a distinct global mandate."
  },
  {
    id: "u9_2_mt_09", unit: 9, stars: 2, type: "matching", topic: "9.2 Challenges",
    prompt: "Match each competing city to its signature competitive edge in Unit 9.",
    pairs: [
      { left: "Singapore", right: "Low taxes & regional HQ hub in SE Asia" },
      { left: "Shanghai", right: "Yangtze River Delta financial reforms" },
      { left: "Shenzhen", right: "Openness & innovation supporting finance" }
    ],
    explanation: "Knowing each peer city's strengths clarifies both competition and collaboration."
  },
  {
    id: "u9_2_mt_10", unit: 9, stars: 2, type: "matching", topic: "9.2 HK Banking & Stock",
    prompt: "Match each 2023 Hong Kong financial sector fact to its category.",
    pairs: [
      { left: "2,609 listed companies", right: "Hong Kong Stock Exchange (HKEX)" },
      { left: "Over 70 of world's top 100", right: "Global banks operating in HK" },
      { left: "Over RMB 600 billion", right: "Offshore RMB liquidity pool" }
    ],
    explanation: "HK's stock market, banking presence and offshore RMB pool anchor its global IFC rank."
  },
  {
    id: "u9_2_mt_11", unit: 9, stars: 2, type: "matching", topic: "9.1 Negative Impacts",
    prompt: "Match each globalisation risk to who suffers most directly.",
    pairs: [
      { left: "Cheaper foreign imports flood shops", right: "Local small factories & businesses" },
      { left: "Low-cost outsourcing ignores safety", right: "Low-skilled factory workers" },
      { left: "Foreign stock crash triggers panic", right: "Global investors & linked economies" }
    ],
    explanation: "Economic globalisation creates uneven impacts across local firms, workers and financial markets."
  },
  {
    id: "u9_2_mt_12", unit: 9, stars: 2, type: "matching", topic: "9.2 Belt & Road Roles",
    prompt: "Match each Belt & Road benefit for Hong Kong to its explanation.",
    pairs: [
      { left: "Open up new markets", right: "Partner with 152 countries & 32 orgs" },
      { left: "Raise professional standards", right: "Complex projects upgrade HK expertise" },
      { left: "Expand financing business", right: "Infrastructure projects raise funds via HK" }
    ],
    explanation: "Belt and Road boosts HK's markets, professional standards and financing volume."
  },

  // =========================================================================
  // UNIT 9 — 3-STAR EXPANSION (+30: 7 sp, 7 mcq, 8 fb, 8 mt)
  // =========================================================================
  {
    id: "u9_3_sp_06", unit: 9, stars: 3, type: "spelling", topic: "9.2 HK Finance",
    prompt: "Spell the process of settling cross-border RMB transactions (HK is the world's deepest offshore RMB ______ hub).",
    answer: "clearing",
    explanation: "Hong Kong operates the world's deepest offshore RMB clearing hub and liquidity pool."
  },
  {
    id: "u9_3_sp_07", unit: 9, stars: 3, type: "spelling", topic: "9.2 14th Five-Year Plan",
    prompt: "Spell the adjective describing the four NEW growth centres in the 14th Five-Year Plan (opposite of 'traditional').",
    answer: "emerging",
    explanation: "The 14th Five-Year Plan outlines 4 traditional centres and 4 emerging centres for Hong Kong."
  },
  {
    id: "u9_3_sp_08", unit: 9, stars: 3, type: "spelling", topic: "9.2 HK Finance",
    prompt: "Spell the regular payments policyholders pay for insurance coverage (insurance ______ per capita = insurance density).",
    answer: "premiums",
    accept: ["premiums", "premium"],
    explanation: "Insurance density is measured as insurance premiums per capita (US$8,769 in HK in 2023, #2 globally)."
  },
  {
    id: "u9_3_sp_09", unit: 9, stars: 3, type: "spelling", topic: "9.2 HK Talents",
    prompt: "Spell the professional checking of company financial accounts (HK has 6,700+ pros in accounting, bookkeeping and ______).",
    answer: "auditing",
    explanation: "Accounting, bookkeeping, auditing and tax advisory professionals form a key pillar of HK's IFC workforce."
  },
  {
    id: "u9_3_sp_10", unit: 9, stars: 3, type: "spelling", topic: "9.1 Factors",
    prompt: "Spell the discussion process between countries to settle trade rules (international orgs provide platforms for ______).",
    answer: "negotiation",
    explanation: "International economic organisations provide platforms for international communication and negotiation."
  },
  {
    id: "u9_3_sp_11", unit: 9, stars: 3, type: "spelling", topic: "9.1 Organisations",
    prompt: "Spell the adjective meaning 'able to continue over the long term without causing crisis' (IMF promotes ______ growth).",
    answer: "sustainable",
    explanation: "The IMF's objective is to facilitate sustainable growth and prosperity for all member countries."
  },
  {
    id: "u9_3_sp_12", unit: 9, stars: 3, type: "spelling", topic: "9.2 HK Finance",
    prompt: "Spell the activity of raising investment money by selling new shares to the public (IPO ______ rankings).",
    answer: "fundraising",
    accept: ["fundraising", "fund-raising"],
    explanation: "Hong Kong has topped the world's Initial Public Offering (IPO) fundraising rankings multiple times."
  },

  {
    id: "u9_3_mcq_06", unit: 9, stars: 3, type: "mcq", topic: "9.1 McDonald's Case",
    prompt: "McDonald's sources food from global suppliers, opens restaurants worldwide, invests in Hamburger University campuses abroad, and hires foreign IT technicians in China. Which globalisation characteristic is NOT directly mentioned in that sentence?",
    options: [
      "Sale of goods and services worldwide",
      "International capital flows",
      "International talent mobility",
      "Tariff removal by the WTO"
    ],
    answerIndex: 3,
    explanation: "McDonald's illustrates all 5 characteristics of globalisation; WTO tariff removal is a contributing factor, not a company characteristic."
  },
  {
    id: "u9_3_mcq_07", unit: 9, stars: 3, type: "mcq", topic: "9.2 HK as IFC",
    prompt: "Which of the following are among the SIX favourable conditions for Hong Kong's development into an IFC? (i) Ideal geographical location (ii) No restrictions on foreign exchange and capital (iii) Simple tax system and low tax rates (iv) Comprehensive communication facilities",
    options: [
      "(i) and (ii) only",
      "(i), (ii) and (iii) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 3,
    explanation: "Along with well-established systems and a talented workforce, all four listed items are key conditions behind HK's IFC status."
  },
  {
    id: "u9_3_mcq_08", unit: 9, stars: 3, type: "mcq", topic: "9.2 14th Five-Year Plan",
    prompt: "Which of the following are among Hong Kong's FOUR TRADITIONAL centres in the National 14th Five-Year Plan? (i) International financial centre (ii) International trade centre (iii) International transportation centre (iv) International innovation and technology centre",
    options: [
      "(i), (ii) and (iii) only",
      "(i), (ii) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "International I&T centre is one of the four EMERGING centres; the 4th traditional centre is Asia-Pacific legal and dispute resolution."
  },
  {
    id: "u9_3_mcq_09", unit: 9, stars: 3, type: "mcq", topic: "9.1 Organisations",
    prompt: "Country K faces a sudden balance-of-payments crisis and needs policy supervision plus emergency financial assistance to stabilise its economy. Which organisation is specifically built for this role?",
    options: [
      "International Monetary Fund (IMF)",
      "World Trade Organization (WTO)",
      "International Air Transport Association (IATA)",
      "Hong Kong Stock Exchange (HKEX)"
    ],
    answerIndex: 0,
    explanation: "The IMF assists countries in adopting stable economic policies through supervision, policy support and financial assistance."
  },
  {
    id: "u9_3_mcq_10", unit: 9, stars: 3, type: "mcq", topic: "9.2 Future Opportunities",
    prompt: "Which of the following is NOT one of the four future opportunity strategies for Hong Kong in Section 9.2D?",
    options: [
      "Develop fintech and improve financial services",
      "Develop new financial products",
      "Open up new foreign markets (e.g., Middle East, ASEAN)",
      "Impose strict foreign exchange controls to stop capital outflows"
    ],
    answerIndex: 3,
    explanation: "Imposing foreign exchange controls would destroy Hong Kong's IFC advantage; the 4th strategy is performing its unique role in Belt & Road and GBA."
  },
  {
    id: "u9_3_mcq_11", unit: 9, stars: 3, type: "mcq", topic: "9.2 HK Finance Facts",
    prompt: "Which statement about Hong Kong's financial sector in 2023 is INCORRECT?",
    options: [
      "HKEX had 2,609 listed companies with total market value of HK$31 trillion",
      "Over 70 of the world's top 100 banks operated in Hong Kong",
      "Hong Kong ranked 2nd highest in the world for insurance density",
      "Mainland companies made up less than 5% of HKEX's total market value"
    ],
    answerIndex: 3,
    explanation: "Mainland companies (1,447 firms worth HK$23.7T) accounted for 76% of HKEX's total market value in 2023 — NOT less than 5%!"
  },
  {
    id: "u9_3_mcq_12", unit: 9, stars: 3, type: "mcq", topic: "9.1 Negative Impacts",
    prompt: "How does economic globalisation increase the risk of global financial crises?",
    options: [
      "Because national economies are deeply interdependent, financial turmoil in one country rapidly spreads across borders",
      "Because countries stop trading with each other completely",
      "Because consumers have too many shopping choices",
      "Because the Internet slows down communication"
    ],
    answerIndex: 0,
    explanation: "Tight global economic interdependence allows a stock crash or bank failure in one country to trigger global contagion."
  },

  {
    id: "u9_3_fb_06", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 Basic Law",
    prompt: "Under 'one country, two systems', the Basic Law protects the free flow of capital and the legal status of the Hong Kong ______.",
    answer: "dollar",
    accept: ["dollar", "dollars", "hkd"],
    explanation: "Financial Secretary Paul Chan highlighted that the Basic Law protects free capital flow and the legal status of the HK dollar."
  },
  {
    id: "u9_3_fb_07", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 Future Opportunities",
    prompt: "The HKSAR Government strives to attract ______ enterprises to set up offices in Hong Kong to upgrade the banking sector.",
    answer: "fintech",
    accept: ["fintech", "financial technology"],
    explanation: "Attracting fintech enterprises promotes comprehensive technology adoption in Hong Kong's banking sector."
  },
  {
    id: "u9_3_fb_08", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 HK Finance",
    prompt: "In 2023, Hong Kong's banking, insurance and other financial services employed 7.2% of the total ______ force.",
    answer: "labour",
    accept: ["labour", "labor", "work"],
    explanation: "Finance employed 97,100 in banking and 172,000 in insurance/other financial services — 7.2% of HK's total labour force."
  },
  {
    id: "u9_3_fb_09", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 HK Geography",
    prompt: "Hong Kong acts as a ______ for foreign investment to enter the Mainland market and a gateway for Mainland firms to go global.",
    answer: "springboard",
    accept: ["springboard", "bridge"],
    explanation: "Textbook Section 9.2B calls Hong Kong a springboard into the Mainland and a gateway to international markets."
  },
  {
    id: "u9_3_fb_10", unit: 9, stars: 3, type: "fill_blank", topic: "9.1 Organisations",
    prompt: "The World Trade Organization (WTO) was established in ______ (year) and now has over 160 members.",
    answer: "1995",
    accept: ["1995"],
    explanation: "WTO was established in 1995 (whereas the World Bank and IMF were established in 1944)."
  },
  {
    id: "u9_3_fb_11", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 HK Finance",
    prompt: "In 2023, Hong Kong raised HK$46.3 billion through ______ Public Offerings (IPOs).",
    answer: "Initial",
    accept: ["initial"],
    explanation: "IPO stands for Initial Public Offering; Hong Kong has topped global IPO fundraising rankings multiple times."
  },
  {
    id: "u9_3_fb_12", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 Future Opportunities",
    prompt: "Besides Russia and the Middle East, Hong Kong aims to open up new markets among ______ (Southeast Asian) countries.",
    answer: "ASEAN",
    accept: ["asean"],
    explanation: "Between 2018 and 2022, 51 ASEAN enterprises newly listed in Hong Kong, showing growing regional ties."
  },
  {
    id: "u9_3_fb_13", unit: 9, stars: 3, type: "fill_blank", topic: "9.2 HK Systems",
    prompt: "Hong Kong is one of the ______ places in the world, with a comprehensive judicial system and low corruption.",
    answer: "cleanest",
    accept: ["cleanest", "most transparent"],
    explanation: "Clean governance, rule of law and judicial independence strengthen global investor trust in Hong Kong."
  },

  {
    id: "u9_3_mt_06", unit: 9, stars: 3, type: "matching", topic: "9.2 Trading Clock",
    prompt: "Match each financial market to its Hong Kong Time (HKT) Mon–Fri trading hours.",
    pairs: [
      { left: "Hong Kong", right: "09:30 – 16:00 HKT" },
      { left: "London", right: "16:00 – 00:30 HKT" },
      { left: "New York", right: "22:30 – 05:00 HKT" },
      { left: "Combined effect", right: "24-hour global financial trading" }
    ],
    explanation: "Hong Kong bridges the gap between New York's close (05:00) and London's open (16:00)."
  },
  {
    id: "u9_3_mt_07", unit: 9, stars: 3, type: "matching", topic: "9.1 McDonald's Complete",
    prompt: "Match four aspects of McDonald's global business to the globalisation characteristic shown.",
    pairs: [
      { left: "Global supplier network & assembly", right: "Formation of global supply chains" },
      { left: "Investing in campuses & restaurants", right: "International capital flows" },
      { left: "8,000+ managers from 121 countries", right: "International talent mobility" },
      { left: "Stores operating across continents", right: "Sale of goods & services worldwide" }
    ],
    explanation: "McDonald's operation model demonstrates all five characteristics of economic globalisation."
  },
  {
    id: "u9_3_mt_08", unit: 9, stars: 3, type: "matching", topic: "9.2 HK Role in Country",
    prompt: "Match each Hong Kong action in the country's economic planning to its benefit.",
    pairs: [
      { left: "Participate in GBA", right: "Strengthen cooperation with Guangdong & Macao" },
      { left: "Assist Mainland firms going global", right: "Open overseas markets & raise funds" },
      { left: "Join Belt & Road financing", right: "Provide capital & risk management for projects" },
      { left: "Act as bridge & platform", right: "Connect domestic & international investors" }
    ],
    explanation: "By integrating into national planning, HK upgrades its own economy while serving national growth."
  },
  {
    id: "u9_3_mt_09", unit: 9, stars: 3, type: "matching", topic: "9.2 HK Listings Data",
    prompt: "Match each HKEX listing figure to what it proves.",
    pairs: [
      { left: "797 → 1,409 Mainland firms (2013–22)", right: "+77% growth in Mainland listings" },
      { left: "51 ASEAN firms (2018–22)", right: "High internationalisation of HK market" },
      { left: "1,447 Mainland firms (2023)", right: "76% of total HKEX market value" },
      { left: "HK$46.3 billion (2023)", right: "Total IPO funds raised in HK" }
    ],
    explanation: "HKEX serves as the premier fundraising bridge for both Mainland and overseas enterprises."
  },
  {
    id: "u9_3_mt_10", unit: 9, stars: 3, type: "matching", topic: "9.1 WTO / WB / IMF Actions",
    prompt: "Match each concrete international action to the organisation or actor carrying it out.",
    pairs: [
      { left: "Encourages removal of tariffs & settles trade disputes", right: "World Trade Organization (WTO)" },
      { left: "Funds poverty reduction in developing countries", right: "World Bank" },
      { left: "Supervises national monetary & economic stability", right: "International Monetary Fund (IMF)" },
      { left: "Divides manufacturing & invests across continents", right: "Multinational Corporations (MNCs)" }
    ],
    explanation: "Distinguishing WTO, World Bank, IMF and MNCs is a core Unit 9 exam skill."
  },
  {
    id: "u9_3_mt_11", unit: 9, stars: 3, type: "matching", topic: "9.2 IMD 2023 Rank",
    prompt: "Match each economy to its ranking in the IMD World Competitiveness Yearbook 2023.",
    pairs: [
      { left: "Denmark", right: "Rank #1" },
      { left: "Switzerland", right: "Rank #3" },
      { left: "Singapore", right: "Rank #4" },
      { left: "Hong Kong, China", right: "Rank #7" }
    ],
    explanation: "IMD 2023 rankings show Hong Kong remains top-10 globally but faces stiff rivalry from Singapore (#4)."
  },
  {
    id: "u9_3_mt_12", unit: 9, stars: 3, type: "matching", topic: "9.2 IFC Evidence in HK",
    prompt: "Match each piece of Hong Kong evidence to the IFC characteristic it satisfies.",
    pairs: [
      { left: "Mainland & ASEAN firms list on HKEX", right: "Booming economic activities" },
      { left: "Basic Law protects unrestricted capital", right: "Free flow of capital" },
      { left: "Retains common law & transparent rules", right: "Well-established systems" },
      { left: "Over 95,000 legal, accounting & insurance pros", right: "Availability of talents" }
    ],
    explanation: "Textbook Activity 9.2 links concrete Hong Kong facts directly to each IFC characteristic."
  },
  {
    id: "u9_3_mt_13", unit: 9, stars: 3, type: "matching", topic: "9.2 Professional Services B&R",
    prompt: "Match each Hong Kong profession to how it supports Belt & Road projects.",
    pairs: [
      { left: "Lawyers & barristers", right: "Cross-border contracts & dispute resolution" },
      { left: "Accountants & auditors", right: "Project financial auditing & tax planning" },
      { left: "Engineers & architects", right: "Designing bridges, ports & buildings" },
      { left: "Bankers & asset managers", right: "Raising & managing infrastructure capital" }
    ],
    explanation: "Multi-disciplinary Hong Kong talents make the city an indispensable Belt & Road partner."
  }
];
