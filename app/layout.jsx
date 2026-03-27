import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const metadata = {
  title: "Nelson Bezerra | Imposto de Renda",
  description: "Atendimento para declaração de imposto de renda com experiência e confiança.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
