import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-20">
        <div className="mx-auto max-w-7xl px-6 py-8">
          {/* Landing page content will go here */}
        </div>
      </main>
      <Footer />
    </div>
  );
}
