import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/shared/ui/AppShell/AppShell";
import { ThemeProvider } from "@/shared/theme/ThemeProvider";
import { themeInitScript } from "@/shared/theme/theme";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Кабинет покупателя",
  title: {
    default: "Кабинет покупателя",
    template: "%s · Кабинет покупателя",
  },
  description:
    "Заявка покупателя: статус обработки, подобранные товары, предварительный итог и учебный счёт.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Заявка №853933 · Кабинет покупателя",
    description:
      "Статус обработки заявки, подобранные товары, предварительный итог и учебный счёт.",
    locale: "ru_RU",
    type: "website",
    siteName: "Кабинет покупателя",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#12181f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
