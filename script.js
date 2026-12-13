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
const detailStatus = document.querySelector("#detail-status");
let lastDetailTrigger = null;

const detailContent = {
  "project-commodity": {
    kicker: "PROJECT DETAIL · PLANNED",
    title: "Global Commodity Prices and Supply Chain Analysis",
    intro: "A planned analysis of global commodity prices and their relationship to supply chain patterns.",
    status: "Planned project. No analysis results or completed outcomes are available yet.",
    fields: [
      { label: "Business problem", value: "Pending — define and document the business question for the confirmed project scope." },
      { label: "Dataset", value: "Pending — dataset source and coverage have not been confirmed." },
      { label: "Tools and technologies", value: "Microsoft Excel (tool listed for this project)." },
      { label: "Methodology", value: "Pending — document the analysis steps after the dataset and scope are confirmed." },
      { label: "Key findings", value: "Pending — add findings only after completing the analysis." },
      { label: "Recommendations", value: "Pending — add recommendations supported by verified findings." },
      { label: "GitHub project link", value: "Pending — a project repository URL has not been added.", wide: true }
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
    if (/^https?:/i.test(field.href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    block.append(link);
  }

  return block;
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
