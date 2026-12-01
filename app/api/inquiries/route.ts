import { Resend } from "resend";
import {
  buildContactConfirmationEmail,
  buildInternalNotificationHtml,
  buildTourConfirmationEmail,
  type DetailRow,
} from "./emails";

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

function getFirstName(name: string) {
  return name.split(/\s+/).find(Boolean) || name;
}

// Turns the date input's "2026-07-17" into "Friday 17 July 2026".
function formatDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;

  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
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

  const details: DetailRow[] = isTour
    ? [
        ["Child's age", childAge],
        ["Preferred date", formatDate(preferredDate)],
        ["Preferred time", preferredTime],
        ["Message", message],
      ]
    : [
        ["Enquiry type", enquiryType || "General enquiry"],
        ["Message", message],
      ];

  const allDetails: DetailRow[] = [
    ["Name", name],
    ["Email", email],
    ["Telephone", telephone],
    ...details,
  ].filter((detail): detail is DetailRow => Boolean(detail[1]));

  const subject = isTour
    ? `New tour request from ${name}`
    : `New website enquiry from ${name}`;
  const heading = isTour ? "New tour request" : "New website enquiry";
  const text = allDetails
    .map(([label, value]) => `${label}:\n${value}`)
    .join("\n\n");
  const html = buildInternalNotificationHtml(heading, name, allDetails);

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

    // The inquiry has already reached the team, so a failed thank-you email
    // is logged rather than surfaced — retrying would duplicate the inquiry.
    const firstName = getFirstName(name);
    const confirmation = isTour
      ? buildTourConfirmationEmail(
          firstName,
          details.filter((detail) => Boolean(detail[1])),
        )
      : buildContactConfirmationEmail(
          firstName,
          details.filter((detail) => Boolean(detail[1])),
        );

    const confirmationEmail = await resend.emails.send({
      from,
      to: email,
      replyTo: recipients[0],
      subject: confirmation.subject,
      text: confirmation.text,
      html: confirmation.html,
    });

    if (confirmationEmail.error) {
      console.error(
        "Resend rejected a confirmation email:",
        confirmationEmail.error,
      );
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
