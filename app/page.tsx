import Categories from "@/components/common/CategoriesSec";
import CookingArticles from "@/components/common/CookingArticles";
import FeaturesRecipeSection from "@/components/common/FeaturesRecipeSection";
import Footer from "@/components/common/Footer";
import GrilledChicken from "@/components/common/GrilledChicken";
import Header from "@/components/common/Header";
import HeroSec1 from "@/components/common/HeroSec1";
import MarketingSec from "@/components/common/MarketingSec";
import TrendingRecipe from "@/components/common/TrendingRecipe";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <MarketingSec />
      <HeroSec1 />
      <FeaturesRecipeSection />
      <MarketingSec />
      <GrilledChicken />
      <Categories />
      <MarketingSec/>
      <CookingArticles/>
      <MarketingSec/>
      <TrendingRecipe/>
      <MarketingSec/>
      <Footer />
    </>
  );
}
