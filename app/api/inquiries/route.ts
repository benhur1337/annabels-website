import { Resend } from "resend";

type InquiryKind = "contact" | "tour";

type InquiryPayload = {
  kind?: unknown;
  name?: unknown;
  email?: unknown;
  telephone?: unknown;
  childAge?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  enquiryType?: unknown;
  message?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.trim().replace(/\r\n/g, "\n").slice(0, maxLength)
    : "";
}

function escapeHtml(value: string) {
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

function getFirstName(name: string) {
  return name.split(/\s+/).find(Boolean) || name;
}

function getBookingConfirmationText(firstName: string) {
  return [
    "Thank you for booking for a tour with us",
    "",
    `Dear ${firstName},`,
    "",
    "We received your booking, and will get back to you shortly to discuss details of the tour. We appreciate your interest in our school and we are excited to show you our hidden gem in the heart of Ekkamai.",
  ].join("\n");
}

function getBookingConfirmationHtml(firstName: string) {
  const safeFirstName = escapeHtml(firstName);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Annabel's Early Years | Booking Confirmation</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:AllowPNG/>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    @media only screen and (max-width: 620px) {
      .flit-email-wrapper {
        padding: 10px !important;
      }
      .flit-content-card {
        width: 100% !important;
        max-width: 100% !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" class="flit-email-wrapper" bgcolor="#f4f4f5" style="background-color: #f4f4f5; padding: 20px 10px; border-collapse: collapse; table-layout: fixed;">
    <tr>
      <td align="center" valign="top">
        <!--[if (gte mso 9)|(IE)]>
        <table width="600" align="center" border="0" cellspacing="0" cellpadding="0" style="width: 600px;">
          <tr>
            <td align="center" valign="top">
        <![endif]-->
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border-spacing: 0;">
        <tr>
          <td height="24" style="font-size: 1px; line-height: 1px; height: 24px;">&nbsp;</td>
        </tr>
      </table>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border-spacing: 0;">
          <tr>
            <td align="center" valign="top">
              <table width="100%" max-width="600" border="0" cellspacing="0" cellpadding="0" class="flit-content-card" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03); border-collapse: collapse; margin: 0 auto; width: 100%; max-width: 600px;">
                <tr>
                  <td valign="top">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="border-collapse: collapse; border-spacing: 0; width: 100%; background-color: #ffffff;">
              <tr>
                <td style="padding-top: 24px; padding-bottom: 24px; padding-left: 24px; padding-right: 24px; vertical-align: top;">
                  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border-spacing: 0; width: 100%;">
                    <tr><td style="vertical-align: top;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f9fafb" style="border-collapse: collapse; border-spacing: 0; width: 100%; background-color: #f9fafb; background-image: url('https://utfs.io/f/YRSCgBpeOpExjjc0g03ktMExmIDpy9oO2a3eT8lJVsnP6KRr'); background-repeat: no-repeat; background-position: center; background-size: cover; border-radius: 10px;">
              <tr>
                <td style="padding-top: 16px; padding-bottom: 16px; padding-left: 16px; padding-right: 16px; vertical-align: top;">
                  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border-spacing: 0; width: 100%;">
                    <tr><td style="vertical-align: top;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; text-align: center;">
            <tr>
              <td align="center" style="padding: 8px 0px;">
                <img src="https://utfs.io/f/YRSCgBpeOpExeG7dMyVCQ5tgqVLFIu6UEXvOJ9RcySMwfZ8P" alt="Promo Banner Graphic" width="30%" style="display: block; border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; margin: 0 auto; width: 30%; max-width: 100%; height: auto; border-radius: 0px;" />
              </td>
            </tr>
          </table>
        </td></tr><tr><td height="12" style="font-size: 1px; line-height: 1px; height: 12px;">&nbsp;</td></tr><tr><td style="vertical-align: top;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
            <tr>
              <td height="325" style="font-size: 1px; line-height: 1px; height: 325px;">&nbsp;</td>
            </tr>
          </table>
        </td></tr>
                  </table>
                </td>
              </tr>
            </table>
          </td></tr><tr><td height="16" style="font-size: 1px; line-height: 1px; height: 16px;">&nbsp;</td></tr><tr><td style="vertical-align: top;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 4px 0px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 24px; font-weight: 700; color: #111827; line-height: 24px; text-align: center; word-break: break-word; overflow-wrap: break-word; word-wrap: break-word;">
                Thank you for booking for a tour with us
              </td>
            </tr>
          </table>
        </td></tr><tr><td height="16" style="font-size: 1px; line-height: 1px; height: 16px;">&nbsp;</td></tr><tr><td style="vertical-align: top;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 4px 0px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 18px; font-weight: 600; color: #374151; line-height: 24px; text-align: center; word-break: break-word; overflow-wrap: break-word; word-wrap: break-word;">
                Dear ${safeFirstName},
              </td>
            </tr>
          </table>
        </td></tr><tr><td height="16" style="font-size: 1px; line-height: 1px; height: 16px;">&nbsp;</td></tr><tr><td style="vertical-align: top;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
            <tr>
              <td align="center" style="padding: 4px 0px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; font-weight: 400; color: #4b5563; line-height: 24px; text-align: center; word-break: break-word; overflow-wrap: break-word; word-wrap: break-word;">
                <div>We received your booking, and will get back to you shortly to discuss details of the tour. We appreciate your interest in our school and we are excited to show you our hidden gem in the heart of Ekkamai.</div>
              </td>
            </tr>
          </table>
        </td></tr>
                  </table>
                </td>
              </tr>
            </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border-spacing: 0;">
        <tr>
          <td height="24" style="font-size: 1px; line-height: 1px; height: 24px;">&nbsp;</td>
        </tr>
      </table>
        <!--[if (gte mso 9)|(IE)]>
            </td>
          </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  // Bots often fill hidden fields that people never see.
  if (cleanText(payload.website, 100)) {
    return Response.json({ ok: true });
  }

  const kind = payload.kind as InquiryKind;
  const name = cleanText(payload.name, 120);
  const email = cleanText(payload.email, 254);
  const telephone = cleanText(payload.telephone, 50);
  const childAge = cleanText(payload.childAge, 50);
  const preferredDate = cleanText(payload.preferredDate, 30);
  const preferredTime = cleanText(payload.preferredTime, 30);
  const enquiryType = cleanText(payload.enquiryType, 80);
  const message = cleanText(payload.message, 5000);

  const isTour = kind === "tour";
  const isContact = kind === "contact";

  if (
    (!isTour && !isContact) ||
    !name ||
    !emailPattern.test(email) ||
    (isContact && !message) ||
    (isTour && (!childAge || !preferredDate || !preferredTime))
  ) {
    return Response.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  const recipients = [
    process.env.INTERNAL_CONTACT_EMAIL,
    process.env.SECONDARY_CONTACT_EMAIL,
  ]
    .map((recipient) => recipient?.trim())
    .filter((recipient): recipient is string => Boolean(recipient))
    .filter((recipient, index, all) => all.indexOf(recipient) === index);

  if (!apiKey || !from || recipients.length === 0) {
    console.error("Inquiry email configuration is incomplete.");
    return Response.json(
      { error: "Email is temporarily unavailable. Please try again later." },
      { status: 500 },
    );
  }

  const details = isTour
    ? [
        ["Child's age", childAge],
        ["Preferred date", preferredDate],
        ["Preferred time", preferredTime],
        ["Message", message],
      ]
    : [
        ["Enquiry type", enquiryType || "General enquiry"],
        ["Message", message],
      ];

  const allDetails = [
    ["Name", name],
    ["Email", email],
    ["Telephone", telephone],
    ...details,
  ].filter((detail): detail is [string, string] => Boolean(detail[1]));

  const subject = isTour
    ? `New tour request from ${name}`
    : `New website enquiry from ${name}`;
  const heading = isTour ? "New tour request" : "New website enquiry";
  const text = allDetails
    .map(([label, value]) => `${label}:\n${value}`)
    .join("\n\n");
  const html = `
    <div style="font-family: Arial, sans-serif; color: #23382d; line-height: 1.6;">
      <h1 style="font-size: 24px; font-weight: 500;">${heading}</h1>
      ${allDetails
        .map(
          ([label, value]) => `
            <p>
              <strong>${escapeHtml(label)}</strong><br />
              ${escapeHtml(value).replace(/\n/g, "<br />")}
            </p>
          `,
        )
        .join("")}
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const internalEmail = await resend.emails.send({
      from,
      to: recipients,
      replyTo: email,
      subject,
      text,
      html,
    });

    if (internalEmail.error) {
      console.error("Resend rejected an inquiry email:", internalEmail.error);
      return Response.json(
        { error: "We couldn't send your message. Please try again." },
        { status: 502 },
      );
    }

    if (isTour) {
      const firstName = getFirstName(name);
      const confirmationEmail = await resend.emails.send({
        from,
        to: email,
        subject: "Annabel's Early Years | Booking Confirmation",
        text: getBookingConfirmationText(firstName),
        html: getBookingConfirmationHtml(firstName),
      });

      if (confirmationEmail.error) {
        console.error(
          "Resend rejected a booking confirmation email:",
          confirmationEmail.error,
        );
        return Response.json(
          { error: "We couldn't send your booking confirmation. Please try again." },
          { status: 502 },
        );
      }
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to send inquiry email:", error);
    return Response.json(
      { error: "We couldn't send your message. Please try again." },
      { status: 500 },
    );
  }
}
