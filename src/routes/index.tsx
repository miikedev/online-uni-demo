import Hero from "~/components/home/Hero";
import Mission from "~/components/home/Mission";
import Stats from "~/components/home/Stats";
import AdmissionSection from "~/components/home/AdmissionSection";
import HistorySection from "~/components/home/HistorySection";
import NewsSection from "~/components/home/NewsSection";
import CollabSection from "~/components/home/CollabSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <Stats />
      <AdmissionSection />
      <HistorySection />
      <NewsSection />
      <CollabSection />
    </>
  );
}
