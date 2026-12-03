import { escapeHtml } from "@/app/api/inquiries/emails";
import messages from "@/messages/en.json";

export function tshirtLabel(size: string) {
  return size.startsWith("K") ? messages.FunRun.kidsSize.replace("{age}", size.slice(1)) : size;
}

export function registrationsCsv(rows: string[][]) {
  function cell(value: string) {
    // Neutralize spreadsheet formulas before applying CSV escaping.
    const safe = /^[\s\uFEFF]*[=+@\-＝＋＠－]/u.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"', '""') + '"';
  }
  return "\uFEFF" + rows.map(row => row.map(cell).join(",")).join("\r\n") + "\r\n";
}

export function registrationsExcel(rows: string[][]) {
  // Use string cells so Excel treats runner-supplied values as text.
  const table = rows.map(row => "<Row>" + row.map(value =>
    `<Cell><Data ss:Type="String">${escapeHtml(value)}</Data></Cell>`
  ).join("") + "</Row>").join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Fun Run"><Table>${table}</Table></Worksheet>
</Workbook>`;
}
