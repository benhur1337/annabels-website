import { siteImages } from "@/lib/site-images";

// Brand palette mirrored from app/globals.css. Email clients can't load the
// web fonts, so Georgia stands in for Tenor Sans in display text.
const paper = "#f7f5ec";
const wash = "#edeedf";
const ink = "#26382c";
const moss = "#5c6f4e";
const marigold = "#d9a03c";
const softText = "#5d685a";
const line = "rgba(38, 56, 44, 0.12)";

const displayFont = "Georgia, 'Times New Roman', serif";
const bodyFont = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const schoolAddress =
  "19 Ekamai Soi 10, Sukhumvit 63 Road, Phrakhanong Nua, Wattana, Bangkok 10110";
const schoolEmail = "annabels@annabels.ac.th";
const schoolTelephone = "02 391 8181";
const schoolTelephoneHref = "+6623918181";

export type DetailRow = [label: string, value: string];

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character]!,
  );
}

function formatMultiline(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function renderDetailRows(details: DetailRow[]) {
  return details
    .map(
      ([label, value], index) => `
        <tr>
          <td style="padding: 14px 0; ${index === 0 ? "" : `border-top: 1px solid ${line};`}">
            <div style="font-family: ${bodyFont}; font-size: 11px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; color: ${moss};">${escapeHtml(label)}</div>
            <div style="font-family: ${bodyFont}; font-size: 15px; line-height: 1.6; color: ${ink}; padding-top: 4px; word-break: break-word;">${formatMultiline(value)}</div>
          </td>
        </tr>
      `,
    )
    .join("");
}

function renderDetailCard(details: DetailRow[]) {
  if (details.length === 0) return "";

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${wash}; border-radius: 12px;">
      <tr>
        <td style="padding: 10px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            ${renderDetailRows(details)}
          </table>
        </td>
      </tr>
    </table>
  `;
}

type ShellOptions = {
  title: string;
  preheader: string;
  content: string;
  footnote: string;
};

function renderShell({ title, preheader, content, footnote }: ShellOptions) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${escapeHtml(title)}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    @media only screen and (max-width: 620px) {
      .email-card { width: 100% !important; }
      .email-pad { padding-left: 24px !important; padding-right: 24px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${paper}; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${paper}" style="background-color: ${paper};">
    <tr>
      <td align="center" style="padding: 36px 12px;">
        <!--[if (gte mso 9)|(IE)]>
        <table width="600" align="center" border="0" cellspacing="0" cellpadding="0" style="width: 600px;"><tr><td>
        <![endif]-->
        <table role="presentation" class="email-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid ${line};">
          <tr>
            <td bgcolor="${ink}" align="center" style="background-color: ${ink}; padding: 0 40px;">
              <img src="${siteImages.logo}" width="240" height="180" alt="Annabel's Early Years" style="display: block; width: 240px; max-width: 100%; height: auto; margin: 0 auto; border: 0; color: ${paper}; font-family: ${bodyFont}; font-size: 18px; line-height: 1.4;" />
            </td>
          </tr>
          <tr>
            <td class="email-pad" style="padding: 38px 44px 40px;">
              ${content}
            </td>
          </tr>
          <tr>
            <td class="email-pad" bgcolor="${wash}" style="background-color: ${wash}; padding: 26px 44px;">
              <div style="font-family: ${bodyFont}; font-size: 12px; line-height: 1.8; color: ${softText};">
                <strong style="color: ${ink};">Annabel&rsquo;s Early Years</strong><br />
                ${escapeHtml(schoolAddress)}<br />
                <a href="tel:${schoolTelephoneHref}" style="color: ${moss}; text-decoration: none;">${schoolTelephone}</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:${schoolEmail}" style="color: ${moss}; text-decoration: none;">${schoolEmail}</a>
              </div>
            </td>
          </tr>
        </table>
        <!--[if (gte mso 9)|(IE)]>
        </td></tr></table>
        <![endif]-->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-card" style="width: 600px; max-width: 100%;">
          <tr>
            <td align="center" style="padding: 18px 20px 0;">
              <div style="font-family: ${bodyFont}; font-size: 11px; line-height: 1.7; color: ${softText};">${escapeHtml(footnote)}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderEyebrow(text: string) {
  return `<div style="font-family: ${bodyFont}; font-size: 11px; font-weight: bold; letter-spacing: 3px; text-transform: uppercase; color: ${marigold}; padding-bottom: 14px;">${escapeHtml(text)}</div>`;
}

function renderHeading(text: string) {
  return `<div style="font-family: ${displayFont}; font-size: 26px; line-height: 1.25; color: ${ink}; padding-bottom: 18px;">${escapeHtml(text)}</div>`;
}

function renderParagraph(
  text: string,
  options?: { paddingTop?: number; paddingBottom?: number },
) {
  const paddingTop = options?.paddingTop ?? 0;
  const paddingBottom = options?.paddingBottom ?? 18;
  return `<div style="font-family: ${bodyFont}; font-size: 15px; line-height: 1.7; color: ${softText}; padding: ${paddingTop}px 0 ${paddingBottom}px;">${text}</div>`;
}

function renderSignoff() {
  return `
    <div style="font-family: ${bodyFont}; font-size: 15px; line-height: 1.7; color: ${softText}; padding-top: 24px;">
      Warm regards,<br />
      <span style="font-family: ${displayFont}; font-size: 17px; color: ${ink};">The Annabel&rsquo;s team</span>
    </div>
  `;
}

function detailsAsText(details: DetailRow[]) {
  return details.map(([label, value]) => `${label}: ${value}`).join("\n");
}

const textFooter = [
  "Warm regards,",
  "The Annabel's team",
  "",
  "Annabel's Early Years",
  schoolAddress,
  `${schoolTelephone} · ${schoolEmail}`,
].join("\n");

type ConfirmationEmail = {
  subject: string;
  text: string;
  html: string;
};

export function buildTourConfirmationEmail(
  firstName: string,
  details: DetailRow[],
): ConfirmationEmail {
  const preheader =
    "We'll be in touch shortly to confirm your visit to our garden in Ekkamai.";
  const intro = `We&rsquo;ve received your tour request and will be in touch shortly to confirm the details of your visit. We&rsquo;re excited to show you our hidden gem in the heart of Ekkamai.`;

  const content = `
    ${renderEyebrow("Tour request received")}
    ${renderHeading(`Thank you, ${firstName} — we can’t wait to meet you.`)}
    ${renderParagraph(intro)}
    ${renderDetailCard(details)}
    ${renderParagraph(
      `In the meantime, if anything changes or you have a question, simply reply to this email or call us on <a href="tel:${schoolTelephoneHref}" style="color: ${moss};">${schoolTelephone}</a>.`,
      { paddingTop: 22, paddingBottom: 0 },
    )}
    ${renderSignoff()}
  `;

  return {
    subject: "Your tour request — Annabel's Early Years",
    text: [
      `Dear ${firstName},`,
      "",
      "We've received your tour request and will be in touch shortly to confirm the details of your visit. We're excited to show you our hidden gem in the heart of Ekkamai.",
      "",
      "Your request:",
      detailsAsText(details),
      "",
      `If anything changes or you have a question, simply reply to this email or call us on ${schoolTelephone}.`,
      "",
      textFooter,
    ].join("\n"),
    html: renderShell({
      title: "Your tour request — Annabel's Early Years",
      preheader,
      content,
      footnote:
        "You are receiving this email because you requested a tour on the Annabel's Early Years website.",
    }),
  };
}

export function buildContactConfirmationEmail(
  firstName: string,
  details: DetailRow[],
): ConfirmationEmail {
  const preheader = "Thank you for writing to us — our team will reply shortly.";

  const content = `
    ${renderEyebrow("Message received")}
    ${renderHeading(`Thank you, ${firstName} — your message is with our team.`)}
    ${renderParagraph(
      "We&rsquo;ve received your message and will get back to you shortly. Here is a copy of what you sent us:",
    )}
    ${renderDetailCard(details)}
    ${renderParagraph(
      `If your enquiry is urgent, you can reach us on <a href="tel:${schoolTelephoneHref}" style="color: ${moss};">${schoolTelephone}</a> during school hours.`,
      { paddingTop: 22, paddingBottom: 0 },
    )}
    ${renderSignoff()}
  `;

  return {
    subject: "We've received your message — Annabel's Early Years",
    text: [
      `Dear ${firstName},`,
      "",
      "We've received your message and will get back to you shortly. Here is a copy of what you sent us:",
      "",
      detailsAsText(details),
      "",
      `If your enquiry is urgent, you can reach us on ${schoolTelephone} during school hours.`,
      "",
      textFooter,
    ].join("\n"),
    html: renderShell({
      title: "We've received your message — Annabel's Early Years",
      preheader,
      content,
      footnote:
        "You are receiving this email because you contacted Annabel's Early Years through our website.",
    }),
  };
}

export function buildInternalNotificationHtml(
  heading: string,
  senderName: string,
  details: DetailRow[],
) {
  const content = `
    ${renderEyebrow("Website inquiry")}
    ${renderHeading(heading)}
    ${renderDetailCard(details)}
    ${renderParagraph(
      `Reply to this email to respond directly to ${escapeHtml(senderName)}.`,
      { paddingTop: 22, paddingBottom: 0 },
    )}
  `;

  return renderShell({
    title: heading,
    preheader: `${heading} submitted through the website.`,
    content,
    footnote: "Sent automatically by the Annabel's Early Years website.",
  });
}

export function buildCareerConfirmationEmail(
  firstName: string,
  position: string,
): ConfirmationEmail {
  const subject = "We've received your application — Annabel's Early Years";
  const body = "Thank you for your interest in working with Annabel's. We've received your application and résumé. Our team will review your experience and contact you if there is a suitable opportunity.";
  return {
    subject,
    text: [`Dear ${firstName},`, "", body, "", `Position of interest: ${position}`, "", "If you need to update your application, simply reply to this email.", "", textFooter].join("\n"),
    html: renderShell({
      title: subject,
      preheader: "Your application and résumé have reached our team.",
      content: `${renderEyebrow("Application received")}${renderHeading(`Thank you, ${firstName}.`)}${renderParagraph(escapeHtml(body))}${renderDetailCard([["Position of interest", position]])}${renderParagraph("If you need to update your application, simply reply to this email.", { paddingTop: 22, paddingBottom: 0 })}${renderSignoff()}`,
      footnote: "You are receiving this email because you applied to work at Annabel's Early Years through our website.",
    }),
  };
}

export function buildFunRunConfirmationEmail(reference: string, runners: number, fee: number): ConfirmationEmail {
  const subject = "Your January Fun Run registration — Annabel's Early Years";
  const body = (fee > 0
    ? "We've received your registration and payment receipt for the January 2027 Fun Run. Our team will check your payment."
    : "We've received your registration for the January 2027 Fun Run. Runners under 6 enter free, so your registration is complete.")
    + " If you have a question, reply to this email with your registration reference.";
  const details: DetailRow[] = [["Registration reference", reference], ["Number of runners", String(runners)],
    ["Event", "Saturday 16 January 2027, 7am to 10am (Bangkok time)"], ["Registration fee", `฿${fee.toLocaleString("en-GB")}`]];
  return {
    subject,
    text: [body, detailsAsText(details), textFooter].join("\n\n"),
    html: renderShell({
      title: subject,
      preheader: "Your Fun Run registration has reached our team.",
      content: [
        renderEyebrow("January 2027 · Fun Run"),
        renderHeading("Thank you for joining us!"),
        renderParagraph(escapeHtml(body)),
        renderDetailCard(details),
        renderSignoff(),
      ].join(""),
      footnote: "You received this email as the contact for a Fun Run registration at Annabel’s Early Years.",
    }),
  };
}
