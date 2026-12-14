import "./globals.scss";

export const metadata = {
  title: "Детки 🌿 весна 2026 РБ — аналитика Telegram-чата",
  description:
    "Разбор переписки Telegram-чата «Детки 🌿 весна 2026 РБ»: 85 962 сообщения, 85 участников, форматы контента и пики активности.",
};

export const viewport = {
  themeColor: "#f5f2ed",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
