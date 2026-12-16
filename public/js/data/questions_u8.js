// Unit 8: Economic Performance of Hong Kong (Module 2.4)
// 100 curated S2 EMI questions: 20 per star level (1★–5★), 5 each of spelling, mcq, fill_blank, matching.

export const QUESTIONS_U8 = [
  // =========================================================================
  // 1-STAR (20 questions: 5 spelling, 5 mcq, 5 fill_blank, 5 matching)
  // =========================================================================
  {
    id: "u8_1_sp_01", unit: 8, stars: 1, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the term for a continuous rise in the general price level.",
    answer: "inflation",
    explanation: "Inflation refers to a continuous rise in the general price level."
  },
  {
    id: "u8_1_sp_02", unit: 8, stars: 1, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the term for a continuous fall in the general price level.",
    answer: "deflation",
    explanation: "Deflation refers to a continuous fall in the general price level."
  },
  {
    id: "u8_1_sp_03", unit: 8, stars: 1, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the industry level that uses natural resources to produce food and raw materials (e.g., farming and fishing).",
    answer: "primary",
    explanation: "Primary industry uses natural resources to produce food and raw materials."
  },
  {
    id: "u8_1_sp_04", unit: 8, stars: 1, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the industry level that provides services to enterprises and consumers.",
    answer: "tertiary",
    explanation: "Tertiary industry provides services such as banking, retail, transport and tourism."
  },
  {
    id: "u8_1_sp_05", unit: 8, stars: 1, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the key Hong Kong industry that attracts overseas visitors to sightsee, dine and stay in hotels.",
    answer: "tourism",
    explanation: "Tourism is one of Hong Kong's four key industries."
  },

  {
    id: "u8_1_mcq_01", unit: 8, stars: 1, type: "mcq", topic: "8.1A Indicators",
    prompt: "What does the abbreviation 'GDP' stand for?",
    options: [
      "Gross Domestic Product",
      "General Development Plan",
      "Global Dollar Price",
      "Government Direct Profit"
    ],
    answerIndex: 0,
    explanation: "GDP stands for Gross Domestic Product, the sum of market values of products and services produced in a period."
  },
  {
    id: "u8_1_mcq_02", unit: 8, stars: 1, type: "mcq", topic: "8.1B Industries",
    prompt: "Which of the following is an example of the primary industry?",
    options: [
      "A fisherman catching fish from the ocean",
      "A factory making smartphones",
      "A bank providing loans",
      "A deliveryman transporting parcels"
    ],
    answerIndex: 0,
    explanation: "Fishing directly uses natural resources from the ocean, making it a primary production activity."
  },
  {
    id: "u8_1_mcq_03", unit: 8, stars: 1, type: "mcq", topic: "8.1B Industries",
    prompt: "Which of the following is an example of the tertiary industry?",
    options: [
      "Coal mining",
      "House construction",
      "Banking and insurance services",
      "Fruit farming"
    ],
    answerIndex: 2,
    explanation: "Banking and insurance provide services to enterprises and consumers, belonging to the tertiary industry."
  },
  {
    id: "u8_1_mcq_04", unit: 8, stars: 1, type: "mcq", topic: "8.2 Industrial Structure",
    prompt: "Which industry accounts for the largest share of Hong Kong's GDP today?",
    options: [
      "Primary industry",
      "Secondary industry",
      "Tertiary industry",
      "Mining industry"
    ],
    answerIndex: 2,
    explanation: "Hong Kong is a service-driven economy where the tertiary (service) sector accounted for 93.5% of GDP in 2023."
  },
  {
    id: "u8_1_mcq_05", unit: 8, stars: 1, type: "mcq", topic: "8.1A Indicators",
    prompt: "When the economy is performing well, what usually happens to the unemployment rate?",
    options: [
      "It stays low because enterprises employ more staff",
      "It rises sharply because factories close",
      "It always reaches 50%",
      "It becomes impossible to measure"
    ],
    answerIndex: 0,
    explanation: "In a good economy, enterprises hire more staff, keeping the unemployment rate low."
  },

  {
    id: "u8_1_fb_01", unit: 8, stars: 1, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "Gross Domestic Product (GDP) is the sum of the market values of all products and ______ produced in a country or region in a given period.",
    answer: "services",
    accept: ["services", "service"],
    explanation: "GDP sums the market values of both products (goods) and services produced in a given period."
  },
  {
    id: "u8_1_fb_02", unit: 8, stars: 1, type: "fill_blank", topic: "8.1B Industries",
    prompt: "______ production turns raw materials into finished or semi-finished products, or provides energy and water.",
    answer: "Secondary",
    accept: ["secondary", "secondary industry"],
    explanation: "Secondary production includes manufacturing, construction, and electricity/water supply."
  },
  {
    id: "u8_1_fb_03", unit: 8, stars: 1, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "An increase in the Consumer Price Index (CPI) means a rise in the general price level and cost of ______.",
    answer: "living",
    accept: ["living"],
    explanation: "Higher CPI indicates a rising general price level and higher cost of living."
  },
  {
    id: "u8_1_fb_04", unit: 8, stars: 1, type: "fill_blank", topic: "8.2 History",
    prompt: "Before 1840, agriculture and ______ (such as oyster farming) were the main industries in Hong Kong.",
    answer: "fisheries",
    accept: ["fisheries", "fishery", "fishing"],
    explanation: "Before 1840, Hong Kong's main industries were agriculture and fisheries, including oyster farming and salt production."
  },
  {
    id: "u8_1_fb_05", unit: 8, stars: 1, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "Hong Kong's largest trading partner in re-export trade is the Chinese ______.",
    answer: "Mainland",
    accept: ["mainland", "mainland china", "china"],
    explanation: "The Chinese Mainland is Hong Kong's largest trading partner in re-export trade."
  },

  {
    id: "u8_1_mt_01", unit: 8, stars: 1, type: "matching", topic: "8.1B Industries",
    prompt: "Match each production activity to its industry level.",
    pairs: [
      { left: "Harvesting fruit from trees", right: "Primary industry" },
      { left: "Building houses with cement", right: "Secondary industry" },
      { left: "Delivering parcels to homes", right: "Tertiary industry" }
    ],
    explanation: "Farming is primary, construction is secondary, and delivery service is tertiary."
  },
  {
    id: "u8_1_mt_02", unit: 8, stars: 1, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each economic indicator to what it measures.",
    pairs: [
      { left: "GDP", right: "Total market value of output" },
      { left: "Unemployment rate", right: "Share of jobless people in labour force" },
      { left: "CPI", right: "General price level of consumer goods" }
    ],
    explanation: "GDP measures total output value, unemployment rate measures joblessness, and CPI tracks consumer prices."
  },
  {
    id: "u8_1_mt_03", unit: 8, stars: 1, type: "matching", topic: "8.2 Key Industries",
    prompt: "Match each service example to the Hong Kong key industry it belongs to.",
    pairs: [
      { left: "Banking and insurance", right: "Financial services" },
      { left: "Warehousing and freight", right: "Trading and logistics" },
      { left: "Legal and accounting advice", right: "Professional services" }
    ],
    explanation: "These are three of Hong Kong's four key industries (alongside tourism)."
  },
  {
    id: "u8_1_mt_04", unit: 8, stars: 1, type: "matching", topic: "8.1B Industries",
    prompt: "Match each business in the chicken supply chain to its industry sector.",
    pairs: [
      { left: "Chicken farm", right: "Primary industry" },
      { left: "Food processing factory", right: "Secondary industry" },
      { left: "Supermarket", right: "Tertiary industry" }
    ],
    explanation: "Farms supply raw materials (primary), factories process food (secondary), and supermarkets retail goods (tertiary)."
  },
  {
    id: "u8_1_mt_05", unit: 8, stars: 1, type: "matching", topic: "8.1A Indicators",
    prompt: "Match each price trend with the correct economic term.",
    pairs: [
      { left: "General prices keep rising", right: "Inflation" },
      { left: "General prices keep falling", right: "Deflation" },
      { left: "Negative GDP growth", right: "Economic recession" }
    ],
    explanation: "Rising prices = inflation; falling prices = deflation; shrinking GDP = recession."
  },

  // =========================================================================
  // 2-STAR (20 questions: 5 spelling, 5 mcq, 5 fill_blank, 5 matching)
  // =========================================================================
  {
    id: "u8_2_sp_01", unit: 8, stars: 2, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the economic downturn when GDP shrinks and shows negative growth.",
    answer: "recession",
    explanation: "An economic recession occurs when GDP shows a declining trend or negative growth."
  },
  {
    id: "u8_2_sp_02", unit: 8, stars: 2, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the secondary industry activity of making products in factories (e.g., clothing, toys).",
    answer: "manufacturing",
    explanation: "Manufacturing turns raw materials into finished products in factories."
  },
  {
    id: "u8_2_sp_03", unit: 8, stars: 2, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the industry covering freight transport, warehousing and cargo handling.",
    answer: "logistics",
    explanation: "Trading and logistics includes import/export trade, freight transport, warehousing and freight forwarding."
  },
  {
    id: "u8_2_sp_04", unit: 8, stars: 2, type: "spelling", topic: "8.2 History",
    prompt: "Spell the trading port role where goods are imported and then exported to other places (HK's main role 1840–1940).",
    answer: "entrepot",
    accept: ["entrepot", "entrepôt"],
    explanation: "An entrepot is a trading port where goods are re-exported to other places."
  },
  {
    id: "u8_2_sp_05", unit: 8, stars: 2, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the secondary industry activity of building houses, roads and bridges.",
    answer: "construction",
    explanation: "Construction turns raw materials like steel and cement into buildings and infrastructure."
  },

  {
    id: "u8_2_mcq_01", unit: 8, stars: 2, type: "mcq", topic: "8.1A Indicators",
    prompt: "How is GDP per capita calculated?",
    options: [
      "GDP divided by Total population",
      "GDP multiplied by Inflation rate",
      "Total population divided by GDP",
      "Employed population divided by Labour force"
    ],
    answerIndex: 0,
    explanation: "GDP per capita = GDP / Total population of the area."
  },
  {
    id: "u8_2_mcq_02", unit: 8, stars: 2, type: "mcq", topic: "8.1B Industries",
    prompt: "Which of the following are NOT secondary industries? (i) Forestry (ii) Electricity company (iii) Manufacturing (iv) Finance sector",
    options: [
      "(i) and (ii) only",
      "(i) and (iv) only",
      "(ii) and (iii) only",
      "(ii) and (iv) only"
    ],
    answerIndex: 1,
    explanation: "Forestry is primary and finance is tertiary; electricity supply and manufacturing are secondary industries."
  },
  {
    id: "u8_2_mcq_03", unit: 8, stars: 2, type: "mcq", topic: "8.1A Indicators",
    prompt: "Who is included in the 'labour force' when calculating Hong Kong's unemployment rate?",
    options: [
      "All citizens of any age including infants",
      "Employed population plus unemployed population (aged 15 and over)",
      "Only full-time government workers",
      "Only retired people and full-time students"
    ],
    answerIndex: 1,
    explanation: "The labour force equals the employed population plus the unemployed population (aged 15+ seeking work)."
  },
  {
    id: "u8_2_mcq_04", unit: 8, stars: 2, type: "mcq", topic: "8.2 Key Industries",
    prompt: "Which of the following is NOT one of Hong Kong's four key industries?",
    options: [
      "Financial services",
      "Trading and logistics",
      "Cultural and creative industries",
      "Professional and producer services"
    ],
    answerIndex: 2,
    explanation: "The four key industries are financial services, trading and logistics, professional and producer services, and tourism."
  },
  {
    id: "u8_2_mcq_05", unit: 8, stars: 2, type: "mcq", topic: "8.2 External Shocks",
    prompt: "What international event happened in 2001 that seriously affected global tourism and Hong Kong's trade?",
    options: [
      "The 9/11 Terrorist Attacks in the US",
      "The Asian Financial Crisis",
      "The Global Financial Crisis",
      "The COVID-19 pandemic"
    ],
    answerIndex: 0,
    explanation: "On 11 September 2001, terrorist attacks in the US worsened the US recession and hit global tourism and trade."
  },

  {
    id: "u8_2_fb_01", unit: 8, stars: 2, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "The labour force consists of the ______ population and the unemployed population.",
    answer: "employed",
    accept: ["employed"],
    explanation: "Labour force = employed population + unemployed population."
  },
  {
    id: "u8_2_fb_02", unit: 8, stars: 2, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "Calculating the percentage change in the ______ gives the inflation or deflation rate.",
    answer: "Consumer Price Index",
    accept: ["consumer price index", "cpi", "consumption price index"],
    explanation: "The inflation/deflation rate is the percentage change in the Consumer Price Index (CPI)."
  },
  {
    id: "u8_2_fb_03", unit: 8, stars: 2, type: "fill_blank", topic: "8.1B Industries",
    prompt: "The three levels of industry rely on one another and are described as ______.",
    answer: "interdependent",
    accept: ["interdependent", "inter-dependent"],
    explanation: "Primary, secondary and tertiary industries are interdependent — one cannot exist without the others."
  },
  {
    id: "u8_2_fb_04", unit: 8, stars: 2, type: "fill_blank", topic: "8.2 External Shocks",
    prompt: "In 2003, the outbreak of ______ in Hong Kong caused a drastic drop in tourists and severely hit retail and catering.",
    answer: "SARS",
    accept: ["sars", "severe acute respiratory syndrome"],
    explanation: "In March 2003, the SARS outbreak led the WHO to declare Hong Kong an infected region, hitting tourism and retail."
  },
  {
    id: "u8_2_fb_05", unit: 8, stars: 2, type: "fill_blank", topic: "8.3 National Opportunities",
    prompt: "Under CEPA (signed in 2003), eligible goods produced in Hong Kong enjoy a ______ tariff when imported into the Mainland.",
    answer: "zero",
    accept: ["zero", "0", "0%", "zero-tariff"],
    explanation: "CEPA grants zero-tariff treatment to eligible Hong Kong goods exported to the Mainland."
  },

  {
    id: "u8_2_mt_01", unit: 8, stars: 2, type: "matching", topic: "8.2 External Shocks",
    prompt: "Match each external crisis to the year it began.",
    pairs: [
      { left: "Asian Financial Crisis", right: "1997" },
      { left: "SARS outbreak in Hong Kong", right: "2003" },
      { left: "Global Financial Crisis", right: "2008" }
    ],
    explanation: "Asian Financial Crisis (1997–98), SARS (2003), and Global Financial Crisis (2008–09)."
  },
  {
    id: "u8_2_mt_02", unit: 8, stars: 2, type: "matching", topic: "8.2 Characteristics",
    prompt: "Match each characteristic of Hong Kong's economy to its meaning.",
    pairs: [
      { left: "Highly externally oriented", right: "Total external trade exceeds GDP" },
      { left: "Highly open", right: "Capital, goods and talents flow freely" },
      { left: "Service-driven", right: "Tertiary sector is over 90% of GDP" }
    ],
    explanation: "Hong Kong's economy is service-driven (93.5%), highly externally oriented, and highly open."
  },
  {
    id: "u8_2_mt_03", unit: 8, stars: 2, type: "matching", topic: "8.3 National Policies",
    prompt: "Match each national milestone to its launch year.",
    pairs: [
      { left: "Mainland Reform & Opening-up", right: "1978" },
      { left: "Signing of CEPA", right: "2003" },
      { left: "Belt and Road Initiative", right: "2015" }
    ],
    explanation: "1978 Reform & Opening-up, 2003 CEPA, 2015 Belt & Road (and 2019 GBA)."
  },
  {
    id: "u8_2_mt_04", unit: 8, stars: 2, type: "matching", topic: "8.1B Industries",
    prompt: "Match each activity to its correct industry sector.",
    pairs: [
      { left: "Quarrying and mining", right: "Primary industry" },
      { left: "Generating electricity from gas", right: "Secondary industry" },
      { left: "Hotel and restaurant hospitality", right: "Tertiary industry" }
    ],
    explanation: "Mining extracts natural resources (primary), power generation provides energy (secondary), hotels provide services (tertiary)."
  },
  {
    id: "u8_2_mt_05", unit: 8, stars: 2, type: "matching", topic: "8.2 Key Industries",
    prompt: "Match Hong Kong's key industries to their 2023 GDP share rank.",
    pairs: [
      { left: "Financial services (24.9%)", right: "Largest key industry" },
      { left: "Trading and logistics (18.8%)", right: "Second largest key industry" },
      { left: "Tourism (2.6%)", right: "Smallest of the four key industries" }
    ],
    explanation: "In 2023: Financial services (24.9%) > Trading & logistics (18.8%) > Professional services (10.8%) > Tourism (2.6%)."
  },

  // =========================================================================
  // 3-STAR (20 questions: 5 spelling, 5 mcq, 5 fill_blank, 5 matching)
  // =========================================================================
  {
    id: "u8_3_sp_01", unit: 8, stars: 3, type: "spelling", topic: "8.2 History",
    prompt: "Spell the process of shifting from trade/farming to large-scale factory manufacturing (peaked in HK in the 1960s).",
    answer: "industrialisation",
    accept: ["industrialisation", "industrialization"],
    explanation: "Industrialisation peaked in Hong Kong in the 1960s, when manufacturing reached 30% of GDP."
  },
  {
    id: "u8_3_sp_02", unit: 8, stars: 3, type: "spelling", topic: "8.2 History",
    prompt: "Spell the official trade ban imposed by the United Nations on China in 1951 that reduced HK's re-export trade.",
    answer: "embargo",
    explanation: "The 1951 UN embargo on China caused HK's re-export trade to fall, accelerating its shift to manufacturing."
  },
  {
    id: "u8_3_sp_03", unit: 8, stars: 3, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the ratio measuring the proportion of jobless people in the labour force (one word, without 'rate').",
    answer: "unemployment",
    explanation: "Unemployment rate = (Unemployed population / Labour force) × 100%."
  },
  {
    id: "u8_3_sp_04", unit: 8, stars: 3, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the financial instruments (like stocks and bonds) traded alongside banking and insurance in HK's financial sector.",
    answer: "securities",
    explanation: "Financial services cover banking, insurance, and securities."
  },
  {
    id: "u8_3_sp_05", unit: 8, stars: 3, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the term for a fall in the value of a currency (triggered the 1997 Asian Financial Crisis in Southeast Asia).",
    answer: "depreciation",
    accept: ["depreciation", "depreciations"],
    explanation: "Rapid currency depreciations in Southeast Asian countries triggered the 1997–98 Asian Financial Crisis."
  },

  {
    id: "u8_3_mcq_01", unit: 8, stars: 3, type: "mcq", topic: "8.1A Indicators",
    prompt: "Which of the following descriptions about GDP per capita is CORRECT?",
    options: [
      "An increase in GDP per capita means every resident's income has increased",
      "A high GDP per capita guarantees a high living standard for all residents",
      "GDP per capita can rise even if only part of the population's income rises",
      "GDP per capita directly measures the income gap between rich and poor"
    ],
    answerIndex: 2,
    explanation: "GDP per capita is only an average; it can rise even if only a portion of residents earn more."
  },
  {
    id: "u8_3_mcq_02", unit: 8, stars: 3, type: "mcq", topic: "8.1A Indicators",
    prompt: "Country A produces only 20 computers at $200 each and 8 clothes at $20 each in a year. What is Country A's GDP?",
    options: [
      "$4,160",
      "$4,000",
      "$2,200",
      "$4,800"
    ],
    answerIndex: 0,
    explanation: "GDP = (20 × $200) + (8 × $20) = $4,000 + $160 = $4,160."
  },
  {
    id: "u8_3_mcq_03", unit: 8, stars: 3, type: "mcq", topic: "8.2 History",
    prompt: "Which factors contributed to HK's transformation into an industrial centre in the 1950s–70s? (i) Growing demand for daily goods (ii) Mainland entrepreneurs & workers moved to HK (iii) Lax labour laws (iv) UN embargo on China",
    options: [
      "(i) and (iv) only",
      "(ii) and (iii) only",
      "(ii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 2,
    explanation: "Mainland entrepreneurs/workers arriving in HK and the 1951 UN embargo on China drove HK's industrialisation."
  },
  {
    id: "u8_3_mcq_04", unit: 8, stars: 3, type: "mcq", topic: "8.3 Economic Security",
    prompt: "Which measures does the HKSAR Government take to safeguard financial security? (i) Uphold linked exchange rate system (ii) Monitor external financial markets (iii) Ban all foreign capital (iv) Improve financial regulation",
    options: [
      "(i), (ii) and (iii) only",
      "(i), (ii) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 1,
    explanation: "HK keeps capital flowing freely (never bans foreign capital) while upholding the linked exchange rate, monitoring external risks, and improving regulation."
  },
  {
    id: "u8_3_mcq_05", unit: 8, stars: 3, type: "mcq", topic: "8.2 External Shocks",
    prompt: "During the COVID-19 pandemic in 2020, Hong Kong's unemployment rate jumped sharply from 2.9% (2019) to what level?",
    options: [
      "3.4%",
      "5.8%",
      "9.5%",
      "12.0%"
    ],
    answerIndex: 1,
    explanation: "Hong Kong's unemployment rate rose sharply from 2.9% in 2019 to 5.8% in 2020 during the pandemic, returning to 2.9% in 2023."
  },

  {
    id: "u8_3_fb_01", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 History",
    prompt: "Following the country's ______ and opening-up in 1978, many Hong Kong factories relocated to the Mainland.",
    answer: "reform",
    accept: ["reform", "reform and opening-up", "reform and opening up"],
    explanation: "China's 1978 reform and opening-up led HK factories to move north while reviving HK's re-export and service economy."
  },
  {
    id: "u8_3_fb_02", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 Characteristics",
    prompt: "Because Hong Kong relies heavily on foreign markets and total trade consistently exceeds GDP, it is a highly ______ oriented economy.",
    answer: "externally",
    accept: ["externally", "externally oriented", "externally-oriented"],
    explanation: "A highly externally oriented economy depends heavily on external trade."
  },
  {
    id: "u8_3_fb_03", unit: 8, stars: 3, type: "fill_blank", topic: "8.3 National Opportunities",
    prompt: "In 2019, the country promoted the development of the Guangdong-Hong Kong-Macao ______ (abbreviation or full name).",
    answer: "Greater Bay Area",
    accept: ["greater bay area", "gba", "guangdong-hong kong-macao greater bay area"],
    explanation: "In 2019, the Guangdong-Hong Kong-Macao Greater Bay Area (GBA) strengthened HK's regional integration."
  },
  {
    id: "u8_3_fb_04", unit: 8, stars: 3, type: "fill_blank", topic: "8.3 Economic Security",
    prompt: "To maintain currency stability and financial security, the HKSAR Government upholds the ______ exchange rate system.",
    answer: "linked",
    accept: ["linked", "linked exchange rate"],
    explanation: "Upholding the linked exchange rate system ensures the stability of the Hong Kong dollar."
  },
  {
    id: "u8_3_fb_05", unit: 8, stars: 3, type: "fill_blank", topic: "8.2 History",
    prompt: "Between 1840 and 1940, Hong Kong's dominant economic activity was ______ trade, where goods passed through HK to other places.",
    answer: "re-export",
    accept: ["re-export", "reexport", "re-export trade", "re-exports"],
    explanation: "From 1840 to 1940, re-export trade was Hong Kong's main industry."
  },

  {
    id: "u8_3_mt_01", unit: 8, stars: 3, type: "matching", topic: "8.2 History",
    prompt: "Match each historical era to Hong Kong's economic role.",
    pairs: [
      { left: "Before 1840", right: "Agriculture and fisheries" },
      { left: "1840–1940", right: "Entrepot (re-export trade)" },
      { left: "1950s–1970s", right: "Industrial centre" },
      { left: "Late 1990s–Today", right: "Global international financial centre" }
    ],
    explanation: "Hong Kong transformed from farming/fishing → entrepot → industrial centre → Asia-Pacific hub → global IFC."
  },
  {
    id: "u8_3_mt_02", unit: 8, stars: 3, type: "matching", topic: "8.2 Key Industries",
    prompt: "Match all four key industries of Hong Kong to their core activities.",
    pairs: [
      { left: "Financial services", right: "Banking, insurance & securities" },
      { left: "Trading & logistics", right: "Import/export & freight forwarding" },
      { left: "Professional services", right: "Legal, accounting & consultancy" },
      { left: "Tourism", right: "Visitor attractions & hospitality" }
    ],
    explanation: "Together, these four key industries contributed 57.1% of Hong Kong's GDP in 2023."
  },
  {
    id: "u8_3_mt_03", unit: 8, stars: 3, type: "matching", topic: "8.3 National Opportunities",
    prompt: "Match each national initiative to how Hong Kong benefits or contributes.",
    pairs: [
      { left: "CEPA (2003)", right: "Zero tariff & Individual Visit Scheme" },
      { left: "Belt & Road (2015)", right: "Bridge for financing & logistics" },
      { left: "GBA (2019)", right: "Close partnership with Pearl River cities" },
      { left: "Reform & Opening-up (1978)", right: "HK factories expanded to Pearl River Delta" }
    ],
    explanation: "Each national milestone created new engines of growth for Hong Kong and the Mainland."
  },
  {
    id: "u8_3_mt_04", unit: 8, stars: 3, type: "matching", topic: "8.2 External Shocks",
    prompt: "Match each crisis to its primary direct cause or trigger.",
    pairs: [
      { left: "1997 Asian Financial Crisis", right: "Southeast Asian currency depreciations" },
      { left: "2001 Slowdown", right: "9/11 terrorist attacks in the US" },
      { left: "2008 Global Financial Crisis", right: "Collapse of major US financial institutions" },
      { left: "2019–2023 Crisis", right: "COVID-19 border closures & restrictions" }
    ],
    explanation: "Because HK is highly externally oriented, global financial and public health shocks directly hit its economy."
  },
  {
    id: "u8_3_mt_05", unit: 8, stars: 3, type: "matching", topic: "8.1B Interdependence",
    prompt: "Match how each industry supports the other industries.",
    pairs: [
      { left: "Primary → Secondary", right: "Supplies raw materials for factories" },
      { left: "Secondary → Tertiary", right: "Supplies finished products for retail" },
      { left: "Secondary → Primary", right: "Provides electricity & producer goods" },
      { left: "Tertiary → Primary & Secondary", right: "Provides transport & financing services" }
    ],
    explanation: "All three industry levels rely on one another in an interdependent network."
  },

  // =========================================================================
  // 4-STAR (20 questions: 5 spelling, 5 mcq, 5 fill_blank, 5 matching)
  // =========================================================================
  {
    id: "u8_4_sp_01", unit: 8, stars: 4, type: "spelling", topic: "8.1B Industries",
    prompt: "Spell the noun describing the mutual reliance among primary, secondary and tertiary industries.",
    answer: "interdependence",
    explanation: "Interdependence means the three levels of industry depend on one another."
  },
  {
    id: "u8_4_sp_02", unit: 8, stars: 4, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the service of storing commercial goods before distribution (part of trading & logistics).",
    answer: "warehousing",
    explanation: "Trading and logistics covers import/export trade, freight transport, warehousing, and freight forwarding."
  },
  {
    id: "u8_4_sp_03", unit: 8, stars: 4, type: "spelling", topic: "8.2 Key Industries",
    prompt: "Spell the professional service offering expert business or management advice (alongside legal and accounting).",
    answer: "consultancy",
    explanation: "Professional and producer services include legal, accounting and consultancy services."
  },
  {
    id: "u8_4_sp_04", unit: 8, stars: 4, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the adjective describing a system of rules and supervision (e.g., financial ______ system).",
    answer: "regulatory",
    explanation: "Improving the financial regulatory system safeguards banking, securities and insurance stability."
  },
  {
    id: "u8_4_sp_05", unit: 8, stars: 4, type: "spelling", topic: "8.2 History",
    prompt: "Spell the term for business founders/owners who came from the Mainland in the 1950s and boosted HK's factories.",
    answer: "entrepreneurs",
    accept: ["entrepreneurs", "entrepreneur"],
    explanation: "A large number of Mainland entrepreneurs and workers arrived in HK in the early 1950s, boosting manufacturing."
  },

  {
    id: "u8_4_mcq_01", unit: 8, stars: 4, type: "mcq", topic: "8.1A Calculation",
    prompt: "In Country B, the employed population is 3,000 and the unemployed population is 100. What is the unemployment rate (rounded to 1 decimal place)?",
    options: [
      "3.3%",
      "3.2%",
      "3.0%",
      "3.5%"
    ],
    answerIndex: 1,
    explanation: "Labour force = 3,000 + 100 = 3,100. Unemployment rate = (100 / 3,100) × 100% ≈ 3.2%."
  },
  {
    id: "u8_4_mcq_02", unit: 8, stars: 4, type: "mcq", topic: "8.2 History",
    prompt: "What major financial policy change did the Hong Kong Government implement in 1972?",
    options: [
      "Removed controls on foreign exchange, helping HK become an open international market",
      "Signed CEPA with the Chinese Mainland",
      "Imposed high tariffs on all imported goods",
      "Banned all manufacturing factories in Hong Kong"
    ],
    answerIndex: 0,
    explanation: "In 1972, the government removed foreign exchange controls, driving the rapid growth of HK's foreign exchange market."
  },
  {
    id: "u8_4_mcq_03", unit: 8, stars: 4, type: "mcq", topic: "8.2 External Shocks",
    prompt: "When a global economic crisis strikes, what is the chain of impact on Hong Kong's economy?",
    options: [
      "Exports, investment and consumption all fall → GDP declines → companies lay off staff → unemployment rises",
      "Exports fall → CPI skyrockets → companies hire more workers → unemployment falls",
      "Tourism rises → local consumption rises → GDP rises → deflation occurs",
      "Foreign investment rises → GDP declines → inflation stops"
    ],
    answerIndex: 0,
    explanation: "A poor external environment lowers exports, investment and consumption, weakening GDP and pushing up unemployment."
  },
  {
    id: "u8_4_mcq_04", unit: 8, stars: 4, type: "mcq", topic: "8.3 Crisis Response",
    prompt: "How did the HKSAR Government successfully defend Hong Kong during the 1997–98 Asian Financial Crisis?",
    options: [
      "Allocated HK$118.1 billion of foreign exchange reserves to buy HK dollars and local stocks",
      "Abolished the Hong Kong dollar and stopped all stock trading for a year",
      "Borrowed money from Southeast Asian banks",
      "Raised income taxes to 50%"
    ],
    answerIndex: 0,
    explanation: "The government spent HK$118.1 billion from foreign exchange reserves to buy HKD and stocks, repelling speculators."
  },
  {
    id: "u8_4_mcq_05", unit: 8, stars: 4, type: "mcq", topic: "8.2 COVID Impact",
    prompt: "Between 2019 and 2020 (COVID-19), Hong Kong's civil aircraft passenger arrivals fell by 88%. How much did total retail sales fall?",
    options: [
      "5%",
      "24%",
      "50%",
      "75%"
    ],
    answerIndex: 1,
    explanation: "Total retail sales dropped by 24%, from HK$431.2 billion in 2019 to HK$326.5 billion in 2020."
  },

  {
    id: "u8_4_fb_01", unit: 8, stars: 4, type: "fill_blank", topic: "8.3 National Opportunities",
    prompt: "Alongside zero tariffs, CEPA allows Mainland residents to travel to Hong Kong individually under the ______ Visit Scheme.",
    answer: "Individual",
    accept: ["individual", "individual visit scheme", "ivs"],
    explanation: "The Individual Visit Scheme (IVS) under CEPA sharply increased Mainland visitors to Hong Kong."
  },
  {
    id: "u8_4_fb_02", unit: 8, stars: 4, type: "fill_blank", topic: "8.3 Economic Security",
    prompt: "National security is the ______ for economic development, while economic development protects national security.",
    answer: "prerequisite",
    accept: ["prerequisite", "foundation", "precondition"],
    explanation: "Textbook principle: National security is the prerequisite for economic development, while economic development safeguards national security."
  },
  {
    id: "u8_4_fb_03", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 Characteristics",
    prompt: "In 2023, Hong Kong ranked No. 4 globally in ______ direct investment (capital flowing into Hong Kong).",
    answer: "inward",
    accept: ["inward", "inward direct investment", "foreign"],
    explanation: "In 2023, HK ranked 4th globally in inward direct investment (US$1,127B) and 5th in outward direct investment."
  },
  {
    id: "u8_4_fb_04", unit: 8, stars: 4, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "When the economy is booming, high consumption and investment increase ______ for goods, services and production resources, pushing up prices.",
    answer: "demand",
    accept: ["demand"],
    explanation: "Higher demand for goods, services and production resources drives up the general price level (inflation)."
  },
  {
    id: "u8_4_fb_05", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 Service Economy",
    prompt: "In 2023, the four key industries combined accounted for ______% of Hong Kong's GDP (to 1 decimal place).",
    answer: "57.1",
    accept: ["57.1", "57.1%"],
    explanation: "The four key industries contributed HK$1,666.1 billion, or 57.1% of HK's GDP in 2023."
  },

  {
    id: "u8_4_mt_01", unit: 8, stars: 4, type: "matching", topic: "8.2 Asian Financial Crisis",
    prompt: "Match each Hong Kong indicator to its impact during the 1997–99 Asian Financial Crisis.",
    pairs: [
      { left: "Stock & property prices", right: "Depreciated by nearly 50%" },
      { left: "Unemployment rate", right: "Rose from 2.2% to 6.2%" },
      { left: "Foreign trade value", right: "Declined by over 10%" },
      { left: "HKSAR Gov response", right: "Used HK$118.1B forex reserves" }
    ],
    explanation: "Stocks/property halved, unemployment nearly tripled (2.2%→6.2%), trade fell >10%, and HK spent $118.1B to stabilise markets."
  },
  {
    id: "u8_4_mt_02", unit: 8, stars: 4, type: "matching", topic: "8.3 Ties with Mainland",
    prompt: "Match each 2022–2023 statistic showing close HK–Mainland economic ties.",
    pairs: [
      { left: "Re-exports TO Mainland", right: "57% of HK total" },
      { left: "Re-exports FROM Mainland", right: "46.6% of HK total" },
      { left: "HK's share of Mainland FDI", right: "55.9% accumulated total" },
      { left: "Mainland's share of HK external inv.", right: "57.7% total" }
    ],
    explanation: "These figures demonstrate Hong Kong and the Mainland's deeply integrated trade and financial ties."
  },
  {
    id: "u8_4_mt_03", unit: 8, stars: 4, type: "matching", topic: "8.3 CEPA Benefits",
    prompt: "Match each CEPA benefit to whether it primarily helps Hong Kong or the National economy.",
    pairs: [
      { left: "Zero tariff for HK-made goods", right: "Boosts HK exports to Mainland" },
      { left: "Individual Visit Scheme", right: "Boosts HK tourism & retail" },
      { left: "HK lawyers & accountants enter Mainland", right: "Brings talent & global networks to Mainland" },
      { left: "Investment protection & convenience", right: "Encourages HK capital into Mainland" }
    ],
    explanation: "CEPA creates a win-win partnership boosting both Hong Kong's economy and the national economy."
  },
  {
    id: "u8_4_mt_04", unit: 8, stars: 4, type: "matching", topic: "8.1A Formulae",
    prompt: "Match each economic calculation with its correct formula.",
    pairs: [
      { left: "GDP per capita", right: "GDP ÷ Total population" },
      { left: "Unemployment rate", right: "(Unemployed ÷ Labour force) × 100%" },
      { left: "Inflation rate", right: "((CPI current − CPI prev) ÷ CPI prev) × 100%" },
      { left: "GDP growth rate", right: "((GDP current − GDP prev) ÷ GDP prev) × 100%" }
    ],
    explanation: "Mastering these four formulas is essential for Unit 8 data-response questions."
  },
  {
    id: "u8_4_mt_05", unit: 8, stars: 4, type: "matching", topic: "8.3 Economic Security",
    prompt: "Match each HKSAR financial security measure to its purpose.",
    pairs: [
      { left: "Linked exchange rate system", right: "Ensures currency stability" },
      { left: "External market monitoring", right: "Controls imported financial risks" },
      { left: "Improved regulatory system", right: "Steadies banking, securities & insurance" },
      { left: "Preventing risk spillover", right: "Safeguards the country's financial system" }
    ],
    explanation: "Stabilising Hong Kong's financial system directly helps safeguard national economic security."
  },

  // =========================================================================
  // 5-STAR (20 questions: 5 spelling, 5 mcq, 5 fill_blank, 5 matching)
  // =========================================================================
  {
    id: "u8_5_sp_01", unit: 8, stars: 5, type: "spelling", topic: "8.2 Service Economy",
    prompt: "Spell the hyphenated term describing an economy that generates high economic return through advanced services (high ______ economy).",
    answer: "value-added",
    accept: ["value-added", "value added"],
    explanation: "After returning to the Motherland, Hong Kong's service economy evolved into a high value-added economy."
  },
  {
    id: "u8_5_sp_02", unit: 8, stars: 5, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the word meaning 'something required as a prior condition' (National security is the ______ for economic development).",
    answer: "prerequisite",
    explanation: "National security is the prerequisite for economic development."
  },
  {
    id: "u8_5_sp_03", unit: 8, stars: 5, type: "spelling", topic: "8.2 COVID Impact",
    prompt: "Spell the total volume of passengers passing through an airport (civil aircraft passenger ______).",
    answer: "throughput",
    explanation: "Hong Kong's passenger throughput of civil aircraft dropped by 88% in 2020 during COVID-19."
  },
  {
    id: "u8_5_sp_04", unit: 8, stars: 5, type: "spelling", topic: "8.3 Crisis Response",
    prompt: "Spell the verb meaning 'to drive back or force away' (HK ______ international speculators in 1998 — past tense).",
    answer: "repelled",
    explanation: "By deploying foreign exchange reserves, Hong Kong repelled international speculators and stabilised the HKD."
  },
  {
    id: "u8_5_sp_05", unit: 8, stars: 5, type: "spelling", topic: "8.2 History",
    prompt: "Spell the adjective relating to sea trade and shipping (HK's ______ and dockyard industries grew from 1940).",
    answer: "maritime",
    explanation: "Foreign trade boosted Hong Kong's maritime and dockyard industries (such as Taikoo Dockyard)."
  },

  {
    id: "u8_5_mcq_01", unit: 8, stars: 5, type: "mcq", topic: "8.1A Calculation",
    prompt: "Country C's CPI was 100.0 last year and fell to 97.5 this year, while its GDP fell by 1.6% and unemployment rose to 16.6%. Which summary is MOST accurate?",
    options: [
      "Country C is in recession with deflation (-2.5%) and severe labour market difficulty",
      "Country C has mild inflation (+2.5%) and healthy economic growth",
      "Country C has high GDP per capita and full employment",
      "Country C is experiencing stagflation with booming exports"
    ],
    answerIndex: 0,
    explanation: "CPI change = (97.5 − 100)/100 = -2.5% (deflation), negative GDP = recession, 16.6% unemployment = poor labour market."
  },
  {
    id: "u8_5_mcq_02", unit: 8, stars: 5, type: "mcq", topic: "8.1A Data Reading",
    prompt: "Hong Kong's GDP grew from HK$2,260,005 million in 2014 to HK$2,983,408 million in 2023. Approximately what was the 10-year percentage growth?",
    options: [
      "+15%",
      "+27%",
      "+32%",
      "+48%"
    ],
    answerIndex: 2,
    explanation: "(2,983,408 − 2,260,005) / 2,260,005 × 100% ≈ +32% (while GDP per capita grew by 27%)."
  },
  {
    id: "u8_5_mcq_03", unit: 8, stars: 5, type: "mcq", topic: "8.2 History Order",
    prompt: "Which chronological sequence accurately traces Hong Kong's industrial structure transformations?",
    options: [
      "Agriculture/fisheries → Entrepot → Industrial centre → Asia-Pacific trade/financial centre → Global IFC",
      "Entrepot → Agriculture/fisheries → Global IFC → Industrial centre → Asia-Pacific centre",
      "Industrial centre → Entrepot → Agriculture/fisheries → Asia-Pacific centre → Global IFC",
      "Agriculture/fisheries → Industrial centre → Entrepot → Global IFC → Asia-Pacific centre"
    ],
    answerIndex: 0,
    explanation: "Pre-1840 farming/fishing → 1840–1940 entrepot → 1950s–70s industrial centre → late 1970s–90s Asia-Pacific hub → late 1990s–now global IFC."
  },
  {
    id: "u8_5_mcq_04", unit: 8, stars: 5, type: "mcq", topic: "8.1A Calculation",
    prompt: "In 2003, HK's GDP was HK$1,227,056M. After signing CEPA, GDP rebounded to HK$1,285,324M in 2004. What was the approximate 2004 GDP growth rate?",
    options: [
      "-1.8%",
      "+1.8%",
      "+4.7%",
      "+9.4%"
    ],
    answerIndex: 2,
    explanation: "(1,285,324 − 1,227,056) / 1,227,056 × 100% ≈ +4.7%, showing rapid post-SARS recovery aided by CEPA."
  },
  {
    id: "u8_5_mcq_05", unit: 8, stars: 5, type: "mcq", topic: "8.3 Institutional Strengths",
    prompt: "Which combination best explains WHY Hong Kong can serve as the Mainland's primary gateway for external trade and financing?",
    options: [
      "'One country, two systems' free trade policy + strong international financial & trade institutions",
      "Rich local oil and mineral reserves + large heavy manufacturing factories",
      "Strict foreign exchange controls + high protective tariffs on imports",
      "Isolated domestic market + restriction of non-residents from investing"
    ],
    answerIndex: 0,
    explanation: "Under 'one country, two systems', HK's free trade policy, free flow of goods/capital, and mature financial institutions enable its gateway role."
  },

  {
    id: "u8_5_fb_01", unit: 8, stars: 5, type: "fill_blank", topic: "8.3 National Opportunities",
    prompt: "Write the full English name of the trade pact abbreviated as CEPA: Closer Economic ______ Arrangement.",
    answer: "Partnership",
    accept: ["partnership"],
    explanation: "CEPA stands for the Mainland and Hong Kong Closer Economic Partnership Arrangement (signed 2003)."
  },
  {
    id: "u8_5_fb_02", unit: 8, stars: 5, type: "fill_blank", topic: "8.2 History",
    prompt: "At the peak of industrialisation in the 1960s, the manufacturing industry accounted for ______% of Hong Kong's GDP.",
    answer: "30",
    accept: ["30", "30%"],
    explanation: "In the 1960s, manufacturing peaked at 30% of Hong Kong's GDP."
  },
  {
    id: "u8_5_fb_03", unit: 8, stars: 5, type: "fill_blank", topic: "8.2 Service Economy",
    prompt: "By 2023, the service sector accounted for ______% of Hong Kong's GDP (to 1 decimal place), making it one of the most service-driven economies in the world.",
    answer: "93.5",
    accept: ["93.5", "93.5%"],
    explanation: "In 2023, Hong Kong's service (tertiary) sector accounted for 93.5% of GDP."
  },
  {
    id: "u8_5_fb_04", unit: 8, stars: 5, type: "fill_blank", topic: "8.3 Crisis Response",
    prompt: "During the 1998 market defence, the Hong Kong Government allocated HK$118.1 billion of ______ reserves to buy HK dollars and local stocks.",
    answer: "foreign exchange",
    accept: ["foreign exchange", "forex", "foreign-exchange"],
    explanation: "The government used HK$118.1 billion of foreign exchange reserves to restore fair competition and stability."
  },
  {
    id: "u8_5_fb_05", unit: 8, stars: 5, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "To be counted in the unemployed population, a person must be aged ______ and over, have sought work, and not have had a job.",
    answer: "15",
    accept: ["15", "fifteen"],
    explanation: "Official statistics define both employed and unemployed populations as persons aged 15 and over."
  },

  {
    id: "u8_5_mt_01", unit: 8, stars: 5, type: "matching", topic: "8.2 Five Stages",
    prompt: "Match all 5 historical stages of Hong Kong's economic transformation to their key driver.",
    pairs: [
      { left: "Pre-1840 Early stage", right: "Oyster farming & salt flats" },
      { left: "1840–1940 Entrepot", right: "Re-export, Taikoo Dockyard & maritime trade" },
      { left: "1950s–70s 1st Transformation", right: "UN embargo & Mainland entrepreneurs" },
      { left: "Late 70s–90s 2nd Transformation", right: "1978 Reform & financial system reforms" },
      { left: "Late 90s–Today 3rd Transformation", right: "High value-added services (93.5% GDP)" }
    ],
    explanation: "Each transformation reflected Hong Kong adapting swiftly to national and global shifts."
  },
  {
    id: "u8_5_mt_02", unit: 8, stars: 5, type: "matching", topic: "8.2 Five External Crises",
    prompt: "Match all 5 external shocks (1997–2023) to their specific impact on Hong Kong.",
    pairs: [
      { left: "1997–98 Asian Financial Crisis", right: "Stocks & property dropped ~50%" },
      { left: "2001 9/11 Attacks", right: "US recession hit global tourism & trade" },
      { left: "2003 SARS Outbreak", right: "WHO declared HK an infected region" },
      { left: "2008–09 Global Financial Crisis", right: "US bank collapses plunged global stocks" },
      { left: "2019–23 COVID-19 Pandemic", right: "Air arrivals -88% & retail sales -24%" }
    ],
    explanation: "All five events demonstrate how external shocks directly trigger ups and downs in Hong Kong's open economy."
  },
  {
    id: "u8_5_mt_03", unit: 8, stars: 5, type: "matching", topic: "8.2 Key Industries Data",
    prompt: "Match each 2023 economic figure to the exact Hong Kong indicator.",
    pairs: [
      { left: "24.9% of GDP", right: "Financial services share" },
      { left: "18.8% of GDP", right: "Trading & logistics share" },
      { left: "10.8% of GDP", right: "Professional & producer services share" },
      { left: "2.6% of GDP", right: "Tourism share" },
      { left: "57.1% of GDP", right: "Combined share of all 4 key industries" }
    ],
    explanation: "24.9% + 18.8% + 10.8% + 2.6% = 57.1% of Hong Kong's GDP in 2023."
  },
  {
    id: "u8_5_mt_04", unit: 8, stars: 5, type: "matching", topic: "8.1A Country Diagnosis",
    prompt: "Match each economic symptom to the correct macroeconomic diagnosis.",
    pairs: [
      { left: "GDP +4% YoY & unemployment 2.6%", right: "Healthy economic growth" },
      { left: "GDP -1.6% YoY & unemployment 16.6%", right: "Economic recession" },
      { left: "CPI rising 3 years consecutively", right: "Inflation" },
      { left: "CPI falling 3 years consecutively", right: "Deflation" },
      { left: "High GDP per capita with wide gap", right: "Unequal living standards" }
    ],
    explanation: "Interpreting multiple indicators together gives an accurate picture of economic performance."
  },
  {
    id: "u8_5_mt_05", unit: 8, stars: 5, type: "matching", topic: "8.3 HK Roles & Contributions",
    prompt: "Match each role of Hong Kong to its concrete economic contribution.",
    pairs: [
      { left: "Domestic expansion partner", right: "HK firms expand into huge Mainland market" },
      { left: "Re-export trade & service hub", right: "Handles Mainland's cross-border trade" },
      { left: "FDI & financing platform", right: "Channels capital & lists Mainland firms" },
      { left: "Professional services provider", right: "Exports accounting, law & healthcare expertise" },
      { left: "Financial security firewall", right: "Prevents foreign market risks entering Mainland" }
    ],
    explanation: "Hong Kong capitalises on its international strengths to integrate into and support national development."
  }
];
