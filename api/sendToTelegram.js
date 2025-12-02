// /api/sendToTelegram.js

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const { name, phone, auto, services, page } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({ ok: false, error: "Missing required fields" });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res
        .status(500)
        .json({ ok: false, error: "Telegram env vars not set" });
    }

    const text =
      `📩 Новая заявка с сайта Up Garage\n\n` +
      `📄 Страница: ${page || "не определена"}\n` +
      `👤 Имя: ${name}\n` +
      `📱 Телефон: ${phone}\n` +
      (auto ? `🚘 Авто: ${auto}\n` : "") +
      (services ? `🛠 Услуги: ${services}\n` : "");

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const tgRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });

    const tgData = await tgRes.json();

    if (!tgRes.ok || !tgData.ok) {
      console.error("Telegram error:", tgData);
      return res
        .status(500)
        .json({ ok: false, error: "Telegram API error", details: tgData });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
}
