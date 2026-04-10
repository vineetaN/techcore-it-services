import { Layout } from "@/components/Layout";
import { HomePage } from "@/pages/HomePage";
import { ThemeProvider } from "next-themes";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Layout>
        <HomePage />
      </Layout>
    </ThemeProvider>
  );
}
