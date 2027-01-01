"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createMedicineCatalogOption } from "@/services/medicine/medicine.service";
import type {
  IMedicineCatalogOption,
  MedicineCatalogType,
} from "@/types/medicine.interface";

const catalogTypes: Array<{ type: MedicineCatalogType; label: string }> = [
  { type: "CATEGORY", label: "Categories" },
  { type: "GENERIC_NAME", label: "Generic names" },
  { type: "BRAND", label: "Brands" },
  { type: "MANUFACTURER", label: "Manufacturers" },
  { type: "DOSAGE_FORM", label: "Dosage forms" },
];

export default function MedicineCatalogManager({
  initialOptions,
}: {
  initialOptions: IMedicineCatalogOption[];
}) {
  const [options, setOptions] = useState(initialOptions);
  const [busy, setBusy] = useState<MedicineCatalogType | "">("");

  const saveOption = async (type: MedicineCatalogType, value: string) => {
    const result = await createMedicineCatalogOption({ type, value });
    if (!result.success || !result.data) {
      toast.error(result.message || "Unable to save this option.");
      return null;
    }

    const savedOption = result.data;
    setOptions((current) =>
      current.some((option) => option.id === savedOption.id)
        ? current
        : [...current, savedOption].sort((a, b) =>
            a.value.localeCompare(b.value),
          ),
    );
    toast.success(`${savedOption.value} is available in medicine forms.`);
    return savedOption;
  };

  const addOption = async (type: MedicineCatalogType, formData: FormData) => {
    const value = String(formData.get("value") || "").trim();
    if (!value) return;
    setBusy(type);
    const option = await saveOption(type, value);
    setBusy("");
    if (option) {
      const form = document.getElementById(
        `catalog-form-${type}`,
      ) as HTMLFormElement | null;
      form?.reset();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-700">
          Pharmacy operations
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Medicine options
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          Maintain the shared categories, generic names, brands, manufacturers
          and dosage forms used by the product forms and filters. Options are
          deduplicated without regard to letter case or repeated spaces.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {catalogTypes.map(({ type, label }) => (
          <Card key={type}>
            <CardHeader>
              <CardTitle className="text-lg">{label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form
                id={`catalog-form-${type}`}
                action={(formData) => addOption(type, formData)}
                className="flex gap-2"
              >
                <Input
                  name="value"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder={`Add a ${label.toLowerCase().replace(/ies$/i, "y").replace(/s$/i, "")}`}
                />
                <Button disabled={busy === type}>
                  {busy === type ? "Saving…" : "Add"}
                </Button>
              </form>
              <div className="max-h-64 space-y-1 overflow-y-auto rounded-lg border p-3">
                {options
                  .filter((option) => option.type === type)
                  .map((option) => (
                    <p
                      key={option.id}
                      className="rounded px-2 py-1 text-sm hover:bg-muted"
                    >
                      {option.value}
                    </p>
                  ))}
                {!options.some((option) => option.type === type) && (
                  <p className="text-sm text-muted-foreground">
                    No options yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
