"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitActivity } from "@/app/actions/activities";
import { useRouter } from "next/navigation";

export function ActivityForm({ category, factors }: { category: string; factors: any[] }) {
  const [subCategory, setSubCategory] = useState(factors[0]?.activity || "");
  const [value, setValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<null | number>(null);
  const router = useRouter();

  const selectedFactor = factors.find(f => f.activity === subCategory);
  const unit = selectedFactor?.unit || "unit";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subCategory || !value) return;

    setIsSubmitting(true);
    try {
      const res = await submitActivity({
        category,
        subCategory,
        value: parseFloat(value),
        unit,
      });
      setResult(res.activity.estimatedCO2e);
      setValue("");
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="type">Activity Type</Label>
        <Select value={subCategory} onValueChange={setSubCategory} required>
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            {factors.map(f => (
              <SelectItem key={f.id} value={f.activity}>{f.activity}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="value">Amount ({unit})</Label>
        <Input 
          id="value" 
          type="number" 
          step="0.01" 
          min="0.01" 
          value={value} 
          onChange={e => setValue(e.target.value)} 
          required 
          placeholder={`e.g. 15`}
        />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Log Activity"}
      </Button>

      {result !== null && (
        <div className="p-4 mt-4 bg-primary/10 border border-primary/20 rounded-md text-center">
          <p className="text-sm font-medium">Estimated Impact</p>
          <p className="text-2xl font-bold text-primary">+{result.toFixed(2)} kg CO₂e</p>
        </div>
      )}
    </form>
  );
}
