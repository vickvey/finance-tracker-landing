import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Circle } from "../ui/circle";
import { Container } from "../ui/container";

export default function WhyChoseUsSection() {
  return (
    <section className="relative border py-24 bg-white">
      <Container>
        <div className="flex flex-col gap-8">
          <div className="space-y-8">
            <WhyChoseFinancyButton />
            <Headlines />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SaveMoney />
            <SaveMoney />
          </div>
        </div>
      </Container>
    </section>
  );
}

// -------------- Components --------------

function WhyChoseFinancyButton() {
  return (
    <div className="max-w-sm">
      <Button className="px-7 text-blue-600 shadow" variant={"outline"}>
        WHY CHOOSE FINANCY ?
      </Button>
    </div>
  );
}

function Headlines() {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-4xl font-bold max-w-sm">
        Secure Your Money with Precision !
      </h3>
      <p className="max-w-sm font-medium opacity-50">
        Financial management is more than just saving; it's about securing a
        stable and sustainable future.
      </p>
    </div>
  );
}

function SaveMoney() {
  return (
    <div className="container mx-auto max-w-lg">
      <Card className="border bg-stone-100">
        <CardHeader className="flex justify-between items-start">
          <div className="max-w-sm">
            <h3 className="text-3xl font-medium max-w-xs">
              Save Your Money for Future
            </h3>
          </div>
          <Circle height={40} width={40} className="bg-blue-500">
            <ArrowUpRight className="text-white" />
          </Circle>
        </CardHeader>
        <CardContent className="bg-white mx-8 py-4 rounded-md">
          <div className="space-y-3">
            <h4 className="text-lg opacity-50 font-medium">
              Money Savings - 2024
            </h4>
            <h3 className="text-2xl font-semibold">$ 480,640.01</h3>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-gray-100 p-3 flex justify-between items-start">
              <div className="flex gap-2">
                <Circle height={50} width={50} />
                <div>
                  <h5 className="text-lg font-medium">Collage</h5>
                  <p className="text-sm opacity-50">Archived in 4 months</p>
                </div>
              </div>
              <div>
                <h5 className="font-medium text-lg">$ 82.001</h5>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
