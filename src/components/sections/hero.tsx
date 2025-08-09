import { Play } from "lucide-react";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
import { Circle } from "../ui/circle";
import TotalBalanceCard from "../illustrations/total-balance-card";
import PieChartCard from "../illustrations/pie-chart-card";
import MonthlyGraphCard from "../illustrations/monthly-graph-card";

export default function HeroSection() {
  return (
    <section className="relative mt-14 mb-34 lg:mt-32 lg:mb-48 md:py-2">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 justify-items-center md:justify-items-start gap-8 md:gap-0">
          {/* Headlines and CTA */}
          <div className="max-w-xs md:max-w-md lg:max-w-lg">
            <div className="flex flex-col gap-8 lg:gap-6">
              <JoinWithUs />
              <Headlines />
              <CTA />
            </div>
          </div>
          <Illustrations />
        </div>
      </Container>
    </section>
  );
}

// ----------------------- Components ------------------------

function Illustrations() {
  return (
    <div className="relative w-full h-full">
      <div className="absolute z-0 hidden lg:block">
        <Circle
          height={80}
          width={80}
          className="absolute -ml-48 mt-72 bg-blue-200"
        />
        <Circle
          height={80}
          width={80}
          className="absolute -ml-28 bg-blue-100"
        />
        <Circle
          height={140}
          width={140}
          className="absolute ml-20 -mt-18 bg-blue-100"
        />
        <Circle
          height={300}
          width={300}
          className="absolute -ml-10 mt-54 bg-blue-100"
        />
        <Circle
          height={80}
          width={80}
          className="absolute mt-96 ml-96
         bg-blue-100"
        />
        <Circle
          height={280}
          width={280}
          className="absolute mt-7 ml-74
         bg-blue-100"
        />
      </div>

      {/* Foreground Content (higher z-index) */}
      <div className="py-24 lg:py-0 relative z-10 flex flex-col items-center">
        <TotalBalanceCard />
        <div className="z-20 absolute -mt-18 ml-64">
          <PieChartCard />
        </div>
        <div className="z-20 absolute -ml-64 mt-64 hidden lg:block">
          <MonthlyGraphCard />
        </div>
      </div>
    </div>
  );
}

function CTA() {
  return (
    <div className="flex">
      <Button size={"lg"} className="py-6 bg-blue-600">
        Manage Now
      </Button>

      <Button size={"lg"} variant={"ghost"} className="py-6">
        <span className="h-fit w-fit p-2 bg-violet-100 rounded-full">
          <Play className="bg-black bg-clip-text" />
        </span>
        <span>How It Works</span>
      </Button>
    </div>
  );
}

function Headlines() {
  return (
    <div className="flex flex-col gap-2 lg:gap-8">
      <h1 className="flex flex-col font-extrabold text-2xl lg:text-5xl gap-1 lg:gap-4 font-sans">
        <div>
          Easier <span className="text-blue-600">Solution</span> to
        </div>
        <div>
          Manage Your <span className="text-blue-600">Finance</span>
        </div>
      </h1>

      <p className="text-black/40 font-medium text-xl lg:text-lg">
        Discover new ways to manage your finances, invest efficient and smartly,
        and achieve your financial goals with us.
      </p>
    </div>
  );
}

function JoinWithUs() {
  return (
    <div className="max-w-sm">
      <Button className="px-7 text-blue-600 shadow" variant={"outline"}>
        JOIN WITH US !
      </Button>
    </div>
  );
}
