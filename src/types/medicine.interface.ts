export type MedicineCatalogType =
  | "CATEGORY"
  | "GENERIC_NAME"
  | "BRAND"
  | "MANUFACTURER"
  | "DOSAGE_FORM";

export interface IMedicineCatalogOption {
  id: string;
  type: MedicineCatalogType;
  value: string;
  normalizedValue: string;
}

export type MedicineCatalogGroups = Record<
  MedicineCatalogType,
  IMedicineCatalogOption[]
>;

export interface IMedicineListMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IMedicineListResult {
  data: Array<{
    id: string;
    name: string;
    genericName: string;
    brand: string;
    category: string;
    description: string;
    dosageForm: string;
    strength: string;
    manufacturer: string;
    price: number | string;
    stock: number;
    imageUrl?: string | null;
    requiresPrescription: boolean;
    isActive?: boolean;
  }>;
  meta: IMedicineListMeta;
}
