"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const detailDialog = document.querySelector("#detail-dialog");

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (detailDialog?.open) return;
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const detailTitle = document.querySelector("#detail-title");
const detailKicker = document.querySelector("#detail-kicker");
const detailIntro = document.querySelector("#detail-intro");
const projectDetailContent = document.querySelector("#project-detail-content");
const detailFields = document.querySelector("#detail-fields");
const detailGallery = document.querySelector("#detail-gallery");
const detailStatus = document.querySelector("#detail-status");
let lastDetailTrigger = null;

const detailContent = {
  "project-commodity": {
    kicker: "COMPLETED PROJECT · EXCEL AND PYTHON",
    title: "Global Commodity Price Analysis and Dashboard",
    intro: "A descriptive analysis of 110,515 daily records across 28 commodities from 1 January 2010 to 30 April 2026. Explore the interactive Excel dashboard, its chart exports and the separate Python-generated supporting analysis.",
    status: "Completed analysis of the supplied dataset. The source provider and redistribution terms were not identified in the supplied project files.",
    projectSections: [
      {
        title: "Project Overview",
        paragraphs: [
          "Business question: how can historical commodity prices be explored while keeping commodity-specific evidence, data quality, currencies and units clear?",
          "Dataset: 110,515 observations for 28 commodities in six categories, from 1 January 2010 through 30 April 2026. The source includes USD and EUR and nine measurement units; 2026 contains January–April records only.",
          "Tools: Microsoft Excel Data Model, PivotTables, PivotCharts, slicers and timeline; Python with pandas and NumPy for checks and summary calculations; Matplotlib for supporting visualisations."
        ]
      },
      {
        title: "Excel Dashboard",
        paragraphs: ["The dashboard uses four KPI cards, four charts, currency and category slicers, and a date timeline. Its mixed-currency and mixed-unit totals are exploratory workbook summaries, not combined economic quantities."],
        overview: {
          src: "projects/global-commodity-price-dashboard/screenshots/global-commodity-price-dashboard.png",
          alt: "Full Excel dashboard overview showing KPI cards, four charts, currency and category slicers, and a date timeline",
          caption: "Full Excel dashboard overview. The interactive slicers and timeline are available in desktop Excel."
        },
        visuals: {
          label: "View the four Excel chart exports",
          images: [
            { src: "projects/global-commodity-price-dashboard/screenshots/excel-dashboard-charts/category-by-commodity-doughnut.png", alt: "Excel doughnut chart showing dataset record distribution by commodity category", caption: "Category by Commodity — doughnut chart. Counts describe dataset records, not global market share." },
            { src: "projects/global-commodity-price-dashboard/screenshots/excel-dashboard-charts/average-price-by-commodity-bar.png", alt: "Excel bar chart showing average price by commodity", caption: "Average Price by Commodity — bar chart. Currency and measurement units vary by series." },
            { src: "projects/global-commodity-price-dashboard/screenshots/excel-dashboard-charts/monthly-price-analysis-3d-column.png", alt: "Excel 3-D column chart showing monthly price analysis", caption: "Monthly Price Analysis — 3-D column chart. Monthly totals combine records across commodities and years." },
            { src: "projects/global-commodity-price-dashboard/screenshots/excel-dashboard-charts/historical-price-trend-by-year-line.png", alt: "Excel line chart showing historical price trend by year", caption: "Historical Price Trend by Year — line chart. The workbook view averages unlike series; interpret with the documented limitations." }
          ]
        }
      },
      {
        title: "Python-Generated Supporting Analysis",
        paragraphs: ["These four supporting charts were generated separately with Matplotlib. They supplement the Excel dashboard and are not exports of its chart objects."],
        visuals: {
          label: "View the four Python-generated charts",
          images: [
            { src: "projects/global-commodity-price-dashboard/screenshots/headline_price_history.png", alt: "Monthly average prices for gold, copper, lithium carbonate and Brent crude, each shown on its own scale", caption: "Monthly price histories shown separately with commodity-specific units." },
            { src: "projects/global-commodity-price-dashboard/screenshots/price_change_first_year_to_2025.png", alt: "Percentage change in annual average prices from each commodity's first full year to 2025", caption: "Annual average change from each series’ first full year to 2025. WTI is excluded from this comparison due to the flagged data-quality issue." },
            { src: "projects/global-commodity-price-dashboard/screenshots/volatility_by_commodity.png", alt: "Supporting visualisation of annualised volatility of daily price changes by commodity; WTI is excluded", caption: "Supporting visualisation of annualised daily-return volatility; WTI is excluded because its floor values make returns unreliable. No category-level volatility result is asserted here." },
            { src: "projects/global-commodity-price-dashboard/screenshots/wti_vs_brent_data_quality.png", alt: "Monthly WTI and Brent prices show WTI at exactly 0.01 through the flagged period", caption: "WTI floor-value period shown alongside Brent over the same dates." }
          ]
        }
      },
      {
        title: "Key Findings",
        bullets: [
          "Thirteen of 28 commodities reached their highest recorded daily price in 2022. Each maximum is expressed in its series’ own currency and unit; the values are not a common-scale ranking.",
          "TTF Natural Gas is denominated in EUR/MWh: its annual average daily price was €261.13/MWh in 2022 and €36.47/MWh in 2025; its recorded daily maximum was €384.8383/MWh on 2 September 2022.",
          "Lithium Carbonate is denominated in USD/tonne: its annual average daily price was $64,078.33/tonne in 2022 and $11,572.16/tonne in 2024. This is a same-commodity comparison.",
          "WTI Crude is denominated in USD/barrel and contains 760 consecutive observations at exactly $0.01/barrel from 30 October 2017 through 25 September 2020. Its full-series average is $56.97/barrel; excluding those observations for a sensitivity check gives $69.34/barrel. The raw values were retained.",
          "The soft category has the most records (29,750) and battery_metal the fewest (11,544). These are dataset record counts, not global market share, production or economic importance."
        ]
      },
      {
        title: "Methodology and Limitations",
        paragraphs: [
          "The supplied source table was loaded into the Excel Data Model and used for pivot-based category, commodity, annual and monthly views. Python structural checks covered missing values, exact duplicates, duplicate date-and-commodity pairs, date/year/month alignment, and consistency of commodity unit, currency and category. Per-commodity averages, maxima and minima were independently recalculated and reconciled to all 28 cached workbook PivotTable results. Matplotlib produced four separate supporting visualisations.",
          "The WTI $0.01 observations were retained; the $69.34 figure is a sensitivity check, not a corrected result. The source provider and redistribution terms are not documented. Prices combine two currencies and nine units, so cross-commodity raw sums and averages are not comparable economic quantities. Category counts show record coverage, not market share. The workbook’s ‘Year highest price’ PivotTable displays annual averages, and 2026 is partial through April. The analysis is descriptive and does not establish causes or forecast prices."
        ]
      },
      {
        title: "Explore the Project",
        paragraphs: ["Review the case study, data dictionary and original workbook in the project repository."],
        links: [
          { href: "https://github.com/NeneTechie/data-analytics-portfolio/tree/main/projects/global-commodity-price-dashboard", text: "Open the GitHub project folder" },
          { href: "projects/global-commodity-price-dashboard/Global_Commodity_Price_Dashboard.xlsx", text: "Download the original Excel workbook", download: "Global_Commodity_Price_Dashboard.xlsx" },
          { href: "https://github.com/NeneTechie/data-analytics-portfolio/blob/main/projects/global-commodity-price-dashboard/CASE_STUDY.md", text: "Read the full case study" },
          { href: "https://github.com/NeneTechie/data-analytics-portfolio/blob/main/projects/global-commodity-price-dashboard/DATA_DICTIONARY.md", text: "View the data dictionary" }
        ]
      }
    ]
  },
  "project-streamline": {
    kicker: "COMPLETED PROJECT · EXCEL DASHBOARD",
    title: "Streamline Logistics Solutions",
    intro: "An interactive Excel dashboard exploring 1,500 delivery orders across 19 fields, with analysis of fulfilment, delays, drivers, routes, vehicles, allocation rules and customer feedback.",
    status: "Completed Excel dashboard project. Findings are descriptive patterns in the supplied dataset and do not establish the causes of delivery delays.",
    projectSections: [
      { title: "Project Overview", paragraphs: ["Business problem: provide logistics stakeholders with a consolidated view of delivery operations and identify areas that may warrant further investigation.", "Dataset: 1,500 delivery orders and 19 fields, including timestamps, delivery locations, order status, driver IDs, vehicle types, delay minutes, routes, delivery zones and customer feedback.", "Tools: Microsoft Excel, formulas, PivotTables, PivotCharts, slicers and timeline."] },
      { title: "Dashboard and Analysis", paragraphs: ["The dashboard explores order status, average delivery delay by driver, route and city, vehicle performance, allocation rules, delivery delays by hour and customer feedback. Filters include order month, order day, order status and delivery zone."], overview: { src: "https://github.com/user-attachments/assets/df1973e2-af14-4e38-9b95-01ed1d1aa0dc", alt: "Original Streamline Logistics Excel dashboard screenshot", caption: "Original dashboard screenshot from the project repository." }, visuals: { label: "View supporting analysis screenshots", images: [
        {src:"https://github.com/user-attachments/assets/aef453e5-bc74-4bf0-9946-87737629b884",alt:"Average delivery delay by driver",caption:"Average delivery delay by driver."},
        {src:"https://github.com/user-attachments/assets/55326a95-31e9-45e4-9835-11bb4fa9ba55",alt:"Route and vehicle performance analysis",caption:"Route and vehicle performance analysis."},
        {src:"https://github.com/user-attachments/assets/3a6b602a-7dcd-471e-a95e-3140f28e117b",alt:"Allocation rule analysis",caption:"Allocation rule analysis."},
        {src:"https://github.com/user-attachments/assets/c9322425-4588-4697-a00e-77d584502394",alt:"Average delivery delay by city",caption:"Average delivery delay by city."},
        {src:"https://github.com/user-attachments/assets/86ef5fcd-e57a-4dab-a6dd-371247be046d",alt:"Delivery delay by hour",caption:"Delivery delay by hour."},
        {src:"https://github.com/user-attachments/assets/2695cbac-77a4-40c4-b115-17b117c36fcf",alt:"Customer feedback distribution",caption:"Customer feedback distribution."}
      ] } },
      { title: "Selected Findings", bullets: ["In-progress orders slightly outnumber completed orders in the analysed view.", "Driver D86 recorded the highest average delay among the drivers analysed.", "Route 5 had the lowest average delay and Route 3 the highest.", "Van A recorded the strongest delivery performance among the vehicle types compared.", "Standard Allocation Rules had a lower average delay than Expedited Rules in this dataset.", "Delivery delays peaked at approximately 1:00 PM; City E recorded the highest average delay.", "Negative customer feedback slightly exceeded positive feedback."] },
      { title: "Interpretation and Limitations", paragraphs: ["These are descriptive findings from the project analysis and should be interpreted in the context of selected dashboard filters. They do not establish why delays occurred or prove that a particular driver, route, vehicle or allocation rule caused an outcome. Operational recommendations should be tested with additional context." ] },
      { title: "Project Resources", paragraphs: ["Review the full methodology, findings, limitations and original deliverables in the GitHub repository."], links: [
        {href:"https://github.com/NeneTechie/Streamline_Logistics-Solutions",text:"Open GitHub project and README"},
        {href:"https://github.com/user-attachments/files/30721894/Delivery.data.xlsx",text:"Download delivery dataset"},
        {href:"https://github.com/user-attachments/files/30722037/Excel_Project_on_Streamline_Logistics_Solutions_Dashboard.pdf",text:"Open project presentation (PDF)"}
      ] }
    ]
  },
  "project-hospital": {
    kicker: "COMPLETED PROJECT · POWER BI",
    title: "Hospital Patient Visit & Outcome Analysis",
    intro: "A Power BI project exploring 250 hospital visit records across four hospitals and six departments, covering patient demographics, visit patterns, treatment duration and recorded outcomes.",
    status: "The dataset is illustrative and has not been independently verified as real hospital data. It must not be treated as clinical evidence or a measure of actual hospital performance.",
    projectSections: [
      {title:"Project Overview",paragraphs:["Business question: how can structured visit records be explored to describe service activity, patient demographics and recorded outcomes?", "Dataset: 250 records dated 1 January to 27 June 2024, covering four hospital labels and six departments. Fields include visit date, hospital, department, gender, age, diagnosis, treatment type, treatment duration and outcome.", "Tools: Power BI Desktop, Power Query, DAX and CSV."]},
      {title:"Verified Dataset Findings",bullets:["Weekday visits: 189 (75.6%); Tuesday had the highest count with 47 visits.","Female visits: 129 (51.6%); male visits: 121 (48.4%).","Average recorded treatment duration: 10.15 days.","Recorded outcomes: recovered 153 (61.2%), under treatment 61 (24.4%), referred 19 (7.6%) and deceased 17 (6.8%)."]},
      {title:"Interpretation and Limitations",paragraphs:["These figures describe only the 250 records in the repository. They do not establish quality of care, patient risk or clinical effectiveness. The dataset has no admission-method or time-of-day fields, so this project makes no claims about emergency admission proportions or hourly peaks. Confirm the Power BI measures against the CSV before relying on report totals."]},
      {title:"Project Resources",paragraphs:["The repository includes the editable Power BI report, source CSV, presentation and supporting project document."],links:[
        {href:"https://github.com/NeneTechie/Hospital-Patient-Analysis",text:"Open GitHub project and README"},
        {href:"https://github.com/NeneTechie/Hospital-Patient-Analysis/blob/main/Hospital%20Patient%20Analysis.pbix",text:"Open or download Power BI report"},
        {href:"https://github.com/NeneTechie/Hospital-Patient-Analysis/blob/main/PowerBI_Healthcare_Visits.csv",text:"View source dataset"},
        {href:"https://github.com/NeneTechie/Hospital-Patient-Analysis/blob/main/Hospital%20Patient%20Visit%20%26%20Outcome%20Analysis.pptx",text:"Open project presentation"}
      ]}
    ]
  },
  "project-transport": {
    kicker: "COMPLETED PROJECT · SQL AND POWER BI",
    title: "Intercity Bus Transportation Schedule Analysis",
    intro: "An exploratory SQL and Power BI project using 200 intercity trip records to examine operator activity, route frequency, bus-stop patterns and origin–destination pairs.",
    status: "The dataset is a sample schedule, not a complete transport network. Trip counts do not measure passenger demand, service quality, punctuality or profitability.",
    projectSections: [
      {title:"Project Overview",paragraphs:["Business problem: understand how recorded trips are distributed across operators, routes, stops and dates.", "Dataset: 200 trip records from 1 June to 1 July 2024, with four operators, four route labels and six bus-stop or terminal labels.", "Tools: MySQL for querying and Power BI for dashboard development."]},
      {title:"Findings from the Dataset",bullets:["CityRide and QuickMove recorded 54 trips each; GreenLine recorded 47 and MetroTrans 45.","Route D had the highest frequency with 57 trips, followed by Route B (50), Route C (48) and Route A (45).","Port Harcourt to Kano was the most frequent origin–destination pair, appearing 16 times.","The dataset includes six bus-stop or terminal labels."]},
      {title:"Dashboard Preview",paragraphs:["The repository contains the original Power BI screenshot and editable PBIX report."],overview:{src:"https://raw.githubusercontent.com/NeneTechie/Transportation-Schedule/main/Power%20Bi%20Picture%20%20and%20File/Power%20BI.png",alt:"Original transportation schedule Power BI dashboard screenshot",caption:"Original Power BI dashboard screenshot from the repository."}},
      {title:"Limitations",paragraphs:["The data does not include passenger counts, fares, vehicle capacity, delays or verified journey durations. Departure and arrival fields contain clock times without a separate arrival date, so overnight journey duration and punctuality cannot be established reliably."]},
      {title:"Project Resources",links:[
        {href:"https://github.com/NeneTechie/Transportation-Schedule",text:"Open GitHub project and README"},
        {href:"https://github.com/NeneTechie/Transportation-Schedule/blob/main/SQL%20Queries/Project.sql",text:"Review SQL queries"},
        {href:"https://github.com/NeneTechie/Transportation-Schedule/blob/main/Power%20Bi%20Picture%20%20and%20File/Transportation_sch.%20Power%20BI.pbix",text:"Open or download Power BI report"},
        {href:"https://github.com/NeneTechie/Transportation-Schedule/blob/main/transportation_schedule.csv",text:"View source dataset"}
      ]}
    ]
  },
  "project-sales": {
    kicker: "COMPLETED CLASS PROJECT · EXCEL AND POWERPOINT",
    title: "Sales Analysis Dashboard",
    intro: "A compact sales analysis project supported by an Excel dataset and a PowerPoint presentation containing the dashboard visual.",
    status: "The dashboard is embedded in the PowerPoint presentation; the Excel workbook contains the source data, not an interactive dashboard. The dashboard image has not yet been extracted into the portfolio website.",
    projectSections: [
      {title:"Project Overview",paragraphs:["Dataset: 30 sales records dated 2 January to 9 February 2026. The supplied workbook contains the Sales Data worksheet and an Excel table.", "Tools and deliverables: Microsoft Excel dataset and a macro-enabled PowerPoint presentation. The dashboard visual is a static presentation image, not an interactive Excel dashboard."]},
      {title:"Preliminary Dataset Summary",bullets:["Total recorded sales value: 12,720 (the dataset does not specify a currency).","Average order value: 424 across 30 records.","Largest recorded order: 1,500.","January accounts for 9,030 across 21 records; February accounts for 3,690 across nine records through 9 February.","Laptops contribute 4,500 in sales value; Mouse records the highest quantity at 26 units, with sales value of 520.","North records 4,320 in sales value, 50 more than East."]},
      {title:"Interpretation and Limitations",paragraphs:["These are preliminary calculations from the supplied 30-row dataset. February covers only the first nine days of the month. The source does not specify a currency. Salesperson comparisons are limited because the records do not provide enough independent context to separate representative performance from region or other factors. The PowerPoint dashboard image should be treated as a presentation visual, not proof of an interactive Excel dashboard."]},
      {title:"Project Resources",links:[
        {href:"https://github.com/NeneTechie/Sales-Analysis-DashBoard",text:"Open GitHub project and README"},
        {href:"https://github.com/NeneTechie/Sales-Analysis-DashBoard/blob/main/Excel_Sales_Dataset.xlsx",text:"Download Excel sales dataset"},
        {href:"https://github.com/NeneTechie/Sales-Analysis-DashBoard/blob/main/DEP%20202%20DATA%20ANALYSIS.pptm",text:"Open PowerPoint presentation"}
      ]}
    ]
  },

  "skill-analysis": {kicker:"PROFESSIONAL SKILL",title:"Data Analysis & Spreadsheets",intro:"Practical skills for preparing, analysing and reporting structured data.",status:"Core tools and capabilities.",fields:[{label:"Tools",value:"Microsoft Excel and Google Sheets."},{label:"Capabilities",value:"Advanced formulas, PivotTables, data cleaning, data validation, analysis, reporting and workflow automation."}]},
  "skill-bi": {kicker:"PROFESSIONAL SKILL",title:"Business Intelligence & Visualisation",intro:"Turning datasets into clear visual summaries that support decisions.",status:"Core tools and capabilities.",fields:[{label:"Tools",value:"Power BI and Tableau."},{label:"Capabilities",value:"Interactive dashboards, KPI monitoring, data visualisation, business intelligence and management reporting."}]},
  "skill-programming": {kicker:"PROFESSIONAL SKILL",title:"Programming & Data Management",intro:"Using programming and database tools to work with data.",status:"Core tools and capabilities.",fields:[{label:"Tools",value:"SQL, Python, pandas, NumPy, Matplotlib, Seaborn and JupyterLab."},{label:"Capabilities",value:"Data querying, cleaning, transformation, validation, analysis and data management."}]},
  "skill-coordination": {kicker:"PROFESSIONAL SKILL",title:"Programme & Project Coordination",intro:"Supporting effective planning, delivery, coordination and review.",status:"Professional capabilities.",fields:[{label:"Capabilities",value:"Programme coordination, project coordination, monitoring and evaluation, operational support, scheduling, documentation and stakeholder liaison."}]},
  "skill-training": {kicker:"PROFESSIONAL SKILL",title:"Training & Facilitation",intro:"Helping learners develop practical confidence with data and digital tools.",status:"Professional capabilities.",fields:[{label:"Capabilities",value:"Training delivery, facilitation, learning materials, assignments, practical exercises and learner support."},{label:"Training experience",value:"More than three years teaching data analytics and over 750 students trained."}]},
  "skill-communication": {kicker:"PROFESSIONAL SKILL",title:"Communication & Stakeholder Engagement",intro:"Connecting people, information and clear reporting.",status:"Professional capabilities.",fields:[{label:"Capabilities",value:"Stakeholder engagement, communication, reporting, data interpretation, collaboration and presentation of analytical findings."}]},
  "cert-google": {kicker:"PROFESSIONAL CERTIFICATE · 18 JUNE 2026",title:"Google Data Analytics Professional Certificate",intro:"Professional certificate issued by Google and Coursera.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Recipient name shown",value:"Nene Okogo"},{label:"Skills",value:"Spreadsheets, SQL, Tableau, Python and data analytics."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Google%20Data%20Analytics%20Certificate.pdf",linkText:"View or download original certificate"}]},
  "cert-mda": {kicker:"CERTIFICATION · 12 SEPTEMBER 2022",title:"Master Data Analyst (MDA)",intro:"Data analytics certification issued by 10Alytics.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"10Alytics"},{label:"Certificate number",value:"DAT/C/13/1310"},{label:"Skills",value:"Problem solving, Excel, SQL, insights, Power BI and data visualisation."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Master%20Data%20Analyst%20(MDA).jpg",linkText:"View or download original certificate"}]},
  "cert-daniel": {kicker:"CERTIFICATE OF COMPLETION · 25 JULY 2023",title:"Data Analytics Certification",intro:"Certificate of Completion from Daniel Analytics.",status:"Original certificate file is not currently present in the connected portfolio repository; it must be uploaded before this card can open the document.",fields:[{label:"Issuer",value:"Daniel Analytics"},{label:"Programme",value:"Data analytics training and practical data skills."}]},
  "cert-quantic": {kicker:"ADDITIONAL PROFESSIONAL LEARNING · 30 MAY 2025",title:"Introduction to Business Analytics",intro:"Business analytics certificate issued by Quantic.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Quantic"},{label:"Subject",value:"Introduction to Business Analytics."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Quantic%20Certificate%20on%20Introduction%20to%20Business%20Analytics.png",linkText:"View or download original certificate"}]},
  "cert-womentechsters": {kicker:"BOOTCAMP · 31 AUGUST 2026",title:"Women Techsters Bootcamp Cohort 5.1 — Product Management",intro:"Product Management bootcamp certificate.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Women Techsters"},{label:"Programme",value:"Bootcamp Cohort 5.1 — Product Management."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Nene_Perpetual_Okogo_WT_Bootcamp_Cohort_5.1_certificate.png",linkText:"View or download original certificate"}]},
  "cert-google-viz": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Share Data Through the Art of Visualization",intro:"Individual course certificate associated with the Google Data Analytics learning pathway.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"Data visualisation and communication."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Share%20Data%20Through%20the%20Art%20of%20Visualization.pdf",linkText:"View or download original certificate"}]},
  "cert-google-clean": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Process Data from Dirty to Clean",intro:"Individual course certificate associated with the Google Data Analytics learning pathway.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"Data cleaning and preparation."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Process%20Data%20from%20Dirty%20to%20Clean.pdf",linkText:"View or download original certificate"}]},
  "cert-google-prepare": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Prepare Data for Exploration",intro:"Individual course certificate associated with the Google Data Analytics learning pathway.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"Data preparation and exploration."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Prepare%20Data%20For%20Exploration.pdf",linkText:"View or download original certificate"}]},
  "cert-google-capstone": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Google Data Analytics Capstone: Complete a Case",intro:"Individual course certificate associated with the Google Data Analytics learning pathway.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"Applied analytics case study."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Google%20Data%20Analytics%20Capstone%20Complete%20a%20Case.pdf",linkText:"View or download original certificate"}]},
  "cert-google-ai": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Accelerate Your Job Search with AI",intro:"Individual course certificate associated with the Google/Coursera course records.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"AI-supported career development."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Accelerate%20your%20Job%20search%20with%20AI.pdf",linkText:"View or download original certificate"}]},
  "cert-google-questions": {kicker:"GOOGLE · COURSERA COURSE CERTIFICATE",title:"Ask Questions to Make Data-Driven Decisions",intro:"Individual course certificate associated with the Google Data Analytics learning pathway.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Issuer",value:"Google · Coursera"},{label:"Course focus",value:"Analytical thinking and problem framing."},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/Certificate%20on%20Ask%20Questions%20to%20Make%20Data-Driven%20Decisions.pdf",linkText:"View or download original certificate"}]},
  "education-ba": {kicker:"ACADEMIC QUALIFICATION",title:"Bachelor of Arts — History and International Studies",intro:"Bachelor's degree awarded by Kogi State University.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Institution",value:"Kogi State University"},{label:"Classification",value:"Second Class Lower"},{label:"CGPA",value:"3.39/5.00"},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/BA%20Hons%20History%20and%20International%20Studies%20KSU%20Certificate.png",linkText:"View or download original certificate"}]},
  "education-msc": {kicker:"ACADEMIC QUALIFICATION · 22 SEPTEMBER 2020",title:"Master of Science — Peace Studies and Conflict Resolution",intro:"Master's degree awarded by the National Open University of Nigeria.",status:"The original certificate document is available below. Open it to view the uploaded copy.",fields:[{label:"Institution",value:"National Open University of Nigeria"},{label:"Award",value:"Master of Science in Peace Studies and Conflict Resolution"},{label:"Award date",value:"22 September 2020"},{label:"Original certificate",value:"Uploaded to the portfolio repository.",href:"https://raw.githubusercontent.com/NeneTechie/data-analytics-portfolio/main/assets/certificates/NOUN%20Masters%20Certificate.png",linkText:"View or download original certificate"}]}
};

function createDetailField(field) {
  const block = document.createElement("section");
  block.className = field.wide ? "detail-field detail-field-wide" : "detail-field";
  const heading = document.createElement("h3");
  heading.textContent = field.label;
  block.append(heading);

  const value = document.createElement("p");
  value.textContent = field.value;
  block.append(value);

  if (field.href) {
    const link = document.createElement("a");
    link.href = field.href;
    link.textContent = field.linkText || "Open link";
    if (field.download) link.download = "Global_Commodity_Price_Dashboard.xlsx";
    if (/^https?:/i.test(field.href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    block.append(link);
  }

  return block;
}

function createDetailGallery(items) {
  if (!detailGallery) return;
  detailGallery.replaceChildren();
  if (!items?.length) return;

  const heading = document.createElement("h3");
  heading.textContent = "Analysis screenshots";
  const grid = document.createElement("div");
  grid.className = "detail-gallery-grid";

  items.forEach((item) => {
    const figure = document.createElement("figure");
    const link = document.createElement("a");
    link.href = item.src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Open full-size image: ${item.caption}`);
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt;
    image.loading = "lazy";
    link.append(image);
    const caption = document.createElement("figcaption");
    caption.textContent = item.caption;
    figure.append(link, caption);
    grid.append(figure);
  });

  detailGallery.append(heading, grid);
}

function createProjectVisualFigure(item) {
  const figure = document.createElement("figure");
  figure.className = "project-visual-figure";
  const link = document.createElement("a");
  link.href = item.src;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Open full-size image: ${item.caption}`);
  const image = document.createElement("img");
  image.src = item.src;
  image.alt = item.alt;
  image.loading = "lazy";
  link.append(image);
  const caption = document.createElement("figcaption");
  caption.textContent = item.caption;
  figure.append(link, caption);
  return figure;
}

function createProjectVisualGroup(group) {
  const disclosure = document.createElement("details");
  disclosure.className = "project-visual-disclosure";
  const summary = document.createElement("summary");
  summary.textContent = group.label;
  disclosure.append(summary);

  const grid = document.createElement("div");
  grid.className = "detail-gallery-grid";
  group.images.forEach((item) => grid.append(createProjectVisualFigure(item)));
  disclosure.append(grid);
  return disclosure;
}

function createProjectSection(sectionData) {
  const section = document.createElement("section");
  section.className = "project-detail-section";
  const heading = document.createElement("h3");
  heading.textContent = sectionData.title;
  section.append(heading);

  (sectionData.paragraphs || []).forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    section.append(paragraph);
  });

  if (sectionData.overview) section.append(createProjectVisualFigure(sectionData.overview));
  if (sectionData.visuals) section.append(createProjectVisualGroup(sectionData.visuals));

  if (sectionData.bullets?.length) {
    const list = document.createElement("ul");
    sectionData.bullets.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    });
    section.append(list);
  }

  if (sectionData.links?.length) {
    const linkList = document.createElement("ul");
    linkList.className = "project-resource-links";
    sectionData.links.forEach((item) => {
      const listItem = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.text;
      if (item.download) link.download = item.download;
      if (/^https?:/i.test(item.href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      listItem.append(link);
      linkList.append(listItem);
    });
    section.append(linkList);
  }

  return section;
}

function renderProjectDetail(sections) {
  if (!projectDetailContent) return;
  projectDetailContent.replaceChildren(...sections.map(createProjectSection));
}

function openDetail(trigger) {
  if (!detailDialog) return;
  const detail = detailContent[trigger.dataset.detailId];
  if (!detail) return;

  lastDetailTrigger = trigger;
  detailKicker.textContent = detail.kicker;
  detailTitle.textContent = detail.title;
  detailIntro.textContent = detail.intro;
  detailStatus.textContent = detail.status;
  const isProjectLayout = Boolean(detail.projectSections);
  projectDetailContent.hidden = !isProjectLayout;
  detailFields.hidden = isProjectLayout;
  detailGallery.hidden = isProjectLayout;
  if (isProjectLayout) {
    renderProjectDetail(detail.projectSections);
    detailFields.replaceChildren();
    detailGallery.replaceChildren();
  } else {
    projectDetailContent.replaceChildren();
    detailFields.replaceChildren(...detail.fields.map(createDetailField));
    createDetailGallery(detail.gallery);
  }
  detailDialog.showModal();
  detailDialog.querySelector(".dialog-close").focus();
}

document.querySelectorAll("[data-detail-id]").forEach((trigger) => {
  trigger.addEventListener("click", () => openDetail(trigger));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetail(trigger);
    }
  });
});

if (detailDialog) {
  detailDialog.querySelectorAll(".dialog-close, .dialog-close-secondary").forEach((button) => {
    button.addEventListener("click", () => detailDialog.close());
  });

  detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) detailDialog.close();
  });

  detailDialog.addEventListener("close", () => {
    if (lastDetailTrigger?.isConnected) lastDetailTrigger.focus();
    lastDetailTrigger = null;
  });
}
