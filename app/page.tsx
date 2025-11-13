import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MapContainerComponent } from "@/components/map-container";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-20">
        <MapContainerComponent />
      </main>
      <Footer />
    </div>
  );
}
