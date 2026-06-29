"use client";

import { useState, useSyncExternalStore } from "react";
import CreatableSelect from "react-select/creatable";
import type { StylesConfig } from "react-select";
import type {
  IMedicineCatalogOption,
  MedicineCatalogType,
} from "@/types/medicine.interface";

type SelectOption = { value: string; label: string };

const customStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "var(--background)",
    borderColor: state.isFocused ? "var(--primary)" : "var(--input)",
    boxShadow: state.isFocused ? "0 0 0 2px var(--ring)" : "none",
    borderRadius: "0.75rem",
    minHeight: "2.5rem",
    fontSize: "0.875rem",
    "&:hover": { borderColor: "var(--primary)" },
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "var(--popover)",
    borderRadius: "0.75rem",
    zIndex: 9999,
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "var(--accent)" : "transparent",
    color: state.isFocused ? "var(--accent-foreground)" : "var(--foreground)",
    fontSize: "0.875rem",
  }),
  input: (base) => ({ ...base, color: "var(--foreground)" }),
  placeholder: (base) => ({ ...base, color: "var(--muted-foreground)" }),
  singleValue: (base) => ({ ...base, color: "var(--foreground)" }),
};

export default function MedicineCatalogSelect({
  id,
  type,
  options,
  value,
  placeholder,
  onChange,
  onCreate,
}: {
  id: string;
  type: MedicineCatalogType;
  options: IMedicineCatalogOption[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onCreate?: (
    type: MedicineCatalogType,
    value: string,
  ) => Promise<IMedicineCatalogOption | null>;
}) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [creating, setCreating] = useState(false);
  const selectOptions = options
    .filter((option) => option.type === type)
    .map((option) => ({ value: option.value, label: option.value }));

  const createOption = async (input: string) => {
    if (!onCreate || creating) return;
    setCreating(true);
    try {
      const option = await onCreate(type, input);
      if (option) onChange(option.value);
    } finally {
      setCreating(false);
    }
  };

  if (!mounted) {
    return (
      <>
        <input type="hidden" name={id} value={value} />
        <div className="h-10 rounded-xl border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
          {placeholder}
        </div>
      </>
    );
  }

  return (
    <>
      <input type="hidden" name={id} value={value} />
      <CreatableSelect
        instanceId={id}
        inputId={id}
        value={selectOptions.find((option) => option.value === value) ?? null}
        options={selectOptions}
        onChange={(option) => onChange(option?.value || "")}
        onCreateOption={(input) => void createOption(input)}
        formatCreateLabel={(input) => `+ Add "${input}"`}
        isValidNewOption={onCreate ? undefined : () => false}
        isLoading={creating}
        isClearable
        placeholder={placeholder}
        styles={customStyles}
        className="min-w-0 text-sm"
        classNamePrefix="medicine-catalog"
        aria-label={placeholder}
      />
    </>
  );
}
