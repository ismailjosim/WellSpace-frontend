import MedicineCatalogManager from "@/components/modules/Medicine/MedicineCatalogManager";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getMedicineCatalogOptions } from "@/services/medicine/medicine.service";

export const dynamic = "force-dynamic";

export default async function MedicineMetadataPage() {
  const [user, result] = await Promise.all([
    getUserInfo(),
    getMedicineCatalogOptions(),
  ]);

  if (user?.role !== "SHOP_MANAGER") {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 text-sm">
        Only shop managers can manage medicine options.
      </p>
    );
  }

  if (!result.success || !Array.isArray(result.data)) {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 text-sm">
        {result.message || "Unable to load medicine options."}
      </p>
    );
  }

  return <MedicineCatalogManager initialOptions={result.data} />;
}
