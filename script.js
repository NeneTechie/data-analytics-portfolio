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
const detailFields = document.querySelector("#detail-fields");
const detailGallery = document.querySelector("#detail-gallery");
const detailStatus = document.querySelector("#detail-status");
let lastDetailTrigger = null;

const detailContent = {
  "project-commodity": {
    kicker: "COMPLETED PROJECT · EXCEL AND PYTHON",
    title: "Global Commodity Price Analysis and Dashboard",
    intro: "A descriptive analysis of 110,515 daily records across 28 commodities from 1 January 2010 to 30 April 2026. The work combines an Excel dashboard with independent data checks and documents where the supplied data should not support a business conclusion.",
    status: "Completed analysis of the supplied dataset. The source provider and redistribution terms were not identified in the supplied project files.",
    fields: [
      { label: "Business problem", value: "Explore how daily commodity prices changed over time, compare patterns within each commodity, and check whether source data quality limits the conclusions." },
      { label: "Dataset", value: "110,515 daily price records for 28 commodities in six categories, covering 1 January 2010 to 30 April 2026. Twenty-seven series are in USD and TTF Natural Gas is in EUR. Price units vary by commodity." },
      { label: "Tools and technologies", value: "Microsoft Excel Data Model, PivotTables, PivotCharts, slicers and timeline. Python with pandas, NumPy and Matplotlib for independent checks, summaries and chart exports." },
      { label: "Methodology", value: "Loaded the source table into Excel and built pivot-based category, commodity, yearly and monthly views. Independently checked missing values, duplicate rows and date fields, then calculated commodity-level averages, extremes and annualised daily-return volatility. Recomputed the per-commodity averages, maxima and minima from the source file and reconciled them to all 28 cached workbook PivotTable results. Flagged WTI floor values and excluded them from selected analyses." },
      { label: "Key findings", value: "Thirteen of 28 commodities reached their highest daily price in 2022. TTF Natural Gas averaged €261.13/MWh in 2022 and €36.47/MWh in 2025. Lithium Carbonate averaged $64,078 per tonne in 2022 and $11,572 in 2024. Critical minerals had the highest average category volatility at 66.5%; precious metals were lowest at 33.3%." },
      { label: "Data-quality finding", value: "WTI Crude contains 760 consecutive observations at exactly $0.01 per barrel from 30 October 2017 to 25 September 2020. Its mean is $56.97 with these rows and $69.34 without them. Treat the affected WTI series as unreliable and verify the source." },
      { label: "Business recommendations", value: "Flag and investigate the WTI segment before using it. Compare commodities using their own units and currencies; use indexed prices or percentage changes for cross-commodity comparisons. Replace monthly sums with per-commodity averages and use like-for-like periods. Treat 2026 as partial. Use volatility to prioritise monitoring, not as a standalone procurement decision." },
      { label: "Interpretation limits", value: "Do not interpret the workbook's Total Price or cross-commodity Grand Total as an economic quantity: the sums and averages combine different units and currencies. The yearly chart labelled as highest price displays average price. 2026 covers January to April. No source provenance, inflation adjustment or currency conversion was supplied.", wide: true },
      { label: "Download the Excel workbook", value: "Open the workbook in desktop Excel for PivotTables, slicers, timeline and Data Model features.", href: "projects/global-commodity-price-dashboard/Global_Commodity_Price_Dashboard.xlsx", linkText: "Download workbook", download: true },
      { label: "GitHub project files", value: "View the case study, workbook and analysis screenshots in this portfolio repository.", href: "https://github.com/NeneTechie/data-analytics-portfolio/tree/main/projects/global-commodity-price-dashboard", linkText: "Open project folder", wide: true }
    ],
    gallery: [
      { src: "projects/global-commodity-price-dashboard/screenshots/headline_price_history.png", alt: "Monthly average prices for gold, copper, lithium carbonate and Brent crude, each shown on its own scale", caption: "Monthly price histories shown separately with commodity-specific units." },
      { src: "projects/global-commodity-price-dashboard/screenshots/price_change_first_year_to_2025.png", alt: "Percentage change in annual average prices from each commodity's first full year to 2025", caption: "Annual average change from each series’ first full year to 2025. WTI is excluded because of its data-quality issue." },
      { src: "projects/global-commodity-price-dashboard/screenshots/volatility_by_commodity.png", alt: "Annualised volatility of daily price changes by commodity; WTI is excluded", caption: "Annualised volatility of daily price changes. WTI is excluded because the floor values make returns unreliable." },
      { src: "projects/global-commodity-price-dashboard/screenshots/wti_vs_brent_data_quality.png", alt: "Monthly WTI and Brent prices show WTI at exactly 0.01 through the flagged period", caption: "The WTI floor period is visible against Brent prices over the same dates." }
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

function openDetail(trigger) {
  if (!detailDialog) return;
  const detail = detailContent[trigger.dataset.detailId];
  if (!detail) return;

  lastDetailTrigger = trigger;
  detailKicker.textContent = detail.kicker;
  detailTitle.textContent = detail.title;
  detailIntro.textContent = detail.intro;
  detailStatus.textContent = detail.status;
  detailFields.replaceChildren(...detail.fields.map(createDetailField));
  createDetailGallery(detail.gallery);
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
