/**
 * ============================================================================
 * Mahmoud Basha Portfolio — Unified Backend (Google Sheets + Calendar + Gmail)
 * ============================================================================
 * SETUP (60 Seconds):
 * 1. Create a new Google Sheet (e.g. "Mahmoud Basha Portfolio Leads").
 * 2. Go to Extensions -> Apps Script, delete any code, and paste this entire file.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me (mahmoudbasha746@gmail.com)
 *    - Who has access: Anyone
 * 4. Click Deploy, authorize permissions, and copy the Web App URL.
 * 5. Paste that URL into `const APPS_SCRIPT_URL = "..."` at the top of app.js!
 */

const OWNER_EMAIL = "mahmoudbasha746@gmail.com";
const TIMEZONE = "Africa/Cairo";

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sh;
}

/**
 * GET -> Returns all booked slots from the "Bookings" sheet so every visitor
 * across all devices sees real-time availability.
 */
function doGet(e) {
  try {
    const sh = getOrCreateSheet("Bookings", [
      "Timestamp", "DateKey", "DateLabel", "TimeSlot", "Name", "Email", "Topic", "Source", "CalendarEventId"
    ]);
    const rows = sh.getDataRange().getValues();
    const bookedSlotsByDate = {};
    const recentBookings = [];

    for (let i = 1; i < rows.length; i++) {
      const [ts, dateKey, dateLabel, timeSlot, name, email, topic, source] = rows[i];
      if (!dateKey || !timeSlot) continue;
      const dk = String(dateKey).trim();
      const sl = String(timeSlot).trim();
      if (!bookedSlotsByDate[dk]) bookedSlotsByDate[dk] = [];
      if (bookedSlotsByDate[dk].indexOf(sl) === -1) bookedSlotsByDate[dk].push(sl);
      recentBookings.push({ dateKey: dk, dateLabel: String(dateLabel), timeSlot: sl, name: String(name), email: String(email), topic: String(topic), source: String(source || "Calendar") });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, bookedSlotsByDate, bookingsCount: recentBookings.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * POST -> Handles both:
 *  - type: "contact"  -> Logs to "Messages" sheet + sends Gmail to OWNER_EMAIL
 *  - type: "booking"  -> Checks conflict, logs to "Bookings" sheet, creates Google Calendar Event,
 *                        and sends Gmail confirmation to OWNER_EMAIL & guest.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const type = data.type || "contact";

    if (type === "booking") {
      const sh = getOrCreateSheet("Bookings", [
        "Timestamp", "DateKey", "DateLabel", "TimeSlot", "Name", "Email", "Topic", "Source", "CalendarEventId"
      ]);

      // Prevent double-booking the same slot
      const rows = sh.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][1]).trim() === String(data.dateKey).trim() &&
            String(rows[i][3]).trim() === String(data.timeSlot).trim()) {
          return ContentService
            .createTextOutput(JSON.stringify({ ok: false, conflict: true, message: "Slot already booked" }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }

      // Parse start & end Date in Cairo timezone
      const parts = String(data.dateKey).split("-").map(Number);
      const tm = String(data.timeSlot).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
      let hr = parseInt(tm[1], 10);
      const min = parseInt(tm[2], 10);
      const ap = tm[3].toUpperCase();
      if (ap === "PM" && hr < 12) hr += 12;
      if (ap === "AM" && hr === 12) hr = 0;

      const startDt = new Date(parts[0], parts[1] - 1, parts[2], hr, min, 0);
      const endDt = new Date(startDt.getTime() + 30 * 60000);

      // Create Google Calendar Event directly on Mahmoud's calendar
      let eventId = "";
      try {
        const cal = CalendarApp.getDefaultCalendar();
        const ev = cal.createEvent(
          "30-Min BI Consulting — " + data.name,
          startDt,
          endDt,
          {
            description: "Client: " + data.name + "\nEmail: " + data.email + "\nTopic: " + data.topic + "\nSource: " + (data.source || "Portfolio"),
            guests: data.email || "",
            sendInvites: true
          }
        );
        eventId = ev.getId();
      } catch (calErr) {
        eventId = "CAL_ERR: " + calErr.message;
      }

      sh.appendRow([
        new Date(), data.dateKey, data.dateLabel, data.timeSlot,
        data.name, data.email, data.topic, data.source || "Calendar Modal", eventId
      ]);

      // Send guaranteed Gmail notification to Mahmoud
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        replyTo: data.email || OWNER_EMAIL,
        subject: "✅ New 30-Min Call Booked: " + data.name + " (" + data.dateLabel + " · " + data.timeSlot + ")",
        body:
          "New 30-Minute Consulting Call Booking\n" +
          "====================================\n" +
          "Date: " + data.dateLabel + " (" + data.dateKey + ")\n" +
          "Time: " + data.timeSlot + " (Cairo, GMT+2)\n" +
          "Name / Company: " + data.name + "\n" +
          "Email: " + data.email + "\n" +
          "Topic: " + data.topic + "\n" +
          "Source: " + (data.source || "Portfolio") + "\n" +
          "Google Calendar Event ID: " + eventId + "\n"
      });

      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, calendarEventId: eventId }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Contact Message
    const msgSh = getOrCreateSheet("Messages", [
      "Timestamp", "Service", "Name", "Email", "Message"
    ]);
    msgSh.appendRow([new Date(), data.service || "", data.name || "", data.email || "", data.message || ""]);

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      replyTo: data.email || OWNER_EMAIL,
      subject: "📩 New Portfolio Request (" + (data.service || "General") + ") — " + (data.name || "Visitor"),
      body:
        "New Portfolio Contact Request\n" +
        "=============================\n" +
        "Service: " + (data.service || "") + "\n" +
        "Name / Company: " + (data.name || "") + "\n" +
        "Email: " + (data.email || "") + "\n\n" +
        "Message:\n" + (data.message || "") + "\n"
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
