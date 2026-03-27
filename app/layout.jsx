export const metadata = {
  title: "Nelson Bezerra | Imposto de Renda",
  description: "Atendimento para declaração de imposto de renda com experiência e confiança.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
