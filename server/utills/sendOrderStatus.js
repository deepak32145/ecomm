import { createTransport } from "nodemailer";

const STATUS_META = {
  pending: {
    label: "Order Received",
    color: "#f59e0b",
    bg: "#fffbeb",
    icon: "🕐",
    message: "Your order has been received and is awaiting confirmation.",
  },
  processing: {
    label: "Processing",
    color: "#3b82f6",
    bg: "#eff6ff",
    icon: "⚙️",
    message: "Great news! Your order is being prepared and packed.",
  },
  shipped: {
    label: "Shipped",
    color: "#8b5cf6",
    bg: "#f5f3ff",
    icon: "🚚",
    message: "Your order is on its way! Expect delivery soon.",
  },
  delivered: {
    label: "Delivered",
    color: "#10b981",
    bg: "#ecfdf5",
    icon: "✅",
    message: "Your order has been delivered successfully. Enjoy your purchase!",
  },
  cancelled: {
    label: "Cancelled",
    color: "#ef4444",
    bg: "#fef2f2",
    icon: "❌",
    message: "Your order has been cancelled. Contact us if you have any questions.",
  },
};

const sendOrderStatusEmail = async ({ email, order, status }) => {
  const meta = STATUS_META[status] || {
    label: status,
    color: "#6b7280",
    bg: "#f9fafb",
    icon: "📦",
    message: `Your order status has been updated to ${status}.`,
  };

  const shortId = order._id.toString().slice(-8).toUpperCase();

  const itemsHtml = order.products
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #f3f4f6;">
          <span style="font-size:14px;color:#374151;">${item.title}</span>
        </td>
        <td style="padding:8px 0;border-bottom:1px solid #f3f4f6;text-align:center;">
          <span style="font-size:14px;color:#6b7280;">×${item.qty}</span>
        </td>
        <td style="padding:8px 0;border-bottom:1px solid #f3f4f6;text-align:right;">
          <span style="font-size:14px;font-weight:600;color:#111827;">₹${(item.qty * item.price).toFixed(2)}</span>
        </td>
      </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Update</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f4f6;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);max-width:600px;">

          <!-- Header -->
          <tr>
            <td style="background:#1e1b4b;padding:24px 32px;text-align:center;">
              <p style="margin:0;font-size:22px;font-weight:700;color:#a5b4fc;letter-spacing:-0.5px;">ShopNow</p>
              <p style="margin:6px 0 0;font-size:13px;color:#c7d2fe;">Order Status Update</p>
            </td>
          </tr>

          <!-- Status Badge -->
          <tr>
            <td style="padding:32px 32px 0;text-align:center;">
              <div style="display:inline-block;background:${meta.bg};border:2px solid ${meta.color};border-radius:50px;padding:10px 28px;">
                <span style="font-size:20px;">${meta.icon}</span>
                <span style="font-size:16px;font-weight:700;color:${meta.color};margin-left:8px;">${meta.label}</span>
              </div>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:20px 32px 0;text-align:center;">
              <p style="margin:0;font-size:15px;color:#374151;line-height:1.6;">${meta.message}</p>
            </td>
          </tr>

          <!-- Order ID -->
          <tr>
            <td style="padding:24px 32px 0;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;border-radius:8px;padding:16px;">
                <tr>
                  <td>
                    <p style="margin:0;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Order ID</p>
                    <p style="margin:4px 0 0;font-size:16px;font-weight:700;color:#111827;font-family:monospace;">#${shortId}</p>
                  </td>
                  <td align="right">
                    <p style="margin:0;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Payment</p>
                    <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#374151;">${order.paymentMethod}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Items -->
          <tr>
            <td style="padding:24px 32px 0;">
              <p style="margin:0 0 12px;font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Order Items</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsHtml}
                <tr>
                  <td colspan="2" style="padding:12px 0 0;font-size:15px;font-weight:700;color:#111827;">Total</td>
                  <td style="padding:12px 0 0;text-align:right;font-size:16px;font-weight:700;color:#4f46e5;">₹${order.totalAmount.toFixed(2)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Address -->
          <tr>
            <td style="padding:20px 32px 0;">
              <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Delivery Address</p>
              <p style="margin:0;font-size:14px;color:#374151;line-height:1.5;">${order.address}</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:32px;text-align:center;border-top:1px solid #f3f4f6;margin-top:24px;">
              <p style="margin:0;font-size:13px;color:#9ca3af;">
                If you have any questions about your order, reply to this email.
              </p>
              <p style="margin:8px 0 0;font-size:12px;color:#d1d5db;">© 2026 ShopNow. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const transport = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    auth: {
      user: process.env.GMAIL,
      pass: process.env.GMAIL_PWD,
    },
  });

  await transport.sendMail({
    from: `"ShopNow" <${process.env.GMAIL}>`,
    to: email,
    subject: `${meta.icon} Order #${shortId} — ${meta.label}`,
    html,
  });
};

export default sendOrderStatusEmail;
