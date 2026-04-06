const SHEET_NAME = "Leads";
const PRIMARY_EMAIL = "khalilrahman3068@gmail.com";
const SECONDARY_EMAIL = "pratikmasih11@gmail.com";

// Expected columns in Leads sheet:
// Timestamp | Name | Email | BusinessType | ProjectType | BudgetRange | Timeline | Message | Source

function doPost(e) {
  try {
    const data = getPayload_(e);
    const sheet = getOrCreateSheet_();

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.email || "",
      data.businessType || "",
      data.projectType || "",
      data.budgetRange || "",
      data.timeline || "",
      data.message || "",
      data.source || "",
    ]);

    const subject = "New project inquiry from " + (data.name || "Website Visitor");
    const body = [
      "New lead received",
      "",
      "Name: " + (data.name || ""),
      "Email: " + (data.email || ""),
      "Business Type: " + (data.businessType || ""),
      "Project Type: " + (data.projectType || ""),
      "Budget Range: " + (data.budgetRange || ""),
      "Timeline: " + (data.timeline || ""),
      "",
      "Message:",
      data.message || "",
      "",
      "Source: " + (data.source || ""),
    ].join("\n");

    MailApp.sendEmail({
      to: PRIMARY_EMAIL,
      cc: SECONDARY_EMAIL,
      subject: subject,
      body: body,
      replyTo: data.email || undefined,
      name: "SiteZY Contact Form",
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("SiteZY lead endpoint is running")
    .setMimeType(ContentService.MimeType.TEXT);
}

function getPayload_(e) {
  if (!e) return {};

  if (e.postData && e.postData.contents) {
    const contentType = (e.postData.type || "").toLowerCase();

    if (contentType.indexOf("application/json") > -1) {
      return JSON.parse(e.postData.contents || "{}");
    }
  }

  // For form submissions (application/x-www-form-urlencoded or multipart/form-data)
  return e.parameter || {};
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Name",
      "Email",
      "BusinessType",
      "ProjectType",
      "BudgetRange",
      "Timeline",
      "Message",
      "Source",
    ]);
  }

  return sheet;
}
