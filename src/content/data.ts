export const site = {
  name: "Rene Bosire",
  fullName: "Rene Bosibori Bosire",
  email: "bosirerene@gmail.com",
  phone: "+254 110 427 705",
  phoneTel: "+254110427705",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cv: "/rene-bosire-cv.pdf" as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/rene-bosire-246703274",
    github: "https://github.com/Rene12-3",
    tiktok: "https://www.tiktok.com/@r_en._e",
  },
};

export type Case = { role: string; sections: { h: string; p: string[] }[]; shows: string[]; cannot: string[]; gallery: { src: string; alt: string; cap: string; w?: number; h?: number }[]; phones?: boolean };
export type Project = { slug: string; title: string; category: string; summary: string; status: string; verified?: boolean; tags: string[]; tier: "featured" | "progress" | "archive"; code?: string; demo?: string; case?: Case };

export const projects: Project[] = [
  {
    slug: "uwazi-trace", title: "Uwazi Trace", category: "Data science and ML", tier: "featured", verified: true,
    status: "Prototype on synthetic data, 35 tests passing",
    summary: "An evidence-first review tool for Kenyan public procurement. It shows what looks unusual, compared with what, and which innocent explanations to rule out first.",
    tags: ["Python", "Streamlit", "pandas", "pytest"], code: "https://github.com/Rene12-3/uwazi-trace",
    case: {
      role: "Design, analysis and engineering",
      sections: [
        { h: "The problem", p: ["Kenyan public money is watched by the Auditor-General, parliamentary committees, journalists and civil society. The information they need is scattered across tender portals, award notices and audit reports, in inconsistent formats, and review capacity is scarce.", "So the useful question is not who is corrupt. It is where scarce review time should go first, and what the evidence is."] },
        { h: "The approach", p: ["Five signals look at supplier concentration, non-competitive award methods, timeline integrity, awards bunched under approval thresholds, and unit price against comparable purchases, with a calibrated upper bound.", "Awards are compared with peers in the same category. Small samples are shrunk toward the peer median so tiny entities do not look extreme by chance, and correlated signals are grouped so one story is never counted three times. Missing values stay missing.", "Every review is written to a SHA-256 hash-chained log, so editing the past breaks the chain."] },
        { h: "Why statistics, not a neural network", p: ["There are no trustworthy corruption labels. A supervised model would learn what investigators chose to pursue, not what is actually wrong."] },
        { h: "Validation, honestly", p: ["On a synthetic benchmark with planted patterns, the detectors recover every concentration, splitting, bunching and short-window case, and 47% of inflated prices (deliberately conservative). Supplier-name resolution turns 362 messy names back into the true 120 with no wrong merges.", "These are upper bounds. The data is clean and random, and real performance is unknown until practitioners blind-review real alerts."] },
        { h: "Engineering", p: ["The analysis is a plain Python library with no interface dependency, so it can power a notebook, a batch job or an API. A Streamlit front end sits on top. The repository has 35 tests (all passing), continuous integration, and documents on methodology, indicators, validation and ethics."] },
      ],
      shows: ["The pipeline runs end to end and the five detectors behave as designed on planted patterns.", "Every flag carries its comparison, its uncertainty and the explanations to check first."],
      cannot: ["Real-world detection performance. All data is synthetic.", "Wrongdoing. A flag means unusual compared with similar purchases, nothing more."],
      gallery: [
        { src: "/projects/uwazi/01-today.webp", alt: "Uwazi Trace home screen", cap: "Home screen: data completeness and blind spots come before findings." },
        { src: "/projects/uwazi/03-review-queue.webp", alt: "Uwazi Trace review queue", cap: "Review queue: tiers show how many independent kinds of signal fired." },
        { src: "/projects/uwazi/04-award-review.webp", alt: "Uwazi Trace award review dialog", cap: "Award review: seven evidence components for every finding." },
      ],
    },
  },
  {
    slug: "kenya-food-prices", title: "Kenya Food Prices pipeline", category: "Data engineering", tier: "featured",
    status: "Solo capstone on real WFP data",
    summary: "A data engineering capstone for the Everything Data bootcamp: 18,837 WFP food-price records across 226 markets and 51 commodities (2006 to 2026), taken from a raw CSV to a tested PostgreSQL star schema, dbt marts, an Airflow schedule and a dashboard.",
    tags: ["Python", "PostgreSQL", "Airflow", "dbt", "Docker"], code: "https://github.com/Rene12-3/kenya_food_prices",
    case: {
      role: "Solo project: pipeline design, ETL, warehouse modelling, dbt and dashboard",
      sections: [
        { h: "The problem", p: ["Food prices in Kenya vary by market, county, commodity and month, but the data arrives as one flat file with mixed units and gaps. The brief was to turn it into something analysts can trust.", "The questions the project answers: how do prices vary by market, county, commodity and month, which commodities are traded across many markets, and how can a raw CSV be cleaned, quality-checked and modelled for dashboards?"] },
        { h: "The data", p: ["The WFP Kenya food prices file has 18,837 rows from January 2006 to March 2026, covering 226 markets, 51 commodities and 14 distinct units."] },
        { h: "The pipeline", p: ["A local CSV is extracted, cleaned and quality-checked, then loaded into PostgreSQL as raw, staging and warehouse layers. The warehouse is a star schema with date, market and commodity dimensions around a price fact table. dbt builds staging and mart models, including monthly average prices and a maize price trend, and a dashboard reads from them.", "An Airflow DAG runs the same workflow monthly. A Snowflake mirror is available as an option, so the whole demo can also run on PostgreSQL alone."] },
        { h: "Data issues I found", p: ["Some rows have no county or district. I kept them and let downstream models fall back to Unknown rather than dropping records.", "The same commodity appears in mixed units such as KG, 90 KG, 50 KG, 200 G, 500 ML, litres, heads and bunches. Price per kg is derived only when the conversion is safe, and the original unit is always kept, because weight, volume and count prices are not directly comparable."] },
        { h: "Engineering choices", p: ["The ETL is modular, with logging and error handling. Quality checks cover empty data, required columns, excessive null prices, invalid dates, negative prices, duplicate business keys and the ratio of valid rows.", "Loads are idempotent and based on a natural business key, so a same-day rerun does not create duplicates. Dimensions use business keys (market with district and county, commodity with unit) instead of names alone, and dbt models are covered by tests."] },
        { h: "Limits and next steps", p: ["This is a data engineering project on a single file. It runs locally with Docker and is not a deployed production service, and it does no forecasting. Planned improvements are stronger unit conversion for non-kg products, warehouse-level tests for duplicate facts and null keys, and standardised dashboard provisioning."] },
      ],
      shows: ["A complete path from raw file to dashboard: ETL, quality checks, star schema, dbt marts and scheduling.", "Quality problems in real data are handled openly, not hidden."],
      cannot: ["Why prices move, or what they will do next. This is not a forecasting project.", "Production readiness. It runs locally, not as a deployed service."],
      gallery: [],
    },
  },
  {
    slug: "kenya-tanzania-wdi", title: "Kenya and Tanzania development indicators", category: "Analytics and research", tier: "featured", status: "Research report on a compact WDI-derived dataset",
    summary: "Does faster expansion of infrastructure access translate into stronger development outcomes? A comparison of electricity access, internet use, life expectancy and GDP growth in Kenya and Tanzania, with a written report and slide deck.",
    tags: ["Python", "pandas", "World Bank WDI"], code: "https://github.com/Rene12-3/kenya-tanzania-wdi-analysis",
    case: {
      role: "Analysis, charts, written report and slide deck",
      sections: [
        { h: "The question", p: ["Does faster expansion of infrastructure access translate into stronger development outcomes? To explore it, I compared Kenya and Tanzania on four World Bank indicators: access to electricity, internet use, life expectancy at birth, and annual GDP growth."] },
        { h: "What I did", p: ["I assembled the four indicators for both countries, compared their trends, and fitted a separate straight-line trend of electricity access against year for each country. The repository contains the analysis script, the data, the charts, a written report and a slide deck, so the whole piece can be re-run."] },
        { h: "What I found", p: ["Kenya’s electricity access rose from single digits in the mid-1990s to 76.2% in 2023. Tanzania’s rose more slowly, reaching 42.7% in 2021, the latest year in the dataset. The fitted trends add about 2.5 percentage points a year in Kenya and about 1.4 in Tanzania (R-squared of about 0.88 and 0.89).", "Kenya leads on electricity and internet use, while Tanzania leads on recent life expectancy and GDP growth in this dataset. So the hypothesis receives partial support: faster infrastructure growth did not line up with stronger health and growth figures."] },
        { h: "About the data", p: ["The submitted run used a compact dataset of 42 values compiled from World Development Indicators, because the live World Bank API could not be reached when the analysis ran. The script is written to use the live API first and falls back to that dataset.", "Kenya’s electricity series was checked against the current World Bank API. The values for 2010, 2015, 2020 and 2023 match exactly, and 1995, 2000 and 2005 differ by 1.5 points or less, which is consistent with data revisions. The other indicators and Tanzania’s series have not yet been re-checked, so I treat the exact figures as indicative. Re-running the script where the API is reachable would replace the compact dataset."] },
        { h: "Limits", p: ["The trend model uses time as its only predictor, so it describes direction and does not explain causes. National averages hide rural, urban, income and gender differences. The latest observations fall in different years, and there is only one internet-use observation per country."] },
        { h: "Next steps", p: ["Re-run on the full live series, add more indicators and countries, show uncertainty around the trends, and test a model with more than time as a predictor."] },
      ],
      shows: ["A reproducible comparison: script, data, charts, report and slide deck in one repository.", "Caveats stated next to the results, including where the data came from."],
      cannot: ["Causes. A trend over time says nothing about why access grew or what it did for health or growth.", "Exact current values for every indicator. Only Kenya’s electricity series has been checked against the World Bank."],
      gallery: [
        { src: "/projects/wdi/electricity_access.webp", alt: "Line chart of electricity access in Kenya and Tanzania", cap: "Electricity access, Kenya and Tanzania. Kenya’s dip between 2005 and 2010 also appears in the World Bank’s published series and may reflect changes in the underlying estimates.", w: 1500, h: 720 },
        { src: "/projects/wdi/electricity_model.webp", alt: "Fitted trend lines for electricity access in Kenya and Tanzania", cap: "A separate straight-line trend fitted to each country’s electricity access against year.", w: 1500, h: 720 },
        { src: "/projects/wdi/gdp_growth.webp", alt: "Line chart of GDP growth in Kenya and Tanzania", cap: "Annual GDP growth, Kenya and Tanzania.", w: 1500, h: 720 },
        { src: "/projects/wdi/life_expectancy.webp", alt: "Line chart of life expectancy in Kenya and Tanzania", cap: "Life expectancy at birth, Kenya and Tanzania.", w: 1500, h: 720 },
      ],
    },
  },
  {
    slug: "mpesa-dashboard", title: "M-PESA revenue dashboard", category: "Analytics and research", tier: "featured",
    status: "Dashboard on published figures, FY25 total matches Safaricom",
    summary: "An interactive dashboard on where M-PESA’s revenue growth came from between FY22 and FY25, split across five categories, with insights that update as you filter. Built as the first episode of a brand-analysis series.",
    tags: ["Python", "Streamlit", "Plotly", "pandas"], code: "https://github.com/Rene12-3/Mpesa-dashboard",
    case: {
      role: "Analysis, data preparation and dashboard design",
      sections: [
        { h: "The question", p: ["M-PESA’s published revenue rose from KSh 107.69 billion in FY22 to KSh 161.12 billion in FY25. Where did that growth come from? The dashboard breaks it down across five categories: Consumer Transfers, Withdrawals, Business Payments, Global Payments and Financial Services."] },
        { h: "What it does", p: ["It is an interactive Streamlit dashboard with year and category filters, a one-to-four-year period selector, and headline figures, titles and insights that all update with the selection. Plotly charts show the category mix and each category’s contribution to the change.", "It was built as the first episode of a Monday brand-analysis series, so it also has a presentation mode that hides the sidebar for screen recording."] },
        { h: "What it shows", p: ["Published revenue grew 49.6% over the period, about 14.4% a year. Growth accelerated to 19.4% in FY24 and was 15.2% in FY25.", "In FY25, Consumer Transfers and Business Payments contributed KSh 10.36 billion and KSh 10.44 billion of the KSh 21.18 billion increase in category sums, or 98.2% of it."] },
        { h: "Handling the data carefully", p: ["Growth rates and contributions are calculated in code, and published totals are kept separate from the sums of the rounded categories, so the small gap between them is shown instead of hidden (FY25 sums to 161.10 against a published 161.12). The text beside each chart says what it shows and what it does not: it shows what changed, not why.", "The FY25 total matches Safaricom’s published figure of KSh 161.1 billion, up 15.2%. The category figures were supplied as data and still need checking against Safaricom’s results booklets."] },
        { h: "Limits", p: ["It covers four years and one company’s Kenya M-PESA revenue. It describes what changed and does not explain causes or forecast. Contributions use rounded category values, and the concentration of growth in two categories is a finding that needs further investigation."] },
      ],
      shows: ["Where growth came from: two categories delivered almost all of the FY25 increase.", "A dashboard that states its data limits next to every result."],
      cannot: ["Why customers used these services more. It shows what changed, not why.", "Anything beyond FY22 to FY25 or beyond Kenya M-PESA revenue."],
      gallery: [],
    },
  },
  {
    slug: "greenvast", title: "GreenVast", category: "Applied innovation", tier: "featured",
    status: "Team project, I built the planting-readiness model",
    summary: "A platform for smallholder farmers. As the data scientist, I prepared county-level weather data for Kenya’s 47 counties and built a Random Forest model that predicts planting readiness.",
    tags: ["Python", "scikit-learn", "Random Forest", "OpenWeather API"], code: "https://github.com/Rene12-3/GreenVast",
    case: {
      role: "Data scientist on a team project",
      sections: [
        { h: "The problem", p: ["Rainfall, temperature and soil conditions differ widely across Kenya’s 47 counties, so one national planting rule is not useful to a smallholder farmer. The question this model explores is: given a county’s conditions this month, is it ready for planting?"] },
        { h: "My part", p: ["I collected and prepared the county-level data, engineered the features, trained and evaluated a Random Forest classifier, and turned its output into readable county predictions that the platform’s decision support could use."] },
        { h: "How the model works", p: ["Inputs are rainfall, temperature, humidity, soil pH, county and month. The output is a planting-readiness prediction for each of the 47 counties. Live weather for each county comes from the OpenWeather API, with a simulated fallback when a request fails. Soil pH is simulated for now, pending real soil data."] },
        { h: "Validation, honestly", p: ["The model is trained on a synthetic dataset in which readiness is defined by agronomic threshold rules on rainfall, temperature and soil pH. It therefore learns those rules, and the standard classification metrics in the notebook only confirm that. I do not quote an accuracy figure, because it says nothing about performance on real farms."] },
        { h: "What would make it real", p: ["Real labelled outcomes, such as observed planting success or yield by county and season, plus measured soil data. With those, the model could be evaluated properly and compared against the simple rules it currently reproduces."] },
      ],
      shows: ["A working county-level pipeline: weather in, features built, model scored, predictions out for all 47 counties.", "Feature engineering and a Random Forest classifier over rainfall, temperature, humidity, soil pH, county and month."],
      cannot: ["How accurate the model is on real farms. Its labels are rule-generated and soil pH is simulated.", "Whether a farmer should plant. It demonstrates an approach and is not agronomic advice."],
      gallery: [],
    },
  },
  {
    slug: "haraka-med", title: "Haraka MED", category: "Applied innovation", tier: "featured", status: "Live prototype, not a clinical tool",
    summary: "A triage assistant for community health workers, built for the Health Systems Innovation Lab hackathon in Kigali. I took the data science role: the symptom-based triage logic and the structured input flow.",
    tags: ["Triage logic", "Language model", "Lovable"], demo: "https://haraka-triage.lovable.app/",
    case: {
      role: "Data science role on a hackathon team: triage logic and input flows",
      sections: [
        { h: "The problem", p: ["Community health workers often have to judge quickly whether a patient needs urgent referral, sometimes with little decision support and without a smartphone or reliable internet. Haraka MED explores a structured triage assistant they could use in the field."] },
        { h: "What the prototype does", p: ["A health worker starts a triage by choosing the patient’s age group (0 to 2 months, 2 months to 5 years, or 5 and over) and sex, then moves on to symptoms. There is also a chat mode where they describe symptoms or upload a clinical image, and a language model responds, a language selector, and a feature-phone mode that shows the same flow as a USSD menu."] },
        { h: "My part", p: ["I took the data science role. I designed the triage logic for symptom-based decision pathways and structured the input flow so the app captures the right information efficiently, with usability and accessibility in healthcare settings in mind."] },
        { h: "Designing for feature phones", p: ["The USSD screen (*384*1#) offers three choices: start an assessment, report an outbreak, or find the nearest clinic. It is a demonstration inside the app, not a live network service. It shows how the same flow could reach people who have no smartphone or internet."] },
        { h: "Limits", p: ["This is a hackathon prototype. No clinical validation is claimed, and it is not a medical device. It should not be used to make decisions about real patients."] },
      ],
      shows: ["A complete triage path, from patient details to symptoms, in both a chat mode and a feature-phone mode.", "A design aimed at low-cost, low-bandwidth settings."],
      cannot: ["Clinical accuracy. No validation is claimed.", "Whether its outcomes are safe to act on. It is a prototype, not a medical tool."],
      phones: true,
      gallery: [
        { src: "/projects/haraka/home.webp", alt: "Haraka MED home screen with Start Triage, Chat Mode and USSD Mode buttons", cap: "Home: start a triage, chat with the assistant, or open the feature-phone demo.", w: 720, h: 1420 },
        { src: "/projects/haraka/patient.webp", alt: "Haraka MED patient information screen with age group and sex options", cap: "Patient information: age group and sex come first.", w: 720, h: 1420 },
        { src: "/projects/haraka/chat.webp", alt: "Haraka MED chat screen where symptoms are described or a clinical image is uploaded", cap: "Chat mode: describe symptoms or upload a clinical image.", w: 720, h: 1420 },
        { src: "/projects/haraka/ussd.webp", alt: "Haraka USSD feature-phone demo menu", cap: "Feature-phone demo: the same flow as a USSD menu.", w: 720, h: 1420 },
      ],
    },
  },
  { slug: "learning-bridge", title: "Learning Bridge chatbot", category: "Applied innovation", tier: "progress", status: "In development, not deployed",
    summary: "A bilingual (English and Swahili), role-aware learning assistant for children, parents and lecturers, with caregiver sign-in.",
    tags: ["Next.js", "TypeScript", "OpenAI API", "SQLite"], code: "https://github.com/Rene12-3/Nanu" },
  { slug: "fiscal-risk", title: "Fiscal risk forecasting app", category: "Data science and ML", tier: "archive", status: "Hackathon prototype, no accuracy published",
    summary: "A Streamlit app that predicts a country’s deficit-to-GDP ratio from debt, revenue, expenditure and the previous year’s deficit.", tags: ["Python", "scikit-learn", "Streamlit"], code: "https://github.com/Rene12-3/Fiscal-deficit-app" },
  { slug: "traffic-flow", title: "Traffic flow app", category: "Data science and ML", tier: "archive", status: "Method prototype on a public dataset",
    summary: "A Streamlit workflow for exploring and predicting traffic volume. It uses a public dataset, not Nairobi data.", tags: ["Python", "scikit-learn", "Streamlit"], code: "https://github.com/Rene12-3/Trafficflowapp" },
  { slug: "conservation", title: "Conservation intelligence dashboard", category: "Analytics and research", tier: "archive", status: "Prototype on sample data",
    summary: "A dashboard concept for Kenyan wildlife conservancies covering ranger operations, tourism and climate. All figures are sample data.", tags: ["React", "Vite"], code: "https://github.com/Rene12-3/Conservation-Intelligence-Platform" },
  { slug: "kebs", title: "Product registration prototype", category: "Applied innovation", tier: "archive", status: "Interface prototype with mock data, not affiliated with KEBS",
    summary: "A concept interface for product registration and application review, with applicant, officer and admin views.", tags: ["React", "TypeScript"], code: "https://github.com/Rene12-3/kebs-product-registration" },
];

