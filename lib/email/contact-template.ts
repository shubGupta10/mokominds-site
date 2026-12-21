import type { ContactFormValues } from "@/lib/contact";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildContactEmailHtml(values: ContactFormValues): string {
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "Not provided"],
    ["School / Learning Centre", values.organization || "Not provided"],
    ["Area of Interest", values.interest],
  ];

  const tableRows = rows
    .map(([label, value]) => {
      const content =
        label === "Email"
          ? `<a href="mailto:${escapeHtml(value)}" style="color:#4f6f64;text-decoration:none;">${escapeHtml(value)}</a>`
          : escapeHtml(value);

      return `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #efe2c8;vertical-align:top;">
            <div style="font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#8b7a67;">${escapeHtml(label)}</div>
            <div style="margin-top:4px;font-size:15px;line-height:1.5;color:#4f3d2a;word-break:break-word;">${content}</div>
          </td>
        </tr>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light only">
    <meta name="supported-color-schemes" content="light only">
  </head>
  <body style="margin:0;padding:0;background-color:#fdf5e8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#4f3d2a;">
    <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
      <p style="margin:0 0 24px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#4f6f64;">Moko Minds</p>
      <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;font-weight:700;color:#4f3d2a;">New Contact Inquiry</h1>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#8b7a67;">Submitted from the Moko Minds website</p>
      <table role="presentation" style="width:100%;border-collapse:collapse;">
        ${tableRows}
      </table>
      <div style="padding:20px 0 0;">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#8b7a67;">Message</p>
        <div style="font-size:15px;line-height:1.65;color:#4f3d2a;white-space:pre-wrap;word-break:break-word;">${escapeHtml(values.message)}</div>
      </div>
      <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #efe2c8;font-size:12px;line-height:1.5;color:#8b7a67;">
        Reply directly to this email to respond to ${escapeHtml(values.name)} (${escapeHtml(values.email)}).
      </p>
    </div>
  </body>
</html>`;
}

export function buildContactEmailText(values: ContactFormValues): string {
  return [
    "New Contact Inquiry — Moko Minds",
    "================================",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    `School / Learning Centre: ${values.organization || "Not provided"}`,
    `Area of Interest: ${values.interest}`,
    "",
    "Message:",
    values.message,
    "",
    `Reply directly to this email to respond to ${values.name} (${values.email}).`,
  ].join("\n");
}
