import { Card, CardContent } from "../ui/card";
import { Circle, CircleSector } from "../ui/circle";

export default function PieChartCard() {
  return (
    <div className="p-2 w-fit bg-gray-200 rounded-2xl border border-black/5 m-0">
      <Card>
        <CardContent>
          <div className="relative">
            <Circle
              height={100}
              width={100}
              className="bg-blue-100 hover:bg-blue-500 hover:cursor-pointer"
            />
            <CircleSector
              size={124}
              className="absolute hover:bg-blue-100 transition-all duration-500 -top-2 -left-3"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