export const experience = [
  { dates: "May 2025 to present", role: "Data Campus Ambassador", org: "Phoenix Analytics", lines: ["Represent Phoenix Analytics on campus and connect students to data learning and career opportunities.", "Track student participation to shape outreach."] },
  { dates: "Jan 2026 to present", role: "Project Contributor", org: "African Female Voices", lines: ["Research solutions to gender inequality in land rights, focused on women’s access to land ownership and title deeds.", "Take part in mentorship sessions on leadership and storytelling."] },
  { dates: "Sep 2024 to Mar 2025", role: "Data Science Head", org: "Moringa School Data Club", lines: ["Led the data science club, coordinating technical sessions and peer-led learning."] },
];

export const awards = [
  { when: "Oct 2025", what: "First runner-up", where: "AgriTech Hackathon" },
  { when: "Apr 2026", what: "Fourth place", where: "7th Health Systems Innovation Lab Hackathon, Kigali" },
];
export const certificates = [
  { when: "Feb 2026", what: "Microsoft Elevate AI literacy achievement" },
  { when: "Apr 2026", what: "Health Systems Innovation Lab" },
  { when: "Oct 2025", what: "The Hashgraph Association" },
  { when: "Sep 2025", what: "10 Analytics Global Hackathon" },
];

// shown: true means a public project demonstrates it
export const skills = [
  { group: "Machine learning", items: [["scikit-learn", true], ["Predictive modelling", true], ["Feature engineering", true], ["Time series", false], ["TensorFlow", false]] },
  { group: "Data science and analysis", items: [["Python", true], ["SQL", true], ["pandas", true], ["NumPy", true], ["R", false]] },
  { group: "Visualisation", items: [["Matplotlib", true], ["Seaborn", true], ["Plotly", true], ["Power BI", false], ["Tableau", false]] },
  { group: "Data engineering and serving", items: [["PostgreSQL", true], ["Airflow", true], ["dbt", true], ["Docker", true], ["Streamlit", true], ["FastAPI", true], ["MySQL", false]] },
] as { group: string; items: [string, boolean][] }[];

// Steps drawn as simple flow covers for projects without screenshots (from each repo's documented flow)
export const covers: Record<string, string[]> = {
  "kenya-food-prices": ["WFP CSV|18,837 rows", "Quality|checks", "PostgreSQL|raw to staging", "Star schema|dbt tests", "Airflow|schedule", "Grafana|dashboard"],
  "mpesa-dashboard": ["Safaricom|published figures", "CSV|5 categories, 4 years", "Calculated in code|growth, contribution", "Streamlit + Plotly|dashboard"],
  "kenya-tanzania-wdi": ["World Bank|WDI indicators", "Clean and align|Kenya, Tanzania", "Trend per|country", "Charts, report|and slide deck"],
  greenvast: ["OpenWeather|47 counties", "Features|weather, soil pH", "Random Forest|planting readiness", "County|predictions"],
  "haraka-med": ["Symptoms|entered", "Decision|pathways", "Triage guidance|for health workers"],
};
