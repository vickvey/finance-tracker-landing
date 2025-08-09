import HeroSection from "@/components/sections/hero";
import TrustiesSection from "@/components/sections/trusties";
import WhyChoseUsSection from "@/components/sections/why-chose-us";
import { Container } from "@/components/ui/container";

function FillerSection() {
  return (
    <section className="py-24">
      <Container>
        <h1 className="text-5xl font-extrabold">Landing Page</h1>
        <div className="mt-6 space-y-6 max-w-xl">
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae
            deleniti modi commodi, sint perferendis doloribus suscipit...
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem dolorem
            cum consequuntur fuga, commodi minus...
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <TrustiesSection />
      <WhyChoseUsSection />
    </>
  );
}
