import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrendingProducts from "@/components/home/TrendingProducts";
import CategoryGrid from "@/components/home/CategoryGrid";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import InstagramFeed from "@/components/home/InstagramFeed";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrendingProducts />
          <CategoryGrid />
          <NewsletterSignup />
          <InstagramFeed />
        </main>
        <Footer />
    </div>
  );
}
