// Unit 8 Expansion Pack B (v2.1): +60 New Questions for Stars 4 & 5
// Star 4: +30 (7 sp, 7 mcq, 8 fb, 8 mt)
// Star 5: +30 (8 sp, 8 mcq, 7 fb, 7 mt)

export const QUESTIONS_U8_V21_B = [
  // =========================================================================
  // UNIT 8 — 4-STAR EXPANSION (+30: 7 sp, 7 mcq, 8 fb, 8 mt)
  // =========================================================================
  {
    id: "u8_4_sp_06", unit: 8, stars: 4, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the adjective describing repeated back-to-back years (Country C's CPI dropped for three ______ years).",
    answer: "consecutive",
    explanation: "A decline in CPI for consecutive years signals sustained deflation."
  },
  {
    id: "u8_4_sp_07", unit: 8, stars: 4, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the noun describing ups and downs in a statistical series (from 2014–2019, unemployment ______ was not significant).",
    answer: "fluctuation",
    accept: ["fluctuation", "fluctuations"],
    explanation: "Between 2014 and 2019, HK's unemployment rate stayed between 2.8% and 3.4% with little fluctuation."
  },
  {
    id: "u8_4_sp_08", unit: 8, stars: 4, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the verb meaning to stimulate or encourage faster economic growth (measures to ______ the economy).",
    answer: "stimulate",
    explanation: "Governments introduce measures to stimulate consumption, investment and GDP growth."
  },
  {
    id: "u8_4_sp_09", unit: 8, stars: 4, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the adjective meaning 'cannot be separated' (Hong Kong is an ______ part of China).",
    answer: "inseparable",
    explanation: "As an inseparable part of China, Hong Kong has the responsibility to help safeguard national economic security."
  },
  {
    id: "u8_4_sp_10", unit: 8, stars: 4, type: "spelling", topic: "8.3 Ties with Country",
    prompt: "Spell the attractive rewards or tax breaks offered to encourage investment (Mainland offered ______ after 1978).",
    answer: "incentives",
    accept: ["incentives", "incentive"],
    explanation: "After 1978, incentives in the Mainland attracted foreign and Hong Kong enterprises to invest in the Pearl River Delta."
  },
  {
    id: "u8_4_sp_11", unit: 8, stars: 4, type: "spelling", topic: "8.1A Indicators",
    prompt: "Spell the noun for investor mood or attitude (when the economy is good, investment ______ rises).",
    answer: "sentiment",
    explanation: "Strong economic conditions lift investment sentiment among enterprises and the government."
  },
  {
    id: "u8_4_sp_12", unit: 8, stars: 4, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the verb meaning 'to drop suddenly and steeply' (the 2008 crisis caused a ______ in global stocks).",
    answer: "plunge",
    explanation: "The 2008 Global Financial Crisis caused a severe plunge in global stock markets."
  },

  {
    id: "u8_4_mcq_06", unit: 8, stars: 4, type: "mcq", topic: "8.1A Data Diagnosis",
    prompt: "In 2024 Q1–Q3, Hong Kong's GDP grew 2.6% YoY, unemployment stayed low at 3.0%, employment income grew steadily, and inflation remained mild. Which conclusion is BEST supported?",
    options: [
      "Hong Kong's economic performance was good and stable",
      "Hong Kong was in a severe deflationary recession",
      "Hong Kong's labour market was collapsing",
      "Hong Kong stopped trading with the Mainland"
    ],
    answerIndex: 0,
    explanation: "Positive GDP growth, low unemployment (~3%), rising wages and mild inflation all indicate good economic performance."
  },
  {
    id: "u8_4_mcq_07", unit: 8, stars: 4, type: "mcq", topic: "8.2 External Shocks",
    prompt: "Why did Hong Kong's retail sales fall by 24% in 2020 during COVID-19? (i) Fewer overseas tourists and business travellers visited HK (ii) Restrictions on gatherings and restaurant hours discouraged going out (iii) Closure of entertainment facilities reduced local consumption (iv) HK abolished the Hong Kong dollar",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Border closures cut visitor spending while local anti-pandemic curbs reduced residents' opportunities to consume."
  },
  {
    id: "u8_4_mcq_08", unit: 8, stars: 4, type: "mcq", topic: "8.3 Economic Security",
    prompt: "Which statement about the relationship between Hong Kong's financial crisis in 1997–98 and national security is CORRECT?",
    options: [
      "Damage to HK's financial system threatened HK's economic security, which in turn threatened national security",
      "A financial crisis in HK has zero connection to national economic security",
      "Only military conflicts can ever affect national security",
      "The 1997–98 crisis boosted HK stock and property prices by 50%"
    ],
    answerIndex: 0,
    explanation: "Because economic security safeguards national security and HK is a major IFC, a severe HK financial crisis threatens national security."
  },
  {
    id: "u8_4_mcq_09", unit: 8, stars: 4, type: "mcq", topic: "8.1A Unemployment",
    prompt: "In Country C, the labour force is 68,000 and the unemployed population rises from 8,000 (Year 1) to 12,000 (Year 2, labour force 72,100). Which statement is INCORRECT?",
    options: [
      "The unemployment rate rose from roughly 11.8% to 16.6%",
      "Workers found it more difficult to secure jobs in Year 2",
      "The rising unemployment rate reflects a poor economic situation",
      "The employed population doubled in Year 2"
    ],
    answerIndex: 3,
    explanation: "Employed stayed around 60,000 (68,000−8,000 = 60,000 vs 72,100−12,000 = 60,100), nowhere near doubling."
  },
  {
    id: "u8_4_mcq_10", unit: 8, stars: 4, type: "mcq", topic: "8.2 Key Industries",
    prompt: "Compare Hong Kong's 2023 GDP shares: Financial services (24.9%), Trading & logistics (18.8%), Professional services (10.8%), Tourism (2.6%). Which statement is INCORRECT?",
    options: [
      "Financial services alone contributed nearly a quarter of Hong Kong's GDP",
      "Trading and logistics contributed more than professional services and tourism combined",
      "All four key industries together accounted for 57.1% of GDP",
      "Tourism contributed a larger share of GDP than financial services"
    ],
    answerIndex: 3,
    explanation: "Tourism (2.6%) is the smallest of the four key industries, far smaller than financial services (24.9%)."
  },
  {
    id: "u8_4_mcq_11", unit: 8, stars: 4, type: "mcq", topic: "8.3 Ties with Country",
    prompt: "Which of the following statements about HK–Mainland trade & finance (2022) is CORRECT? (i) Re-exports to Mainland = 57% of HK total (ii) Re-exports from Mainland = 46.6% of HK total (iii) HK accounted for 55.9% of accumulated FDI in Mainland (iv) Mainland accounted for 57.7% of HK's external investment",
    options: [
      "(i) and (ii) only",
      "(iii) and (iv) only",
      "(i), (ii) and (iii) only",
      "All of the above"
    ],
    answerIndex: 3,
    explanation: "All four textbook figures are accurate and illustrate the exceptionally close trade and financial links between HK and the Mainland."
  },
  {
    id: "u8_4_mcq_12", unit: 8, stars: 4, type: "mcq", topic: "8.2 History",
    prompt: "Which event directly caused Hong Kong to shift rapidly from an entrepot to a manufacturing industrial centre in the early 1950s?",
    options: [
      "The 1951 UN embargo on China (following the Korean War) severely reduced HK's re-export trade, while Mainland entrepreneurs and workers arrived",
      "The opening of Hong Kong Disneyland",
      "The signing of the GBA blueprint in 2019",
      "The Asian Financial Crisis of 1997"
    ],
    answerIndex: 0,
    explanation: "The 1951 UN embargo hurt re-export trade, pushing HK to accelerate manufacturing with incoming Mainland capital and labour."
  },

  {
    id: "u8_4_fb_06", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 History",
    prompt: "In 1950, China declared to 'resist US aggression and aid Korea'; in 1951, the United Nations imposed an ______ on China.",
    answer: "embargo",
    accept: ["embargo", "trade embargo"],
    explanation: "The 1951 UN embargo sharply cut HK's re-export trade and triggered HK's first transformation into an industrial centre."
  },
  {
    id: "u8_4_fb_07", unit: 8, stars: 4, type: "fill_blank", topic: "8.3 Crisis Response",
    prompt: "In 1998, after deploying HK$118.1 billion of reserves, Hong Kong repelled international speculators and restored ______ competition in the stock and currency markets.",
    answer: "fair",
    accept: ["fair"],
    explanation: "The 1998 market defence stabilised the HKD exchange rate and restored fair market competition."
  },
  {
    id: "u8_4_fb_08", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 COVID Impact",
    prompt: "Between 2019 and 2020, Hong Kong's civil aircraft passenger arrivals plunged by ______% (from 35,657k to 4,446k).",
    answer: "88",
    accept: ["88", "88%", "-88", "-88%"],
    explanation: "Border closures and quarantine cut passenger throughput of civil aircraft by 88% in 2020."
  },
  {
    id: "u8_4_fb_09", unit: 8, stars: 4, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "Under 'one country, two systems', Hong Kong's free trade policy and strong financial institutions enable it to act as the main ______ for the country's reform and opening-up.",
    answer: "gateway",
    accept: ["gateway", "bridge", "hub"],
    explanation: "Hong Kong serves as the Mainland's primary gateway and trade/financing platform."
  },
  {
    id: "u8_4_fb_10", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 Asian Financial Crisis",
    prompt: "During the 1997–99 Asian Financial Crisis, Hong Kong's unemployment rate nearly tripled, rising from 2.2% to ______%.",
    answer: "6.2",
    accept: ["6.2", "6.2%"],
    explanation: "Unemployment jumped from 2.2% in 1997 to 6.2% by 1999 during the Asian Financial Crisis."
  },
  {
    id: "u8_4_fb_11", unit: 8, stars: 4, type: "fill_blank", topic: "8.2 External Shocks",
    prompt: "During the 1997–98 Asian Financial Crisis, Hong Kong's stock and property prices depreciated by nearly ______%.",
    answer: "50",
    accept: ["50", "50%"],
    explanation: "Stocks and properties depreciated by nearly 50%, causing heavy losses for investors and citizens."
  },
  {
    id: "u8_4_fb_12", unit: 8, stars: 4, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "As the country expands its domestic ______ market, Hong Kong companies can actively expand their businesses in the Mainland.",
    answer: "consumption",
    accept: ["consumption", "consumer"],
    explanation: "Expanding the Mainland's domestic consumption market offers vast opportunities for Hong Kong enterprises."
  },
  {
    id: "u8_4_fb_13", unit: 8, stars: 4, type: "fill_blank", topic: "8.1A Data Reading",
    prompt: "Over the 10-year period 2014–2023, Hong Kong's GDP rose by 32%, while its GDP per ______ rose by 27%.",
    answer: "capita",
    accept: ["capita"],
    explanation: "From 2014 to 2023, HK's GDP increased by 32% and GDP per capita increased by 27%."
  },

  {
    id: "u8_4_mt_06", unit: 8, stars: 4, type: "matching", topic: "8.2 Top Global Investors",
    prompt: "Match each 2023 direct investment fact to the exact economies named in Unit 8.",
    pairs: [
      { left: "Top 3 Inward Direct Investment", right: "US, Chinese Mainland & Singapore" },
      { left: "No. 4 Inward Direct Investment", right: "Hong Kong (US$1,127B)" },
      { left: "Top 3 Outward Direct Investment", right: "US, Japan & Chinese Mainland" },
      { left: "No. 5 Outward Direct Investment", right: "Hong Kong (US$104.3B)" }
    ],
    explanation: "HKTDC 2023 figures highlight Hong Kong's extraordinary openness to two-way capital flows."
  },
  {
    id: "u8_4_mt_07", unit: 8, stars: 4, type: "matching", topic: "8.2 COVID Voices",
    prompt: "Match each stakeholder perspective during COVID-19 to their specific impact on Hong Kong.",
    pairs: [
      { left: "CEO of multinational corporation", right: "Border closures halted business travel" },
      { left: "Foreign tourist", right: "Avoided travel due to mandatory quarantine" },
      { left: "Local marketing manager", right: "Gathering curbs reduced citizens' retail spending" },
      { left: "Aviation & catering firms", right: "Faced layoffs or closures due to few customers" }
    ],
    explanation: "Both external travel barriers and domestic anti-pandemic curbs compressed HK's GDP in 2020."
  },
  {
    id: "u8_4_mt_08", unit: 8, stars: 4, type: "matching", topic: "8.1A 2014-2023 Unemployment",
    prompt: "Match each period to Hong Kong's unemployment rate behaviour (2014–2023).",
    pairs: [
      { left: "2014–2019 (pre-pandemic)", right: "Stable low range of 2.8%–3.4%" },
      { left: "2020 (COVID-19 shock)", right: "Spiked sharply to 5.8%" },
      { left: "2021–2022 (gradual easing)", right: "Eased from 5.2% down to 4.3%" },
      { left: "2023 (recovery)", right: "Returned to pre-pandemic 2.9%" }
    ],
    explanation: "HK's unemployment rate stayed low pre-pandemic, spiked to 5.8% in 2020, and recovered to 2.9% by 2023."
  },
  {
    id: "u8_4_mt_09", unit: 8, stars: 4, type: "matching", topic: "8.2 2000-2004 Cycle",
    prompt: "Match each year in the 2000–2004 cycle to Hong Kong's GDP trend & cause.",
    pairs: [
      { left: "2001 (-1.0% GDP)", right: "9/11 US terrorist attacks hurt global trade" },
      { left: "2002 (-1.6% GDP)", right: "Continued global economic downturn" },
      { left: "2003 (-1.8% GDP)", right: "SARS outbreak hit tourism & retail hard" },
      { left: "2004 (+4.7% GDP)", right: "CEPA & IVS fuelled strong economic rebound" }
    ],
    explanation: "Workbook Advanced Practice tracks HK's recession (2000–03) followed by rapid CEPA-driven recovery in 2004."
  },
  {
    id: "u8_4_mt_10", unit: 8, stars: 4, type: "matching", topic: "8.3 Institutional Strengths",
    prompt: "Match each advantage of Hong Kong to how it supports close Mainland ties.",
    pairs: [
      { left: "One country, two systems", right: "Enables free trade policy & free capital flow" },
      { left: "International trade centre", right: "Serves as Mainland's re-export platform" },
      { left: "International financial centre", right: "Raises overseas capital for Mainland firms" },
      { left: "Professional service talents", right: "Enhances Mainland firms' global competitiveness" }
    ],
    explanation: "Institutional strengths and strong capabilities cement HK's unique bridge role for the country."
  },
  {
    id: "u8_4_mt_11", unit: 8, stars: 4, type: "matching", topic: "8.1A Indicators Limitations",
    prompt: "Match each common misconception to the correct economic reality.",
    pairs: [
      { left: "'Higher GDP per capita helps everyone'", right: "False: wide income gaps may still exist" },
      { left: "'Inflation means people buy more'", right: "False: inflation means general prices rise" },
      { left: "'All 15+ students are unemployed'", right: "False: only those actively seeking work count" },
      { left: "'Electricity supply is tertiary'", right: "False: energy & water supply is secondary" }
    ],
    explanation: "Avoiding these four classic exam traps guarantees higher accuracy on Unit 8 MCQs and corrections."
  },
  {
    id: "u8_4_mt_12", unit: 8, stars: 4, type: "matching", topic: "8.3 National Security",
    prompt: "Match each link in the Economic Security → National Security chain.",
    pairs: [
      { left: "Stable economic growth", right: "Supplies resources for national development" },
      { left: "Severe economic crisis", right: "Leads to hardship & political instability" },
      { left: "National security", right: "Prerequisite for economic development" },
      { left: "Economic development", right: "Protects and strengthens national security" }
    ],
    explanation: "Economic development and national security mutually support and protect each other."
  },
  {
    id: "u8_4_mt_13", unit: 8, stars: 4, type: "matching", topic: "8.2 Service Economy",
    prompt: "Match each key policy or fact to its exact percentage or year.",
    pairs: [
      { left: "1960s manufacturing peak", right: "30% of Hong Kong's GDP" },
      { left: "1972 policy milestone", right: "Removal of foreign exchange controls" },
      { left: "2023 service sector share", right: "93.5% of Hong Kong's GDP" },
      { left: "2023 four key industries", right: "57.1% of Hong Kong's GDP" }
    ],
    explanation: "These four benchmark milestones trace Hong Kong's evolution from manufacturing to high value-added services."
  },

  // =========================================================================
  // UNIT 8 — 5-STAR EXPANSION (+30: 8 sp, 8 mcq, 7 fb, 7 mt)
  // =========================================================================
  {
    id: "u8_5_sp_06", unit: 8, stars: 5, type: "spelling", topic: "8.3 Crisis Response",
    prompt: "Spell the verb meaning 'to set aside or assign funds for a specific purpose' (HK ______ $118.1B of forex reserves in 1998 — past tense).",
    answer: "allocated",
    explanation: "In 1998, the HKSAR Government allocated HK$118.1 billion of foreign exchange reserves to defend the market."
  },
  {
    id: "u8_5_sp_07", unit: 8, stars: 5, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the verb meaning 'to protect or defend from harm' (HKSAR takes measures to ______ financial security).",
    answer: "safeguard",
    explanation: "Safeguarding Hong Kong's financial security directly helps protect national economic security."
  },
  {
    id: "u8_5_sp_08", unit: 8, stars: 5, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the noun meaning 'people injured or killed in a disaster or attack' (the 9/11 attacks caused heavy ______).",
    answer: "casualties",
    accept: ["casualties", "casualty"],
    explanation: "The 11 September 2001 terrorist attacks in the US caused heavy casualties and deepened the US economic recession."
  },
  {
    id: "u8_5_sp_09", unit: 8, stars: 5, type: "spelling", topic: "8.3 Ties with Country",
    prompt: "Spell the adjective meaning 'built up or gathered over time' (HK's ______ investment in the Mainland reached 55.9%).",
    answer: "accumulated",
    explanation: "By 2022, accumulated FDI from Hong Kong accounted for 55.9% of the Mainland's national total."
  },
  {
    id: "u8_5_sp_10", unit: 8, stars: 5, type: "spelling", topic: "8.2 History",
    prompt: "Spell the noun meaning 'a return to life, strength or activity' (the ______ of re-export trade boosted HK's services).",
    answer: "revival",
    explanation: "After 1978, the Mainland's growing foreign trade triggered a revival of Hong Kong's re-export trade."
  },
  {
    id: "u8_5_sp_11", unit: 8, stars: 5, type: "spelling", topic: "8.3 Economic Security",
    prompt: "Spell the noun meaning 'lack of stability' (an economic crisis can lead to social unrest and political ______).",
    answer: "instability",
    explanation: "Textbook Section 8.3A warns that severe downturns can cause hardship, social unrest and political instability."
  },
  {
    id: "u8_5_sp_12", unit: 8, stars: 5, type: "spelling", topic: "8.3 Ties with Country",
    prompt: "Spell the verb meaning 'to join or blend into a larger whole' (HK actively ______s into the country's overall development — base form).",
    answer: "integrate",
    explanation: "Hong Kong capitalises on its international advantages to integrate into the country's overall development."
  },
  {
    id: "u8_5_sp_13", unit: 8, stars: 5, type: "spelling", topic: "8.2 External Shocks",
    prompt: "Spell the verb meaning 'to weaken or damage gradually' (external shocks ______d Hong Kong's economic performance — base form).",
    answer: "undermine",
    accept: ["undermine", "undermined"],
    explanation: "Both the 2001 9/11 attacks and 2003 SARS outbreak undermined Hong Kong's economic performance."
  },

  {
    id: "u8_5_mcq_06", unit: 8, stars: 5, type: "mcq", topic: "8.1A Multi-Indicator Case",
    prompt: "Country E has: GDP +3.8% YoY, GDP per capita US$42,000, unemployment falling from 3.4% to 2.7%, CPI +1.8%. However, the top 10% own 60% of income. Which statements are CORRECT? (i) Country E's overall economy is growing (ii) Country E is suffering deflation (iii) Its labour market is healthy (iv) High GDP per capita does not guarantee equal living standards",
    options: [
      "(i), (iii) and (iv) only",
      "(i), (ii) and (iii) only",
      "(ii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Positive GDP & low unemployment show growth and a healthy job market; CPI +1.8% is mild inflation (not deflation); wide income gap proves GDP per capita is only an average."
  },
  {
    id: "u8_5_mcq_07", unit: 8, stars: 5, type: "mcq", topic: "8.2 Data Comparison",
    prompt: "In 2023, Hong Kong's GDP was HK$2,983,408M (+32% vs 2014) and GDP per capita was HK$395,642 (+27% vs 2014). Why did GDP grow slightly faster (+32%) than GDP per capita (+27%)?",
    options: [
      "Hong Kong's total population also increased slightly over the decade, diluting the per-person growth rate",
      "Hong Kong's population dropped by half",
      "GDP per capita ignores all service industries",
      "Inflation automatically subtracts 5% from GDP per capita"
    ],
    answerIndex: 0,
    explanation: "Since GDP per capita = GDP / Total population, modest population growth causes GDP per capita to rise slightly slower than total GDP."
  },
  {
    id: "u8_5_mcq_08", unit: 8, stars: 5, type: "mcq", topic: "8.3 Crisis Analysis",
    prompt: "Which statements accurately describe the 1997–98 Asian Financial Crisis in Hong Kong? (i) Triggered by Southeast Asian currency depreciations (ii) Foreign trade fell over 10% between 1997 and 1999 (iii) HK used HK$118.1B of forex reserves to buy HKD and local stocks (iv) Unemployment fell to 0.5%",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Unemployment rose sharply from 2.2% to 6.2% (NOT 0.5%); statements (i), (ii) and (iii) are all accurate."
  },
  {
    id: "u8_5_mcq_09", unit: 8, stars: 5, type: "mcq", topic: "8.2 Policy & History",
    prompt: "Which of the following pairs of 'Historical Event → Impact on Hong Kong' is INCORRECT?",
    options: [
      "1951 UN embargo on China → Accelerated HK's shift to manufacturing",
      "1972 removal of forex controls → Helped HK develop an open international financial market",
      "1978 Mainland reform & opening-up → Caused HK's manufacturing share to jump above 60%",
      "2003 signing of CEPA → Boosted HK exports and Mainland tourist arrivals"
    ],
    answerIndex: 2,
    explanation: "After 1978, HK's manufacturing sector DECLINED as factories relocated to the Mainland, while services surged."
  },
  {
    id: "u8_5_mcq_10", unit: 8, stars: 5, type: "mcq", topic: "8.3 Economic Security",
    prompt: "Why does the HKSAR Government monitor the external financial environment and strengthen banking, securities and insurance regulation? (i) To prevent foreign market risks from spreading into the Mainland (ii) To safeguard national economic security (iii) To enhance Hong Kong's status as an IFC (iv) To stop non-residents from investing in Hong Kong",
    options: [
      "(i), (ii) and (iii) only",
      "(i) and (iv) only",
      "(ii), (iii) and (iv) only",
      "All of the above"
    ],
    answerIndex: 0,
    explanation: "Hong Kong welcomes non-resident investors under its open economy while regulating risks to protect both HK and the Mainland."
  },
  {
    id: "u8_5_mcq_11", unit: 8, stars: 5, type: "mcq", topic: "8.1B Structural Shift",
    prompt: "A student argues: 'Because primary and secondary industries make up less than 7% of Hong Kong's GDP, Hong Kong no longer depends on them.' Which rebuttal is MOST accurate?",
    options: [
      "The three industry levels are interdependent: HK's service economy still relies on raw materials, power, water, construction and manufactured goods (locally and via external trade)",
      "The student is right; tertiary services need zero electricity, food or buildings",
      "Primary industry actually accounts for 57.1% of HK's GDP",
      "Secondary industry includes banking and tourism"
    ],
    answerIndex: 0,
    explanation: "All three industry levels are interdependent; Hong Kong's service sector relies on utilities, construction, and imported food/manufactured goods."
  },
  {
    id: "u8_5_mcq_12", unit: 8, stars: 5, type: "mcq", topic: "8.2 Trade Ratio",
    prompt: "In 2021, Hong Kong's trade in goods was HK$10,268B, trade in services was HK$1,095B, and GDP was HK$2,868B. Approximately what was the ratio of total external trade to GDP?",
    options: [
      "Nearly 4 times GDP (about 396%)",
      "About half of GDP (50%)",
      "Equal to GDP (100%)",
      "Less than 10% of GDP"
    ],
    answerIndex: 0,
    explanation: "Total trade = HK$10,268B + HK$1,095B = HK$11,363B, which is nearly 4× HK's HK$2,868B GDP — proving extreme external orientation."
  },
  {
    id: "u8_5_mcq_13", unit: 8, stars: 5, type: "mcq", topic: "8.3 CEPA Dual Benefit",
    prompt: "How does CEPA simultaneously benefit BOTH Hong Kong and the National economy? (i) Zero tariff boosts HK exports (ii) IVS boosts HK tourism and retail (iii) HK professionals bring talent, tech & global networks to Mainland (iv) Favourable treatment attracts HK capital into Mainland",
    options: [
      "(i) and (ii) only",
      "(iii) and (iv) only",
      "(i), (ii) and (iii) only",
      "All of the above"
    ],
    answerIndex: 3,
    explanation: "CEPA is mutually beneficial: (i)&(ii) directly strengthen Hong Kong, while (iii)&(iv) directly strengthen the National economy."
  },

  {
    id: "u8_5_fb_06", unit: 8, stars: 5, type: "fill_blank", topic: "8.2 Asian Financial Crisis",
    prompt: "Between 1997 and 1999, Hong Kong's import and export trade value fell from $3,071 billion to $2,741.7 billion — a decline of more than ______%.",
    answer: "10",
    accept: ["10", "10%"],
    explanation: "(2,741.7 − 3,071) / 3,071 ≈ −10.7%, a drop of more than 10% over three years."
  },
  {
    id: "u8_5_fb_07", unit: 8, stars: 5, type: "fill_blank", topic: "8.2 COVID Impact",
    prompt: "In 2020, Hong Kong's total retail sales dropped by 24%, falling from HK$431.2 billion in 2019 to HK$______ billion.",
    answer: "326.5",
    accept: ["326.5"],
    explanation: "Retail sales plunged 24% from HK$431.2B in 2019 to HK$326.5B in 2020."
  },
  {
    id: "u8_5_fb_08", unit: 8, stars: 5, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "In 2022, Hong Kong was the largest source of foreign direct investment in the Mainland, accounting for ______% of the accumulated national total.",
    answer: "55.9",
    accept: ["55.9", "55.9%"],
    explanation: "Accumulated investment from Hong Kong accounted for 55.9% of the Mainland's total FDI in 2022."
  },
  {
    id: "u8_5_fb_09", unit: 8, stars: 5, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "In 2022, re-exports TO the Chinese Mainland accounted for ______% of Hong Kong's total re-export value.",
    answer: "57",
    accept: ["57", "57%"],
    explanation: "57% of Hong Kong's re-exports went to the Mainland, while 46.6% came from the Mainland."
  },
  {
    id: "u8_5_fb_10", unit: 8, stars: 5, type: "fill_blank", topic: "8.1A Indicators",
    prompt: "The percentage change in CPI is calculated as: (CPI current year − CPI previous year) divided by CPI of the ______ year × 100%.",
    answer: "previous",
    accept: ["previous", "last", "prior"],
    explanation: "Always divide the change by the PREVIOUS (base) year's CPI, then multiply by 100%."
  },
  {
    id: "u8_5_fb_11", unit: 8, stars: 5, type: "fill_blank", topic: "8.2 Characteristics",
    prompt: "In 2023, Hong Kong ranked No. 4 globally for inward direct investment, right behind the top three: the US, Chinese Mainland and ______.",
    answer: "Singapore",
    accept: ["singapore"],
    explanation: "Top 3 inward direct investment destinations in 2023 were US, Chinese Mainland and Singapore, followed by Hong Kong (#4)."
  },
  {
    id: "u8_5_fb_12", unit: 8, stars: 5, type: "fill_blank", topic: "8.3 Ties with Country",
    prompt: "Hong Kong serves as the country's largest re-export trade partner and acts as an overseas trade and service ______.",
    answer: "hub",
    accept: ["hub", "centre", "center", "platform"],
    explanation: "As the country's largest re-export partner, Hong Kong acts as a trade and service hub for cross-border trade."
  },

  {
    id: "u8_5_mt_06", unit: 8, stars: 5, type: "matching", topic: "8.2 Chronology Mastery",
    prompt: "Match all 5 key years in Hong Kong's economic history to their exact milestone.",
    pairs: [
      { left: "1951", right: "UN embargo on China hurt re-export trade" },
      { left: "1972", right: "Government removed foreign exchange controls" },
      { left: "1978", right: "Mainland reform & opening-up began" },
      { left: "1998", right: "HKSAR spent $118.1B reserves to repel speculators" },
      { left: "2003", right: "SARS hit HK & CEPA was signed" }
    ],
    explanation: "Mastering this timeline connects Unit 8's history, crises and national policy sections."
  },
  {
    id: "u8_5_mt_07", unit: 8, stars: 5, type: "matching", topic: "8.1A Calculation Scenarios",
    prompt: "Match all 5 textbook numerical results to their exact indicator.",
    pairs: [
      { left: "100 ÷ 3,100 × 100% = 3.2%", right: "Country B unemployment rate" },
      { left: "$4,000 + $160 = $4,160", right: "Country A total GDP" },
      { left: "$450M ÷ 100,200 ≈ $4,491", right: "Country C GDP per capita" },
      { left: "$3.5B ÷ 100,200 ≈ $34,930", right: "Country D GDP per capita" },
      { left: "1,600 ÷ 61,700 × 100% = 2.6%", right: "Country D 2031 unemployment rate" }
    ],
    explanation: "Each calculation comes directly from Unit 8's worked textbook examples."
  },
  {
    id: "u8_5_mt_08", unit: 8, stars: 5, type: "matching", topic: "8.2 2014-2023 HK Stats",
    prompt: "Match all 5 Hong Kong macro statistics (2014–2023) to their meaning.",
    pairs: [
      { left: "HK$2,260,005M → HK$2,983,408M", right: "HK GDP rose 32% (2014–2023)" },
      { left: "HK$312,609 → HK$395,642", right: "HK GDP per capita rose 27% (2014–2023)" },
      { left: "2.8%–3.4% (2014–2019)", right: "Pre-pandemic low unemployment range" },
      { left: "5.8% (2020)", right: "Pandemic unemployment peak" },
      { left: "93.5% (2023)", right: "Service sector share of HK GDP" }
    ],
    explanation: "These five benchmark figures summarize Hong Kong's decade-long macroeconomic performance."
  },
  {
    id: "u8_5_mt_09", unit: 8, stars: 5, type: "matching", topic: "8.3 Policy & Impact",
    prompt: "Match all 5 national & HKSAR policies to their strategic outcome.",
    pairs: [
      { left: "Linked exchange rate system", right: "Maintains HKD currency stability" },
      { left: "CEPA (2003)", right: "Zero tariff & Individual Visit Scheme" },
      { left: "Belt & Road (2015)", right: "HK bridges financing & logistics along route" },
      { left: "GBA (2019)", right: "Closer integration with Guangdong & Macao" },
      { left: "Financial regulatory reform", right: "Steadies banking, securities & insurance" }
    ],
    explanation: "Together, HKSAR safeguards and national strategies underpin Hong Kong's long-term prosperity."
  },
  {
    id: "u8_5_mt_10", unit: 8, stars: 5, type: "matching", topic: "8.1B Complete Chain",
    prompt: "Match all 5 businesses in the textbook poultry supply chain to their exact role.",
    pairs: [
      { left: "Chicken farm (Primary)", right: "Supplies raw chicken to factories & restaurants" },
      { left: "Power company (Secondary)", right: "Provides electricity to farms & factories" },
      { left: "Food processing factory (Secondary)", right: "Turns raw chicken into processed products" },
      { left: "Transport company (Tertiary)", right: "Delivers raw & processed chicken" },
      { left: "Supermarkets & restaurants (Tertiary)", right: "Sells final food & meals to consumers" }
    ],
    explanation: "This 5-node network illustrates complete interdependence across primary, secondary and tertiary sectors."
  },
  {
    id: "u8_5_mt_11", unit: 8, stars: 5, type: "matching", topic: "8.2 Cause & Effect",
    prompt: "Match all 5 economic causes to their direct macroeconomic effects.",
    pairs: [
      { left: "Strong consumer desire & investment", right: "Rising demand & mild inflation" },
      { left: "Global recession hits export orders", right: "Fall in HK exports & GDP" },
      { left: "Firms lose revenue & cut costs", right: "Layoffs, closures & higher unemployment" },
      { left: "Sustained drop in CPI", right: "Deflation & lower cost of living" },
      { left: "Free flow of capital & open rules", right: "Top global inward & outward FDI rankings" }
    ],
    explanation: "Cause-and-effect reasoning is essential for high-scoring CES essays and data-response questions."
  },
  {
    id: "u8_5_mt_12", unit: 8, stars: 5, type: "matching", topic: "8.2 Open vs Externally Oriented",
    prompt: "Match all 5 features to the Hong Kong economic characteristic they best prove.",
    pairs: [
      { left: "Total trade ~4× GDP", right: "Highly externally oriented (trade ratio)" },
      { left: "Limited local natural resources", right: "Reason HK relies on external trade" },
      { left: "Non-residents invest freely in HK", right: "Highly open (equal participation)" },
      { left: "No controls on capital inflows/outflows", right: "Highly open (free capital mobility)" },
      { left: "External crises immediately shake HK", right: "Consequence of open, external orientation" }
    ],
    explanation: "Distinguishing 'externally oriented' (heavy trade reliance) from 'open' (free cross-border flows) is a top Unit 8 exam skill."
  }
];
