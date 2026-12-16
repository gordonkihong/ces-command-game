// Unit 8 Expansion Pack A (v2.1): +90 New Questions for Stars 1, 2, 3
// Star 1: +30 (8 sp, 8 mcq, 7 fb, 7 mt)
// Star 2: +30 (7 sp, 7 mcq, 8 fb, 8 mt)
// Star 3: +30 (8 sp, 8 mcq, 7 fb, 7 mt)

export const QUESTIONS_U8_V21_A = [
  // =========================================================================
  // UNIT 8 — 1-STAR EXPANSION (+30: 8 sp, 8 mcq, 7 fb, 7 mt)
  // =========================================================================
  {
    id: "u8_1_sp_06", unit: 8, stars: 1, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the total number of people living in a country or region (used to calculate GDP per capita).",
    answer: "population",
    explanation: "GDP per capita equals GDP divided by the total population."
  },
  {
    id: "u8_1_sp_07", unit: 8, stars: 1, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the industry level that turns raw materials into finished products in factories.",
    answer: "secondary",
    explanation: "Secondary industry turns raw materials into finished or semi-finished products, or provides energy and water."
  },
  {
    id: "u8_1_sp_08", unit: 8, stars: 1, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the farming industry that grows crops and raises livestock (part of primary industry).",
    answer: "agriculture",
    explanation: "Agriculture, fishery, forestry, mining and quarrying belong to the primary industry."
  },
  {
    id: "u8_1_sp_09", unit: 8, stars: 1, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the money earned by residents from employment or work.",
    answer: "income",
    explanation: "GDP per capita reflects the average income of residents, though not everyone earns the same."
  },
  {
    id: "u8_1_sp_10", unit: 8, stars: 1, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the business of accepting deposits and lending money (part of HK's financial services).",
    answer: "banking",
    explanation: "Financial services cover banking, insurance and securities."
  },
  {
    id: "u8_1_sp_11", unit: 8, stars: 1, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the primary activity of catching fish and shellfish from the sea.",
    answer: "fishery",
    accept: ["fishery", "fisheries", "fishing"],
    explanation: "Fishery uses natural marine resources and is classified as primary industry."
  },
  {
    id: "u8_1_sp_12", unit: 8, stars: 1, type: "spelling", topic: "8.2 Characteristics",
    prompt: "Spell the buying and selling of goods and services between different places or countries.",
    answer: "trade",
    accept: ["trade", "trading"],
    explanation: "External trade is a core economic activity in Hong Kong's externally oriented economy."
  },
  {
    id: "u8_1_sp_13", unit: 8, stars: 1, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the people who buy goods and services for personal use (opposite of producers).",
    answer: "consumers",
    accept: ["consumers", "consumer"],
    explanation: "When GDP rises and the economy is good, consumers buy more goods and services."
  },

  {
    id: "u8_1_mcq_06", unit: 8, stars: 1, type: "mcq", topic: "8.1B Industries",
    prompt: "A construction company uses steel and cement to build an apartment block in Kowloon. Which industry does this belong to?",
    options: [
      "Primary industry",
      "Secondary industry",
      "Tertiary industry",
      "Tourism industry"
    ],
    answerIndex: 1,
    explanation: "Construction turns raw materials (steel and cement) into buildings, making it a secondary industry."
  },
  {
    id: "u8_1_mcq_07", unit: 8, stars: 1, type: "mcq", topic: "8.1A Indicators",
    prompt: "Which of the following is NOT one of the four common indicators of economic performance taught in Unit 8?",
    options: [
      "Gross Domestic Product (GDP)",
      "Unemployment rate",
      "Inflation rate",
      "Human Development Index (HDI)"
    ],
    answerIndex: 3,
    explanation: "Unit 8 focuses on four economic indicators: GDP, GDP per capita, unemployment rate, and inflation rate."
  },
  {
    id: "u8_1_mcq_08", unit: 8, stars: 1, type: "mcq", topic: "8.1B Industries",
    prompt: "A power company burns natural gas to generate electricity for Hong Kong homes. How is this classified?",
    options: [
      "Primary production",
      "Secondary production",
      "Tertiary production",
      "Re-export trade"
    ],
    answerIndex: 1,
    explanation: "Providing energy (electricity) and drinking water is classified under secondary production."
  },
  {
    id: "u8_1_mcq_09", unit: 8, stars: 1, type: "mcq", topic: "8.1A Indicators",
    prompt: "In Country X, the general price level of everyday goods has dropped steadily for two years. Which phenomenon is occurring?",
    options: [
      "Inflation",
      "Deflation",
      "Industrialisation",
      "Globalisation"
    ],
    answerIndex: 1,
    explanation: "A continuous fall in the general price level is called deflation."
  },
  {
    id: "u8_1_mcq_10", unit: 8, stars: 1, type: "mcq", topic: "8.1B Industries",
    prompt: "Which of the following statements about tertiary industry is INCORRECT?",
    options: [
      "It provides services to enterprises and consumers",
      "Supermarkets and restaurants belong to it",
      "It directly extracts raw minerals from underground",
      "It accounts for the largest share of Hong Kong's GDP"
    ],
    answerIndex: 2,
    explanation: "Extracting raw minerals from underground is mining (primary industry), not tertiary industry."
  },
  {
    id: "u8_1_mcq_11", unit: 8, stars: 1, type: "mcq", topic: "8.2 Key Industries",
    prompt: "A Hong Kong accounting firm audits financial reports for overseas clients. Which of the four key industries is this?",
    options: [
      "Tourism",
      "Trading and logistics",
      "Professional and producer services",
      "Primary production"
    ],
    answerIndex: 2,
    explanation: "Legal, accounting and consultancy services belong to professional and producer services."
  },
  {
    id: "u8_1_mcq_12", unit: 8, stars: 1, type: "mcq", topic: "8.1A Indicators",
    prompt: "Which of the following correctly describes what happens during a strong economic boom? (i) Enterprises produce more (ii) Consumers spend more (iii) Unemployment rate rises sharply (iv) GDP rises",
    options: [
      "(i), (ii) and (iv) only",
      "(i), (iii) and (iv) only",
      "(ii) and (iii) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "When the economy is good, GDP rises, enterprises produce more, consumers buy more, and unemployment stays low."
  },
  {
    id: "u8_1_mcq_13", unit: 8, stars: 1, type: "mcq", topic: "8.2 History",
    prompt: "Before 1840, which two activities were the main industries in Hong Kong?",
    options: [
      "Banking and stock trading",
      "Oyster farming and salt production (agriculture & fisheries)",
      "Electronics manufacturing and tourism",
      "Aviation and container shipping"
    ],
    answerIndex: 1,
    explanation: "Before 1840, Hong Kong was in its early stage dominated by agriculture and fisheries, such as oyster farming and salt flats."
  },

  {
    id: "u8_1_fb_06", unit: 8, stars: 1, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "A higher GDP or GDP growth rate indicates a ______ economic performance of a region.",
    answer: "better",
    accept: ["better", "stronger", "good"],
    explanation: "Higher GDP or positive GDP growth reflects better economic performance."
  },
  {
    id: "u8_1_fb_07", unit: 8, stars: 1, type: "fill_blank", topic: "8.1B Industries",
    prompt: "Primary production uses ______ resources from nature to produce food and raw materials.",
    answer: "natural",
    accept: ["natural"],
    explanation: "Primary production directly uses natural resources such as fish, fruit trees, forests and minerals."
  },
  {
    id: "u8_1_fb_08", unit: 8, stars: 1, type: "fill_blank", topic: "8.1B Industries",
    prompt: "______ industry provides services such as transport, banking and retail to enterprises and consumers.",
    answer: "Tertiary",
    accept: ["tertiary", "service"],
    explanation: "Tertiary (service) industry provides services rather than raw materials or physical manufacturing."
  },
  {
    id: "u8_1_fb_09", unit: 8, stars: 1, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "A continuous fall in the general price level is known as ______.",
    answer: "deflation",
    accept: ["deflation"],
    explanation: "Deflation is the opposite of inflation: a continuous decline in the general price level."
  },
  {
    id: "u8_1_fb_10", unit: 8, stars: 1, type: "fill_blank", topic: "8.2 Key Industries",
    prompt: "Hong Kong's four key industries are financial services, trading and logistics, professional and producer services, and ______.",
    answer: "tourism",
    accept: ["tourism"],
    explanation: "Tourism is the fourth key pillar alongside finance, trading & logistics, and professional services."
  },
  {
    id: "u8_1_fb_11", unit: 8, stars: 1, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "When the economy is bad, enterprises may cut manpower or lay off staff, causing the ______ rate to rise.",
    answer: "unemployment",
    accept: ["unemployment"],
    explanation: "Layoffs and business closures push up the unemployment rate."
  },
  {
    id: "u8_1_fb_12", unit: 8, stars: 1, type: "fill_blank", topic: "8.2 Characteristics",
    prompt: "Because Hong Kong has very limited natural resources, it relies heavily on external ______ with other places.",
    answer: "trade",
    accept: ["trade", "trading"],
    explanation: "Limited natural resources make external trade Hong Kong's main economic activity."
  },

  {
    id: "u8_1_mt_06", unit: 8, stars: 1, type: "matching", topic: "8.1B Industries",
    prompt: "Match each job role to its correct industry sector.",
    pairs: [
      { left: "Oyster farmer", right: "Primary industry" },
      { left: "Toy factory worker", right: "Secondary industry" },
      { left: "Hotel receptionist", right: "Tertiary industry" }
    ],
    explanation: "Oyster farming = primary; toy factory = secondary; hotel hospitality = tertiary."
  },
  {
    id: "u8_1_mt_07", unit: 8, stars: 1, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each economic situation to the expected indicator movement.",
    pairs: [
      { left: "Economy is booming", right: "GDP rises & unemployment stays low" },
      { left: "Economy is in recession", right: "GDP falls & unemployment rises" },
      { left: "Cost of living is falling", right: "CPI decreases (Deflation)" }
    ],
    explanation: "Economic booms raise GDP and lower joblessness; recessions shrink GDP and increase layoffs."
  },
  {
    id: "u8_1_mt_08", unit: 8, stars: 1, type: "matching", topic: "8.1B Industries",
    prompt: "Match each company to its production classification.",
    pairs: [
      { left: "Timber forestry company", right: "Primary production" },
      { left: "Electricity power plant", right: "Secondary production" },
      { left: "Commercial bank", right: "Tertiary production" }
    ],
    explanation: "Forestry extracts natural resources; power plants supply energy (secondary); banks offer financial services (tertiary)."
  },
  {
    id: "u8_1_mt_09", unit: 8, stars: 1, type: "matching", topic: "8.2 Key Industries",
    prompt: "Match each visitor or business need to the Hong Kong key industry serving it.",
    pairs: [
      { left: "Buying theme park tickets & hotel rooms", right: "Tourism" },
      { left: "Shipping cargo containers overseas", right: "Trading and logistics" },
      { left: "Trading stocks & buying insurance", right: "Financial services" }
    ],
    explanation: "Tourism serves visitors, trading & logistics moves cargo, and financial services covers banking, insurance and stocks."
  },
  {
    id: "u8_1_mt_10", unit: 8, stars: 1, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each abbreviation used in Unit 8 to its full name.",
    pairs: [
      { left: "GDP", right: "Gross Domestic Product" },
      { left: "CPI", right: "Consumer Price Index" },
      { left: "GBA", right: "Greater Bay Area" }
    ],
    explanation: "GDP, CPI and GBA are core abbreviations tested throughout Unit 8."
  },
  {
    id: "u8_1_mt_11", unit: 8, stars: 1, type: "matching", topic: "8.2 Characteristics",
    prompt: "Match each Hong Kong economic feature to its everyday evidence.",
    pairs: [
      { left: "Free flow of capital", right: "Investors move money in and out freely" },
      { left: "Free flow of talents", right: "Professionals from abroad work in HK" },
      { left: "Externally oriented", right: "Relies heavily on overseas markets" }
    ],
    explanation: "Free movement of capital, goods and talent makes Hong Kong both highly open and externally oriented."
  },
  {
    id: "u8_1_mt_12", unit: 8, stars: 1, type: "matching", topic: "8.1B Interdependence",
    prompt: "Match each business in the restaurant supply chain to its industry level.",
    pairs: [
      { left: "Vegetable farm", right: "Primary industry" },
      { left: "Sauce bottling factory", right: "Secondary industry" },
      { left: "Dim sum restaurant", right: "Tertiary industry" }
    ],
    explanation: "Farms grow raw vegetables (primary), factories bottle sauces (secondary), and restaurants serve diners (tertiary)."
  },

  // =========================================================================
  // UNIT 8 — 2-STAR EXPANSION (+30: 7 sp, 7 mcq, 8 fb, 8 mt)
  // =========================================================================
  {
    id: "u8_2_sp_06", unit: 8, stars: 2, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the primary industry of cutting and managing timber from woods and forests.",
    answer: "forestry",
    explanation: "Forestry uses natural forest resources and belongs to the primary industry."
  },
  {
    id: "u8_2_sp_07", unit: 8, stars: 2, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the financial service that protects individuals and businesses against risks (alongside banking and securities).",
    answer: "insurance",
    explanation: "Banking, insurance and securities form Hong Kong's financial services sector."
  },
  {
    id: "u8_2_sp_08", unit: 8, stars: 2, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the worldwide outbreak of an infectious disease (such as COVID-19 in 2019–2023).",
    answer: "pandemic",
    explanation: "The COVID-19 pandemic triggered border closures and strict restrictions worldwide."
  },
  {
    id: "u8_2_sp_09", unit: 8, stars: 2, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the goods and services bought by households (when ______ desire is high, demand rises).",
    answer: "consumption",
    explanation: "Higher consumption desire drives up demand for goods and services."
  },
  {
    id: "u8_2_sp_10", unit: 8, stars: 2, type: "spelling", topic: "8.2 History",
    prompt: "Spell the woven cloth industry (alongside clothing and shipbuilding) that grew rapidly in Hong Kong from the 1920s.",
    answer: "textiles",
    accept: ["textiles", "textile"],
    explanation: "Shipbuilding and textiles were early industrial sectors that developed in Hong Kong."
  },
  {
    id: "u8_2_sp_11", unit: 8, stars: 2, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the act of dismissing employees when an enterprise faces operational difficulties (plural noun: ______).",
    answer: "layoffs",
    accept: ["layoffs", "layoff"],
    explanation: "Economic downturns reduce company income, leading to layoffs or closures and higher unemployment."
  },
  {
    id: "u8_2_sp_12", unit: 8, stars: 2, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the selling of goods directly to everyday shoppers in shops (severely hit during SARS and COVID-19).",
    answer: "retail",
    explanation: "Tourism and retail industries suffer immediate drops in sales when visitor numbers fall."
  },

  {
    id: "u8_2_mcq_06", unit: 8, stars: 2, type: "mcq", topic: "8.1A Indicators",
    prompt: "Spot the error in this sentence: 'Inflation refers to a continuous rise in citizens' consumption level, which generally occurs in good economic times.' Which phrase must replace 'citizens' consumption'?",
    options: [
      "general price",
      "unemployment",
      "total population",
      "factory output"
    ],
    answerIndex: 0,
    explanation: "Inflation is a continuous rise in the general price level (not consumption level)."
  },
  {
    id: "u8_2_mcq_07", unit: 8, stars: 2, type: "mcq", topic: "8.2 History",
    prompt: "Spot the mistake: 'Hong Kong's economic activities between 1840 and 1940 were dominated by manufacturing, with goods exported to other places via Hong Kong.' What should replace 'manufacturing'?",
    options: [
      "re-export trade",
      "oyster farming",
      "online shopping",
      "tourism"
    ],
    answerIndex: 0,
    explanation: "Between 1840 and 1940, Hong Kong served as an entrepot dominated by re-export trade."
  },
  {
    id: "u8_2_mcq_08", unit: 8, stars: 2, type: "mcq", topic: "8.2 External Shocks",
    prompt: "Spot the mistake: 'In 1997, a financial crisis in Europe affected Hong Kong's economy.' Which region should replace 'Europe'?",
    options: [
      "Asia (Southeast Asia)",
      "South America",
      "Africa",
      "Australia"
    ],
    answerIndex: 0,
    explanation: "The 1997–98 Asian Financial Crisis was triggered by rapid currency depreciations in Southeast Asia."
  },
  {
    id: "u8_2_mcq_09", unit: 8, stars: 2, type: "mcq", topic: "8.2 Key Industries",
    prompt: "Which of the following belong to Hong Kong's four key industries? (i) Cultural and creative industries (ii) Professional and producer services (iii) Financial services (iv) Trading and logistics",
    options: [
      "(i), (ii) and (iii) only",
      "(i), (iii) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 2,
    explanation: "The four key industries are financial services, trading & logistics, professional & producer services, and tourism (NOT cultural & creative)."
  },
  {
    id: "u8_2_mcq_10", unit: 8, stars: 2, type: "mcq", topic: "8.1A Indicators",
    prompt: "Which of the following people aged 15 and over is counted as part of the 'employed population'?",
    options: [
      "A 17-year-old working part-time for pay at a cafe",
      "A full-time secondary student who has no job and is not looking for work",
      "A retired grandfather who is not seeking work",
      "A 10-year-old primary school student"
    ],
    answerIndex: 0,
    explanation: "Persons aged 15+ doing part-time, full-time, or self-employed work for pay or profit are part of the employed population."
  },
  {
    id: "u8_2_mcq_11", unit: 8, stars: 2, type: "mcq", topic: "8.2 External Shocks",
    prompt: "Which statement about Hong Kong's vulnerability to the external environment is INCORRECT?",
    options: [
      "A poor global economy reduces foreign investment in Hong Kong",
      "Reduced tourist arrivals hurt Hong Kong's retail and catering sectors",
      "A bad external economy leads to an increase in Hong Kong's GDP",
      "Operational difficulties can cause companies to lay off staff"
    ],
    answerIndex: 2,
    explanation: "A bad external economy reduces exports, investment and consumption, resulting in a DECREASE (not increase) in GDP."
  },
  {
    id: "u8_2_mcq_12", unit: 8, stars: 2, type: "mcq", topic: "8.3 Ties with Country",
    prompt: "How did Hong Kong's economy benefit immediately from the signing of CEPA in 2003? (i) Eligible HK goods enjoyed zero tariff into the Mainland (ii) Individual Visit Scheme boosted Mainland visitors (iii) HK banned all overseas exports (iv) HK's trade and tourism recovered",
    options: [
      "(i), (ii) and (iv) only",
      "(i) and (iii) only",
      "(ii) and (iii) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "CEPA introduced zero tariffs for eligible HK goods and the Individual Visit Scheme, accelerating HK's post-SARS recovery."
  },

  {
    id: "u8_2_fb_06", unit: 8, stars: 2, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "GDP per capita reflects the ______ income of residents in a country or region.",
    answer: "average",
    accept: ["average", "mean"],
    explanation: "GDP per capita = GDP / Total population, showing the average income per person."
  },
  {
    id: "u8_2_fb_07", unit: 8, stars: 2, type: "fill_blank", topic: "8.1B Industries",
    prompt: "Mining and ______ extract rocks and minerals from the earth and belong to the primary industry.",
    answer: "quarrying",
    accept: ["quarrying", "quarry"],
    explanation: "Primary industry includes agriculture, fishery, forestry, mining and quarrying."
  },
  {
    id: "u8_2_fb_08", unit: 8, stars: 2, type: "fill_blank", topic: "8.2 History",
    prompt: "In the 1950s–1970s, Hong Kong underwent its first economic transformation and became an ______ centre.",
    answer: "industrial",
    accept: ["industrial", "manufacturing"],
    explanation: "During the 1950s–70s, Hong Kong transformed from an entrepot into a booming industrial centre."
  },
  {
    id: "u8_2_fb_09", unit: 8, stars: 2, type: "fill_blank", topic: "8.2 Characteristics",
    prompt: "In an ______ economy like Hong Kong, goods, services, capital and talents can flow freely across borders.",
    answer: "open",
    accept: ["open", "highly open"],
    explanation: "Hong Kong is a highly open economy where residents and non-residents freely participate in economic activities."
  },
  {
    id: "u8_2_fb_10", unit: 8, stars: 2, type: "fill_blank", topic: "8.2 External Shocks",
    prompt: "In 2008–2009, the collapse of major financial institutions in the US triggered the ______ financial crisis.",
    answer: "global",
    accept: ["global", "world"],
    explanation: "Troubles at major US financial institutions in 2008 triggered the Global Financial Crisis."
  },
  {
    id: "u8_2_fb_11", unit: 8, stars: 2, type: "fill_blank", topic: "8.3 Economic Security",
    prompt: "Maintaining Hong Kong's own financial security helps safeguard ______ economic security.",
    answer: "national",
    accept: ["national", "the country's", "china's"],
    explanation: "Hong Kong is an inseparable part of China; stabilising HK's economy protects national economic security."
  },
  {
    id: "u8_2_fb_12", unit: 8, stars: 2, type: "fill_blank", topic: "8.2 Key Industries",
    prompt: "In 2023, ______ services had the largest share of Hong Kong's GDP among the four key industries (24.9%).",
    answer: "financial",
    accept: ["financial", "finance"],
    explanation: "Financial services contributed HK$727.1 billion (24.9% of GDP) in 2023."
  },
  {
    id: "u8_2_fb_13", unit: 8, stars: 2, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "If a country's CPI drops for three consecutive years, the general price level is falling, indicating ______.",
    answer: "deflation",
    accept: ["deflation"],
    explanation: "Consecutive decreases in CPI show a continuous fall in general prices (deflation)."
  },

  {
    id: "u8_2_mt_06", unit: 8, stars: 2, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each economic indicator to the condition it reflects.",
    pairs: [
      { left: "GDP per capita", right: "Average income per resident" },
      { left: "Unemployment rate", right: "Conditions of the labour market" },
      { left: "Inflation rate", right: "Percentage change in CPI" }
    ],
    explanation: "Each indicator illuminates a distinct dimension of economic performance."
  },
  {
    id: "u8_2_mt_07", unit: 8, stars: 2, type: "matching", topic: "8.2 History",
    prompt: "Match each historical event to its consequence for Hong Kong.",
    pairs: [
      { left: "1951 UN embargo on China", right: "Re-export fell; HK boosted factories" },
      { left: "1972 forex control removed", right: "HK grew into an open international market" },
      { left: "1978 Mainland reform & opening-up", right: "HK factories moved north; services rose" }
    ],
    explanation: "External and national turning points drove each of Hong Kong's economic transformations."
  },
  {
    id: "u8_2_mt_08", unit: 8, stars: 2, type: "matching", topic: "8.2 External Shocks",
    prompt: "Match each COVID-19 measure to its economic impact in Hong Kong.",
    pairs: [
      { left: "Border closures & quarantine", right: "Tourist & business arrivals plunged" },
      { left: "Restaurant & crowd limits", right: "Local citizens consumed less" },
      { left: "Severe drop in customers", right: "Companies laid off staff or closed" }
    ],
    explanation: "Both international travel curbs and local anti-pandemic rules lowered GDP and raised unemployment."
  },
  {
    id: "u8_2_mt_09", unit: 8, stars: 2, type: "matching", topic: "8.3 National Policies",
    prompt: "Match each initiative to the region it primarily connects Hong Kong with.",
    pairs: [
      { left: "1978 Reform & Opening-up", right: "Pearl River Delta factories" },
      { left: "2015 Belt & Road Initiative", right: "Partner nations across Asia, Europe & Africa" },
      { left: "2019 GBA Development", right: "Guangdong, Hong Kong & Macao cities" }
    ],
    explanation: "Hong Kong seized successive national initiatives to expand both regional and global business networks."
  },
  {
    id: "u8_2_mt_10", unit: 8, stars: 2, type: "matching", topic: "8.1B Industries",
    prompt: "Match each Hong Kong GDP trend (Section 8.2) to the industry activity.",
    pairs: [
      { left: "Small but stable share of GDP", right: "Agriculture, fishery, mining & quarrying" },
      { left: "Downward trend in GDP share", right: "Construction & import/export trading" },
      { left: "Upward trend in GDP share", right: "Finance and insurance" }
    ],
    explanation: "Textbook data reading shows finance & insurance trending upward as HK became more service-driven."
  },
  {
    id: "u8_2_mt_11", unit: 8, stars: 2, type: "matching", topic: "8.2 External Shocks",
    prompt: "Match each crisis to the industry it struck most visibly.",
    pairs: [
      { left: "1997 Asian Financial Crisis", right: "Stock and property markets" },
      { left: "2003 SARS outbreak", right: "Tourism and retail shops" },
      { left: "2008 Global Financial Crisis", right: "Major US & global financial institutions" }
    ],
    explanation: "Financial crises hit asset markets first, while public health crises hit tourism, aviation and retail immediately."
  },
  {
    id: "u8_2_mt_12", unit: 8, stars: 2, type: "matching", topic: "8.3 Economic Security",
    prompt: "Match each scenario to whether it strengthens or threatens national security.",
    pairs: [
      { left: "Prosperous & stable economy", right: "Provides resources & social stability" },
      { left: "Severe economic downturn", right: "Triggers hardship & social unrest" },
      { left: "Sound financial regulation", right: "Prevents foreign market risk spillover" }
    ],
    explanation: "Economic stability supplies the resources and social stability essential to national security."
  },
  {
    id: "u8_2_mt_13", unit: 8, stars: 2, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each person to their labour-force status.",
    pairs: [
      { left: "Full-time office clerk (age 28)", right: "Employed population" },
      { left: "Job-seeker actively applying (age 22)", right: "Unemployed population" },
      { left: "Both groups added together", right: "Total labour force" }
    ],
    explanation: "Labour force = Employed population + Unemployed population (aged 15+)."
  },

  // =========================================================================
  // UNIT 8 — 3-STAR EXPANSION (+30: 8 sp, 8 mcq, 7 fb, 7 mt)
  // =========================================================================
  {
    id: "u8_3_sp_06", unit: 8, stars: 3, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the transport of bulk cargo goods by ship, air or truck (______ transport / ______ forwarding).",
    answer: "freight",
    explanation: "Trading and logistics includes import/export trade, freight transport, warehousing and freight forwarding."
  },
  {
    id: "u8_3_sp_07", unit: 8, stars: 3, type: "spelling", topic: "8.2 History",
    prompt: "Spell the shipyard facility where ships are built and repaired (e.g., Taikoo ______).",
    answer: "dockyard",
    explanation: "Growing foreign trade in 1940 drove Hong Kong's maritime and dockyard industries, such as Taikoo Dockyard."
  },
  {
    id: "u8_3_sp_08", unit: 8, stars: 3, type: "spelling", topic: "8.2 COVID Impact",
    prompt: "Spell the mandatory isolation period required for arriving travellers during COVID-19.",
    answer: "quarantine",
    explanation: "Entry restrictions, mandatory quarantine and travel warnings caused arrivals to plunge by 88% in 2020."
  },
  {
    id: "u8_3_sp_09", unit: 8, stars: 3, type: "spelling", topic: "8.2 COVID Impact",
    prompt: "Spell the airline and civil aircraft industry badly hit when borders closed during COVID-19.",
    answer: "aviation",
    explanation: "Aviation, travel, catering, retail and transportation all suffered sharp declines during the pandemic."
  },
  {
    id: "u8_3_sp_10", unit: 8, stars: 3, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the food-and-beverage restaurant industry hit by gathering limits and early closing hours during COVID-19.",
    answer: "catering",
    explanation: "Restrictions on dining hours and seating directly hurt Hong Kong's catering industry."
  },
  {
    id: "u8_3_sp_11", unit: 8, stars: 3, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the state of being financially thriving and successful (a ______ economy strengthens national power).",
    answer: "prosperous",
    explanation: "A prosperous economy strengthens national power and safeguards stability."
  },
  {
    id: "u8_3_sp_12", unit: 8, stars: 3, type: "spelling", topic: "8.2 Characteristics",
    prompt: "Spell the adjective describing money invested FROM overseas INTO Hong Kong (______ direct investment).",
    answer: "inward",
    explanation: "In 2023, Hong Kong ranked 4th globally in inward direct investment (US$1,127B)."
  },
  {
    id: "u8_3_sp_13", unit: 8, stars: 3, type: "spelling", topic: "8.2 Characteristics",
    prompt: "Spell the adjective describing money invested FROM Hong Kong INTO overseas economies (______ direct investment).",
    answer: "outward",
    explanation: "In 2023, Hong Kong ranked 5th globally in outward direct investment (US$104.3B)."
  },

  {
    id: "u8_3_mcq_06", unit: 8, stars: 3, type: "mcq", topic: "8.1A Indicators",
    prompt: "In Country Z, GDP per capita rose by 15% over five years, yet low-income families report no improvement in their living standards. Which explanation is MOST accurate?",
    options: [
      "GDP per capita is only an average; income growth may have gone mainly to high-income groups, widening the income gap",
      "GDP per capita always drops when rich people earn more",
      "The government forgot to count factories in GDP",
      "Low-income families are never included in total population"
    ],
    answerIndex: 0,
    explanation: "GDP per capita does not guarantee equal living standards; it can rise even if only part of the population sees higher income."
  },
  {
    id: "u8_3_mcq_07", unit: 8, stars: 3, type: "mcq", topic: "8.2 History",
    prompt: "Between 1986 and 1996, clothing businesses in Hong Kong fell from 9,247 to 2,828, and textile businesses fell from 5,371 to 2,654. What was the PRIMARY cause?",
    options: [
      "China's 1978 reform and opening-up attracted many Hong Kong factories to relocate to the Mainland",
      "The United Nations imposed a new embargo in 1990",
      "Hong Kong residents stopped wearing clothes",
      "Hong Kong returned to agriculture and salt farming"
    ],
    answerIndex: 0,
    explanation: "After 1978 reform and opening-up, Hong Kong manufacturers relocated north while HK pivoted to re-exports and financial services."
  },
  {
    id: "u8_3_mcq_08", unit: 8, stars: 3, type: "mcq", topic: "8.2 Characteristics",
    prompt: "From 2013 to 2022, Hong Kong's total external trade (around HK$9,000–11,363B) was consistently 3 to 4 times larger than its GDP (~HK$2,138–2,868B). What does this prove?",
    options: [
      "Hong Kong has a highly externally oriented economy",
      "Hong Kong is a closed self-sufficient economy",
      "Hong Kong has zero service industries",
      "Hong Kong's GDP was shrinking every year"
    ],
    answerIndex: 0,
    explanation: "When total external trade consistently exceeds GDP, the economy is highly externally oriented."
  },
  {
    id: "u8_3_mcq_09", unit: 8, stars: 3, type: "mcq", topic: "8.3 Ties with Country",
    prompt: "Which of the following correctly describe Hong Kong's contributions to the country's development? (i) Providing capital and bringing in foreign investment (ii) Helping Mainland firms open overseas markets (iii) Bringing in accounting, legal and asset management professionals (iv) Closing all Mainland trade channels",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Hong Kong contributes capital, FDI, overseas market gateways and high-standard professional services to national development."
  },
  {
    id: "u8_3_mcq_10", unit: 8, stars: 3, type: "mcq", topic: "8.1A Indicators",
    prompt: "Why does mild inflation commonly occur when an economy is performing well? (i) Employment is healthy and consumption desire is high (ii) Enterprise and government investment sentiment rises (iii) Demand for goods, services and production resources rises (iv) Everyone stops spending money",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Strong employment, consumption and investment boost demand for goods and resources, pushing CPI upward (inflation)."
  },
  {
    id: "u8_3_mcq_11", unit: 8, stars: 3, type: "mcq", topic: "8.2 External Shocks",
    prompt: "Which statement about the 2003 SARS outbreak in Hong Kong is INCORRECT?",
    options: [
      "The World Health Organization (WHO) once declared Hong Kong an infected region",
      "Tourist arrivals fell sharply, severely hurting tourism and retail",
      "Many local businesses closed down due to lack of customers",
      "Hong Kong's GDP grew by 20% immediately during the outbreak"
    ],
    answerIndex: 3,
    explanation: "SARS caused a sharp drop in tourism and retail, dragging Hong Kong's GDP down by -1.8% in 2003 before CEPA aided recovery in 2004."
  },
  {
    id: "u8_3_mcq_12", unit: 8, stars: 3, type: "mcq", topic: "8.1B Interdependence",
    prompt: "A chicken farm relies on a power company for electricity, sells chickens to a processing factory, and uses a transport company to deliver them. Which concept does this best illustrate?",
    options: [
      "Interdependence of primary, secondary and tertiary industries",
      "Economic deflation",
      "Foreign exchange control",
      "Trade embargo"
    ],
    answerIndex: 0,
    explanation: "Primary (farm), secondary (power & processing factory), and tertiary (transport & restaurants) industries are mutually interdependent."
  },
  {
    id: "u8_3_mcq_13", unit: 8, stars: 3, type: "mcq", topic: "8.2 History",
    prompt: "Which statement about Hong Kong's second transformation (late 1970s to late 1990s) is CORRECT?",
    options: [
      "Revival of Mainland re-export trade and government financial reforms turned HK into an Asia-Pacific international trade and financial centre",
      "Manufacturing rose to 90% of Hong Kong's GDP",
      "Hong Kong stopped operating its container port",
      "Oyster farming became the top export earner again"
    ],
    answerIndex: 0,
    explanation: "Mainland foreign trade revived HK's entrepot role while financial reforms established HK as an Asia-Pacific financial hub."
  },

  {
    id: "u8_3_fb_06", unit: 8, stars: 3, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "In places with wide ______ gaps, a high GDP per capita does not mean all residents enjoy the same living standard.",
    answer: "income",
    accept: ["income", "wealth"],
    explanation: "Wide income gaps mean high average GDP per capita can mask big disparities between high- and low-income residents."
  },
  {
    id: "u8_3_fb_07", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 Key Industries",
    prompt: "Hong Kong adopts a ______ trade policy allowing the free flow of goods and capital, which encourages trading and logistics.",
    answer: "free",
    accept: ["free", "free trade"],
    explanation: "Hong Kong's free trade policy underpins its trading, logistics and financial competitiveness."
  },
  {
    id: "u8_3_fb_08", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 External Shocks",
    prompt: "During the 2003 SARS outbreak, the World Health ______ (WHO) once declared Hong Kong as an infected region.",
    answer: "Organization",
    accept: ["organization", "organisation"],
    explanation: "The WHO travel advisory drastically reduced overseas visitors to Hong Kong in 2003."
  },
  {
    id: "u8_3_fb_09", unit: 8, stars: 3, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "Under CEPA, Hong Kong's professionals (such as lawyers and accountants) can enter the Mainland, bringing quality talent, technology and international ______.",
    answer: "networks",
    accept: ["networks", "network"],
    explanation: "CEPA lets HK professionals bring global networks and high standards to Mainland enterprises."
  },
  {
    id: "u8_3_fb_10", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 History",
    prompt: "In 1972, the Hong Kong Government removed controls on ______ exchange, helping HK become a fully open international market.",
    answer: "foreign",
    accept: ["foreign", "foreign exchange"],
    explanation: "Removing foreign exchange controls in 1972 accelerated the growth of Hong Kong's financial markets."
  },
  {
    id: "u8_3_fb_11", unit: 8, stars: 3, type: "fill_blank", topic: "8.3 National Opportunities",
    prompt: "Following China's 1978 reform and opening-up, Hong Kong enterprises seized incentives to develop in the ______ River Delta region.",
    answer: "Pearl",
    accept: ["pearl", "pearl river delta", "prd"],
    explanation: "Many Hong Kong industrialists expanded production in the nearby Pearl River Delta after 1978."
  },
  {
    id: "u8_3_fb_12", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 External Shocks",
    prompt: "A poor external environment leads to decreases in Hong Kong's ______, investments and consumption, dragging down GDP.",
    answer: "exports",
    accept: ["exports", "export"],
    explanation: "Lower foreign demand reduces exports, while cautious firms cut investments and households cut consumption."
  },

  {
    id: "u8_3_mt_06", unit: 8, stars: 3, type: "matching", topic: "8.2 External Transmission",
    prompt: "Match each actor's reaction during a global economic crisis to its economic channel.",
    pairs: [
      { left: "Foreign buyers order fewer HK goods", right: "Decline in exports" },
      { left: "Enterprises cancel expansion plans", right: "Decline in investment" },
      { left: "Locals & tourists spend less", right: "Decline in consumption" },
      { left: "Firms lay off staff or shut down", right: "Rise in unemployment rate" }
    ],
    explanation: "External downturns hit Hong Kong through exports, investment, consumption and the labour market."
  },
  {
    id: "u8_3_mt_07", unit: 8, stars: 3, type: "matching", topic: "8.2 Characteristics Data",
    prompt: "Match each 2023 global investment fact about Hong Kong.",
    pairs: [
      { left: "Inward direct investment rank", right: "No. 4 in the world" },
      { left: "Inward direct investment amount", right: "US$1,127 billion" },
      { left: "Outward direct investment rank", right: "No. 5 in the world" },
      { left: "Outward direct investment amount", right: "US$104.3 billion" }
    ],
    explanation: "Free capital flows make Hong Kong both a top destination and top source of direct investment."
  },
  {
    id: "u8_3_mt_08", unit: 8, stars: 3, type: "matching", topic: "8.3 Country & HK",
    prompt: "Match each stakeholder in CEPA to their benefit.",
    pairs: [
      { left: "HK product exporter", right: "Zero tariff into Mainland market" },
      { left: "HK retail & hotel owner", right: "More visitors via Individual Visit Scheme" },
      { left: "HK lawyer / accountant", right: "Provides services & global links in Mainland" },
      { left: "HK investor", right: "Favourable treatment & investment protection" }
    ],
    explanation: "CEPA benefits exporters, tourism/retail, professional services and investors on both sides."
  },
  {
    id: "u8_3_mt_09", unit: 8, stars: 3, type: "matching", topic: "8.1A Country Cases",
    prompt: "Match each textbook case (Country C vs Country D) to its indicator.",
    pairs: [
      { left: "Country C GDP growth (-1.6%)", right: "Experiencing economic recession" },
      { left: "Country C unemployment (16.6%)", right: "Difficult for workers to find jobs" },
      { left: "Country D GDP growth (+4.0%)", right: "Experiencing healthy economic growth" },
      { left: "Country D CPI rising mildly", right: "Mild inflation in good economy" }
    ],
    explanation: "Country C illustrates recession/deflation, while Country D illustrates economic growth/mild inflation."
  },
  {
    id: "u8_3_mt_10", unit: 8, stars: 3, type: "matching", topic: "8.2 History",
    prompt: "Match each landmark development to its era in Hong Kong's history.",
    pairs: [
      { left: "Taikoo Dockyard & foreign trade", right: "Entrepot era (1840–1940)" },
      { left: "Manufacturing peaked at 30% GDP", right: "1960s Industrialisation" },
      { left: "Clothing factories dropped by >60%", right: "1986–1996 Relocation to Mainland" },
      { left: "Services reached 93.5% of GDP", right: "2023 High value-added service economy" }
    ],
    explanation: "Tracking these milestones explains how Hong Kong's industrial structure evolved over time."
  },
  {
    id: "u8_3_mt_11", unit: 8, stars: 3, type: "matching", topic: "8.3 Economic Security",
    prompt: "Match each financial risk factor to its HKSAR Government safeguard.",
    pairs: [
      { left: "Currency attack / exchange volatility", right: "Uphold linked exchange rate system" },
      { left: "Sudden overseas market shocks", right: "Monitor external financial environment" },
      { left: "Banking or insurance instability", right: "Improve financial regulatory system" },
      { left: "Contagion into the Mainland", right: "Prevent foreign risk spillover" }
    ],
    explanation: "These four pillars protect both Hong Kong's financial stability and national economic security."
  },
  {
    id: "u8_3_mt_12", unit: 8, stars: 3, type: "matching", topic: "8.2 Key Industries Value",
    prompt: "Match each of Hong Kong's four key industries to its 2023 value added (HK$).",
    pairs: [
      { left: "Financial services", right: "HK$727.1 billion" },
      { left: "Trading and logistics", right: "HK$548.8 billion" },
      { left: "Professional & producer services", right: "HK$314.8 billion" },
      { left: "Tourism", right: "HK$75.3 billion" }
    ],
    explanation: "Together, the four key industries generated HK$1,666.1 billion (57.1% of GDP) in 2023."
  }
];
