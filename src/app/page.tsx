import { Hero } from "@/components/home/Hero";
import { FeaturedPackages } from "@/components/home/FeaturedPackages";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <main className="flex-grow">
        <Hero />
        <WhyChooseUs />
        <FeaturedPackages />
        <PopularDestinations />
      </main>
    </>
  );
}
