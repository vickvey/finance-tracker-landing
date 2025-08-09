"use client";

import { LineChart } from "@mui/x-charts";
import { Card, CardContent, CardHeader } from "../ui/card";
import { ArrowUpRight } from "lucide-react";

export default function MonthlyGraphCard() {
  return (
    <div className="p-2 w-fit max-w-sm bg-gray-200 rounded-2xl border border-black/5 m-0 overflow-hidden">
      <Card className="py-2">
        <CardHeader className="flex justify-between items-center text-sm">
          <h3 className="font-medium">Monthly Income</h3>
          <div className="border m-0 rounded-full py-1 px-2 text-xs">
            <p className="text-blue-500 flex items-center">
              <span>
                <ArrowUpRight size={20} />
              </span>{" "}
              50 %
            </p>
          </div>
        </CardHeader>
        <CardContent className="flex justify-center overflow-hidden">
          <LineChart
            xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
            series={[
              {
                data: [2, 5.5, 2, 8.5, 1.5, 5],
              },
            ]}
            height={150}
            width={250}
            className="-ml-12 -mb-4 -mt-2"
          />
        </CardContent>
      </Card>
    </div>
  );
}
