import ShopInventory from "@/components/modules/Medicine/ShopInventory";
import { getUserInfo } from "@/services/auth/getUserInfo";
import {
  getMedicineCatalogOptions,
  getShopMedicines,
} from "@/services/medicine/medicine.service";

export const dynamic = "force-dynamic";

export default async function ShopMedicinesPage() {
  const [result, user, catalogResult] = await Promise.all([
    getShopMedicines(),
    getUserInfo(),
    getMedicineCatalogOptions(),
  ]);
  if (!result.success || !Array.isArray(result.data)) {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 text-sm">
        {result.message || "Unable to load medicine inventory."}
      </p>
    );
  }
  if (!catalogResult.success || !Array.isArray(catalogResult.data)) {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 text-sm">
        {catalogResult.message || "Unable to load medicine options."}
      </p>
    );
  }
  return (
    <ShopInventory
      medicines={result.data}
      manager={user?.role === "SHOP_MANAGER"}
      catalogOptions={catalogResult.data}
    />
  );
}
