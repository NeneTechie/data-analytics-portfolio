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
  "project-sales": {
    kicker: "PROJECT DETAIL · PLANNED",
    title: "Sales Performance Analysis",
    intro: "A planned sales analysis and reporting project using Excel and Power BI.",
    status: "Planned project. No analysis results or completed outcomes are available yet.",
    fields: [
      { label: "Business problem", value: "Pending — confirm the business question and project scope." },
      { label: "Dataset", value: "Pending — dataset source and coverage have not been confirmed." },
      { label: "Tools and technologies", value: "Microsoft Excel and Power BI (tools listed for this project)." },
      { label: "Methodology", value: "Pending — document the data preparation, analysis and reporting steps after they are completed." },
      { label: "Key findings", value: "Pending — add findings only after completing the analysis." },
      { label: "Recommendations", value: "Pending — add recommendations supported by verified findings." },
      { label: "GitHub project link", value: "Pending — a project repository URL has not been added.", wide: true }
    ]
  },
  "project-dashboard": {
    kicker: "PROJECT DETAIL · PLANNED",
    title: "Business Performance Dashboard",
    intro: "A planned Power BI dashboard concept for exploring business performance indicators.",
    status: "Planned project. No dashboard results or completed outcomes are available yet.",
    fields: [
      { label: "Business problem", value: "Pending — confirm the business context and performance questions." },
      { label: "Dataset", value: "Pending — dataset source and coverage have not been confirmed." },
      { label: "Tools and technologies", value: "Power BI (tool listed for this project)." },
      { label: "Methodology", value: "Pending — document metric selection, data preparation and dashboard design after development." },
      { label: "Key findings", value: "Pending — add findings only after completing and validating the dashboard." },
      { label: "Recommendations", value: "Pending — add recommendations supported by verified findings." },
      { label: "GitHub project link", value: "Pending — a project repository URL has not been added.", wide: true }
    ]
  },
  "project-customer": {
    kicker: "PROJECT DETAIL · PLANNED",
    title: "Customer Behaviour Analysis",
    intro: "A planned SQL project to explore customer behaviour in a dataset selected for the analysis.",
    status: "Planned project. No analysis results or completed outcomes are available yet.",
    fields: [
      { label: "Business problem", value: "Pending — define the use case after confirming the dataset and analysis scope." },
      { label: "Dataset", value: "Pending — dataset source and coverage have not been confirmed." },
      { label: "Tools and technologies", value: "SQL (tool listed for this project)." },
      { label: "Methodology", value: "Pending — document the queries and analysis steps after they are completed." },
      { label: "Key findings", value: "Pending — add findings only after completing the analysis." },
      { label: "Recommendations", value: "Pending — add recommendations supported by verified findings." },
      { label: "GitHub project link", value: "Pending — a project repository URL has not been added.", wide: true }
    ]
  },
  "project-eda": {
    kicker: "PROJECT DETAIL · PLANNED",
    title: "Exploratory Data Analysis",
    intro: "A planned Python-based exploration of a dataset selected for the project.",
    status: "Planned project. No analysis results or completed outcomes are available yet.",
    fields: [
      { label: "Business problem", value: "Pending — confirm the dataset and the questions to explore." },
      { label: "Dataset", value: "Pending — dataset source and coverage have not been confirmed." },
      { label: "Tools and technologies", value: "Python (tool listed for this project)." },
      { label: "Methodology", value: "Pending — document data checks, exploration and analysis steps after completion." },
      { label: "Key findings", value: "Pending — add findings only after completing the analysis." },
      { label: "Recommendations", value: "Pending — add recommendations supported by verified findings." },
      { label: "GitHub project link", value: "Pending — a project repository URL has not been added.", wide: true }
    ]
  },
  "credential-google": {
    kicker: "CREDENTIAL DETAIL",
    title: "Google Data Analytics Professional Certificate",
    intro: "This certificate is listed in the portfolio with Coursera as the learning platform.",
    status: "No certificate preview or verification link has been added yet.",
    fields: [
      { label: "Issuing organisation", value: "Google." },
      { label: "Learning platform", value: "Coursera (as listed in the portfolio)." },
      { label: "Description", value: "Credential name provided. Add the official certificate description when confirmed." },
      { label: "Skills covered", value: "Pending — confirm from the certificate record before listing specific skills." },
      { label: "Certificate preview or download", value: "Pending — add the genuine certificate file to the assets folder if you want to display it." },
      { label: "Verification link", value: "Pending — add the official credential URL when available.", wide: true }
    ]
  },
  "credential-mda": {
    kicker: "CREDENTIAL DETAIL",
    title: "Master Data Analyst (MDA) Certificate",
    intro: "This certificate is listed in the portfolio as awarded by 10Alytics.",
    status: "No certificate preview or verification link has been added yet.",
    fields: [
      { label: "Issuing organisation", value: "10Alytics." },
      { label: "Description", value: "Credential name provided. Add the official certificate description when confirmed." },
      { label: "Skills covered", value: "Pending — confirm from the certificate record before listing specific skills." },
      { label: "Certificate preview or download", value: "Pending — add the genuine certificate file to the assets folder if you want to display it." },
      { label: "Verification link", value: "Pending — add the official credential URL when available.", wide: true }
    ]
  }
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
