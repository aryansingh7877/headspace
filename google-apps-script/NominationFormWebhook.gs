/**
 * HeadSpace Club - Student Nomination Form Webhook (Google Apps Script)
 *
 * Receives student nomination submissions from StudentNominationModal.tsx,
 * saves each entry as a row in Google Sheets, and emails the full details
 * (including any drawn signature image) to your Gmail inbox.
 */

// 1) Put your Gmail address here (or leave as placeholder to use the Google account that owns this script)
const RECIPIENT_EMAIL = "YOUR_GMAIL_HERE@gmail.com";
const SHEET_NAME = "Nominations";

const HEADERS = [
  "Timestamp",
  "Name",
  "USN / Roll No.",
  "Semester",
  "Role Applied For",
  "Statement of Intent",
  "Relevant Skills / Experience",
  "Previous Leadership Roles",
  "Signature Type",
  "Signature",
];

function getRecipientEmail_() {
  if (
    RECIPIENT_EMAIL &&
    RECIPIENT_EMAIL !== "YOUR_GMAIL_HERE@gmail.com" &&
    RECIPIENT_EMAIL.indexOf("@") !== -1
  ) {
    return RECIPIENT_EMAIL.trim();
  }
  return Session.getActiveUser().getEmail();
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error(
      "No active spreadsheet found. Open this script from Extensions -> Apps Script inside a Google Sheet."
    );
  }
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br/>");
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: "HeadSpace Student Nomination Webhook",
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request body." });
    }

    const data = JSON.parse(e.postData.contents);
    const name = String(data.name || "").trim();
    const usn = String(data.usn || "").trim();
    const semester = String(data.semester || "").trim();
    const role = String(data.role || "").trim();
    const statementOfIntent = String(data.statementOfIntent || "").trim();
    const relevantSkills = String(data.relevantSkills || "").trim();
    const previousLeadership = String(data.previousLeadership || "").trim();
    const signatureType = data.signatureType === "draw" ? "draw" : "type";
    const typedSignature = String(data.typedSignature || "").trim();
    const signatureDataUrl = String(data.signatureDataUrl || "").trim();
    const submittedAt = data.submittedAt ? new Date(data.submittedAt) : new Date();

    if (!name || !usn || !semester || !role || !statementOfIntent) {
      return jsonResponse_({
        ok: false,
        error: "Missing required nomination fields.",
      });
    }

    // 1. Save to Google Sheet
    const sheet = getOrCreateSheet_();
    const signatureCell =
      signatureType === "draw" ? "[Hand-drawn signature attached in email]" : typedSignature;

    sheet.appendRow([
      submittedAt,
      name,
      usn,
      semester,
      role,
      statementOfIntent,
      relevantSkills || "—",
      previousLeadership || "—",
      signatureType,
      signatureCell,
    ]);

    // 2. Build email notification
    const recipient = getRecipientEmail_();
    if (!recipient) {
      return jsonResponse_({
        ok: false,
        error: "Recipient email is not configured in Apps Script.",
      });
    }

    const subject = `[HeadSpace Nomination] ${role} — ${name} (${usn})`;
    const inlineImages = {};
    const attachments = [];
    let signatureHtml = `<em style="font-family:Georgia,serif;font-size:18px;">${escapeHtml_(typedSignature)}</em>`;

    if (
      signatureType === "draw" &&
      signatureDataUrl.indexOf("data:image/png;base64,") === 0
    ) {
      const base64Data = signatureDataUrl.split(",")[1];
      const sigBlob = Utilities.newBlob(
        Utilities.base64Decode(base64Data),
        "image/png",
        `${usn || "student"}_signature.png`
      );
      inlineImages.signatureImg = sigBlob;
      attachments.push(sigBlob);
      signatureHtml = `<img src="cid:signatureImg" alt="Student Signature" style="max-height:70px;border:1px solid #e2e8f0;padding:4px;background:#fff;" />`;
    }

    const htmlBody = `
      <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;color:#080C0A;border:1px solid #d1fae5;border-radius:12px;overflow:hidden;">
        <div style="background:#080B0A;color:#ffffff;padding:18px 24px;border-bottom:3px solid #58E8C5;">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#58E8C5;font-weight:700;">HEADSPACE CLUB · BMSIT&amp;M</div>
          <h2 style="margin:6px 0 0;font-size:20px;">New Student Nomination Received</h2>
        </div>
        <div style="padding:20px 24px;background:#ffffff;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;width:36%;">Name</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${escapeHtml_(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">USN / Roll No.</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;font-family:monospace;">${escapeHtml_(usn)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Semester</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${escapeHtml_(semester)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Role Applied For</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;font-weight:700;color:#062A24;">${escapeHtml_(role)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Statement of Intent</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${escapeHtml_(statementOfIntent)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Relevant Skills / Experience</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${escapeHtml_(relevantSkills || "—")}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Previous Leadership Roles</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${escapeHtml_(previousLeadership || "—")}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;">Signature</td>
              <td style="padding:10px 12px;border:1px solid #e5e7eb;">${signatureHtml}</td>
            </tr>
          </table>
          <p style="margin-top:16px;font-size:12px;color:#6b7280;">
            Submitted on ${escapeHtml_(submittedAt.toString())} and logged to the "${SHEET_NAME}" Google Sheet.
          </p>
        </div>
      </div>
    `;

    const plainBody = [
      "HeadSpace Club - Student Nomination Form",
      "----------------------------------------",
      `Name: ${name}`,
      `USN / Roll No.: ${usn}`,
      `Semester: ${semester}`,
      `Role Applied For: ${role}`,
      `Statement of Intent: ${statementOfIntent}`,
      `Relevant Skills / Experience: ${relevantSkills || "—"}`,
      `Previous Leadership Roles: ${previousLeadership || "—"}`,
      `Signature: ${signatureType === "draw" ? "[Attached PNG]" : typedSignature}`,
    ].join("\n");

    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      inlineImages: inlineImages,
      attachments: attachments,
    });

    return jsonResponse_({
      ok: true,
      message: "Nomination saved and emailed successfully.",
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}

/**
 * Run this once inside the Apps Script editor (Run -> testSetup)
 * to grant Spreadsheet & Gmail permissions before deploying.
 */
function testSetup() {
  const sheet = getOrCreateSheet_();
  Logger.log("Sheet ready: " + sheet.getName());
  Logger.log("Recipient email: " + getRecipientEmail_());
}
