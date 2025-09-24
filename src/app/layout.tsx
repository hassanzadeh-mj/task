
import "../shared/styles/globals.css";
import { ReactNode } from "react";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import QueryProvider from "@/lib/providers/query-provider";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir={'rtl'} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <QueryProvider>
          <MantineProvider theme={theme}>
            {children}
          </MantineProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
