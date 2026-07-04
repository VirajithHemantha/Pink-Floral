function doPost(e) {
  // Add CORS headers to allow requests from any origin
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var action = e.parameter.action;
    
    if (action === "rsvp") {
      var sheetName = "RSVP";
      var sheet = doc.getSheetByName(sheetName);
      
      // Create sheet and headers if it doesn't exist
      if (!sheet) {
        sheet = doc.insertSheet(sheetName);
        sheet.appendRow(["Timestamp", "Name", "Guests", "Dietary Notes"]);
        sheet.getRange("A1:D1").setFontWeight("bold");
      }
      
      // Append the RSVP data
      var timestamp = new Date();
      var name = e.parameter.name || "";
      var guests = e.parameter.guests || "";
      var dietaryNotes = e.parameter.dietaryNotes || "";
      
      sheet.appendRow([timestamp, name, guests, dietaryNotes]);
      
    } else if (action === "wish") {
      var sheetName = "Wishes";
      var sheet = doc.getSheetByName(sheetName);
      
      // Create sheet and headers if it doesn't exist
      if (!sheet) {
        sheet = doc.insertSheet(sheetName);
        sheet.appendRow(["Timestamp", "Name", "Message"]);
        sheet.getRange("A1:C1").setFontWeight("bold");
      }
      
      // Append the wish data
      var timestamp = new Date();
      var name = e.parameter.name || "";
      var message = e.parameter.message || "";
      
      sheet.appendRow([timestamp, name, message]);
    } else {
      return ContentService.createTextOutput(JSON.stringify({
        "result": "error",
        "error": "Invalid action parameter"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      "result": "success",
      "action": action
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      "result": "error",
      "error": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle OPTIONS requests for CORS preflight
function doOptions(e) {
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "text/plain"
  };
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
