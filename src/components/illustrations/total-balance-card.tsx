import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Circle } from "../ui/circle";
import { VerticalBar } from "../ui/vertical-bar";

export default function TotalBalanceCard() {
  return (
    <div className="p-2 w-fit bg-gray-200 rounded-2xl border m-0">
      <Card className="flex flex-col">
        <CardHeader className="space-y-2">
          <div className="flex gap-2 lg:gap-4">
            <Circle className="bg-blue-500" height={18} width={18} />
            <Circle className="bg-blue-500/50" height={18} width={18} />
            <Circle className="bg-blue-500/25" height={18} width={18} />
          </div>
          <CardTitle>
            <h3 className="font-medium text-sm">Total Balance</h3>
            <p className="text-3xl font-medium">$ 4367.01</p>
          </CardTitle>
        </CardHeader>
        <hr className="-my-3" />
        <CardContent>
          <div className="flex space-x-4 items-center">
            <Circle height={48} width={48} />
            <div className="text-xs">
              <h4 className="font-lg font-semibold text-lg">Alex Biswas</h4>
              <h5 className="opacity-50 font-medium">
                UI/UX & Frontend Developer
              </h5>
            </div>
          </div>
        </CardContent>
        <hr className="-my-3" />
        <CardFooter className="flex flex-col items-start gap-1">
          <h3 className="font-medium">Weekly Spend</h3>
          <div className="h-24 w-full py-2 flex gap-2 items-end">
            <VerticalBar className="bg-blue-500/80" />
            <VerticalBar height={64} className="bg-blue-500" />
            <VerticalBar height={36} className="bg-blue-500/40" />
            <VerticalBar height={45} className="bg-blue-500/60" />
            <VerticalBar height={54} className="bg-blue-500/80" />
            <VerticalBar height={42} className="bg-blue-500/55" />
            <VerticalBar height={78} className="bg-blue-600" />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
