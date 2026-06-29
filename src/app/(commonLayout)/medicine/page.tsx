import MedicineStore from "@/components/modules/Medicine/MedicineStore";
import { getMedicines } from "@/services/medicine/medicine.service";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getCookie } from "@/services/auth/tokenHandlers";
import { getMedicineCatalogOptions } from "@/services/medicine/medicine.service";

export const dynamic = "force-dynamic";

export default async function MedicinePage() {
  const [result, user, accessToken, catalogResult] = await Promise.all([
    getMedicines(),
    getUserInfo(),
    getCookie("accessToken"),
    getMedicineCatalogOptions(),
  ]);
  if (
    !result.success ||
    !result.data ||
    !catalogResult.success ||
    !Array.isArray(catalogResult.data)
  ) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-5 text-sm">
          {result.message ||
            catalogResult.message ||
            "Unable to load the medicine catalog."}
        </p>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <MedicineStore
        medicines={result.data.data}
        meta={result.data.meta}
        catalogOptions={catalogResult.data}
        role={accessToken ? user?.role : undefined}
      />
    </div>
  );
}
