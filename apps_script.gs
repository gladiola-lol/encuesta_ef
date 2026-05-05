const SHEET_ID = "1NA4m34ghjbY6snh3Wtm1ctBmRMOT-NECSmr0adyqleg";
const SHEET_NAME = "Respuestas";

const HEADERS = [
  "timestamp","nombre","telefono","correo","direccion","ciudad",
  "facebook","instagram","tiktok","whatsapp_notif",
  "color_primario","color_secundario","color_acento","color_fondo","color_texto",
  "template","tipo_negocio","logo_url","subdominio",
  "metodos_pago","banco","titular","clabe","mp_link","comision_tarjeta","efectivo_maximo",
  "pedido_minimo","tiempo_preparacion","envio_gratis_desde","distancia_maxima_km",
  "repartidor_propio","tipo_tarifa_entrega","tarifa_fija","tarifas_zonas",
  "km_base","km_extra_por_km",
  "dias_atencion","hora_apertura","hora_cierre","mensaje_cerrado","notas"
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
    }
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const row = HEADERS.map(function(key) { return data[key] || ""; });
    sheet.appendRow(row);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("EasyFood onboarding endpoint OK")
    .setMimeType(ContentService.MimeType.TEXT);
}
