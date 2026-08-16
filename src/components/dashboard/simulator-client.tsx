"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, ArrowDown } from "lucide-react";

export function SimulatorClient({ factors }: { factors: any[] }) {
  const transportFactors = factors.filter(f => f.category === "Transportation");
  
  const [currentAction, setCurrentAction] = useState(transportFactors[0]?.activity || "");
  const [altAction, setAltAction] = useState(transportFactors[transportFactors.length - 1]?.activity || "");
  const [amount, setAmount] = useState(10);

  const currentFactor = transportFactors.find(f => f.activity === currentAction);
  const altFactor = transportFactors.find(f => f.activity === altAction);

  const currentImpact = currentFactor ? currentFactor.factor * amount : 0;
  const altImpact = altFactor ? altFactor.factor * amount : 0;
  const difference = currentImpact - altImpact;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compare Scenarios</CardTitle>
        <CardDescription>See how changing your habits can lower your emissions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          <div className="space-y-4">
            <h3 className="font-semibold text-center border-b pb-2">Current Habit</h3>
            <div className="space-y-2">
              <Label>Transport Mode</Label>
              <Select value={currentAction} onValueChange={setCurrentAction}>
                <SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger>
                <SelectContent>
                  {transportFactors.map(f => (
                    <SelectItem key={f.id} value={f.activity}>{f.activity}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="hidden md:flex justify-center pt-8 text-muted-foreground">
            <ArrowRight className="h-8 w-8" />
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-center border-b pb-2">Alternative Habit</h3>
            <div className="space-y-2">
              <Label>Transport Mode</Label>
              <Select value={altAction} onValueChange={setAltAction}>
                <SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger>
                <SelectContent>
                  {transportFactors.map(f => (
                    <SelectItem key={f.id} value={f.activity}>{f.activity}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="max-w-xs mx-auto space-y-2 text-center pt-4">
          <Label>Distance per trip ({currentFactor?.unit || 'km'})</Label>
          <Input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-center text-lg"
          />
        </div>

        <div className="bg-muted/50 p-6 rounded-lg text-center mt-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Impact</p>
              <p className="text-3xl font-bold text-destructive/80">{currentImpact.toFixed(2)}</p>
              <p className="text-xs">kg CO₂e</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Alternative Impact</p>
              <p className="text-3xl font-bold text-primary">{altImpact.toFixed(2)}</p>
              <p className="text-xs">kg CO₂e</p>
            </div>
          </div>
          
          <div className="pt-6 border-t border-border mt-4">
            {difference > 0 ? (
              <div className="text-green-600 dark:text-green-400">
                <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-1">
                  <ArrowDown className="h-6 w-6" />
                  {difference.toFixed(2)} kg CO₂e saved
                </div>
                <p className="text-sm">That's {((difference / currentImpact) * 100).toFixed(0)}% less emissions!</p>
              </div>
            ) : difference < 0 ? (
              <div className="text-destructive">
                <p className="text-xl font-bold">+{Math.abs(difference).toFixed(2)} kg CO₂e increased</p>
              </div>
            ) : (
              <p className="text-muted-foreground font-medium">No difference in emissions.</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
