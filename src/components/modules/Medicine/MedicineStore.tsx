"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Pill, ShieldCheck, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getMedicines,
  placeMedicineOrder,
} from "@/services/medicine/medicine.service";
import MedicineCatalogSelect from "./MedicineCatalogSelect";
import type {
  IMedicineCatalogOption,
  IMedicineListMeta,
  IMedicineListResult,
} from "@/types/medicine.interface";

type Medicine = IMedicineListResult["data"][number];
type MedicineFilters = {
  category: string;
  genericName: string;
  brand: string;
  manufacturer: string;
  dosageForm: string;
};

type CartLine = { medicine: Medicine; quantity: number };

const formatPrice = (price: number | string) =>
  `৳${Number(price).toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;

export default function MedicineStore({
  medicines,
  meta,
  catalogOptions,
  role,
}: {
  medicines: Medicine[];
  meta: IMedicineListMeta;
  catalogOptions: IMedicineCatalogOption[];
  role?: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [filters, setFilters] = useState<MedicineFilters>({
    category: "",
    genericName: "",
    brand: "",
    manufacturer: "",
    dosageForm: "",
  });
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [prescription, setPrescription] = useState("");
  const [inStock, setInStock] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(meta.page);
  const [currentMedicines, setCurrentMedicines] = useState(medicines);
  const [currentMeta, setCurrentMeta] = useState(meta);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const requiresPrescription = cart.some(
    (line) => line.medicine.requiresPrescription,
  );
  const total = cart.reduce(
    (sum, line) => sum + Number(line.medicine.price) * line.quantity,
    0,
  );
  const canOrder = role === "PATIENT";

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(meta.limit),
        sortBy,
        sortOrder,
      });
      if (search.trim()) params.set("search", search.trim());
      if (name.trim()) params.set("name", name.trim());
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (prescription) params.set("prescription", prescription);
      if (inStock) params.set("inStock", inStock);

      setLoading(true);
      const result = await getMedicines(params.toString());
      if (cancelled) return;
      if (result.success && result.data) {
        setCurrentMedicines(result.data.data);
        setCurrentMeta(result.data.meta);
      } else {
        setError(result.message || "Unable to apply medicine filters.");
      }
      setLoading(false);
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    filters,
    inStock,
    maxPrice,
    meta.limit,
    minPrice,
    name,
    page,
    prescription,
    search,
    sortBy,
    sortOrder,
  ]);

  const updateFilter = (key: keyof MedicineFilters, value: string) => {
    setPage(1);
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const addToCart = (medicine: Medicine) => {
    setCart((current) => {
      const existing = current.find((line) => line.medicine.id === medicine.id);
      if (existing) {
        return current.map((line) =>
          line.medicine.id === medicine.id
            ? { ...line, quantity: Math.min(line.quantity + 1, medicine.stock) }
            : line,
        );
      }
      return [...current, { medicine, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart((current) =>
      current
        .map((line) => (line.medicine.id === id ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    );
  };

  const submitOrder = async (formData: FormData) => {
    setBusy(true);
    setError("");
    setMessage("");
    formData.set(
      "items",
      JSON.stringify(
        cart.map(({ medicine, quantity }) => ({
          medicineId: medicine.id,
          quantity,
        })),
      ),
    );
    const result = await placeMedicineOrder(formData);
    setBusy(false);
    if (!result.success) {
      setError(result.message || "Your order could not be submitted.");
      return;
    }
    setMessage(
      "Order submitted. The pharmacy will review it before processing.",
    );
    setCart([]);
    setCheckoutOpen(false);
    router.refresh();
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-linear-to-r from-emerald-950 via-emerald-900 to-teal-800 px-6 py-10 text-white md:px-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-4">
            <Badge className="border-white/30 bg-white/10 text-white">
              WellSpace Pharmacy
            </Badge>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
              Everyday care, delivered to your door.
            </h1>
            <p className="max-w-xl text-sm text-emerald-50/90 md:text-base">
              Browse trusted health essentials and prescription medicines. Every
              order is reviewed by our pharmacy team.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-sm text-emerald-50">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4" /> Verified products
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="size-4" /> Nationwide delivery
              </span>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="flex size-48 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
              <div className="flex size-32 items-center justify-center rounded-full bg-white text-emerald-800 shadow-xl">
                <Pill className="size-16" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <section className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative sm:col-span-2 xl:col-span-2">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => {
                  setPage(1);
                  setSearch(event.target.value);
                }}
                placeholder="Search medicines, brands, or ingredients"
                className="h-11 pl-10"
              />
            </div>
            <Input
              value={name}
              onChange={(event) => {
                setPage(1);
                setName(event.target.value);
              }}
              placeholder="Medicine name"
              className="h-11"
            />
            {(
              [
                ["category", "CATEGORY", "Category"],
                ["genericName", "GENERIC_NAME", "Generic name"],
                ["brand", "BRAND", "Brand"],
                ["manufacturer", "MANUFACTURER", "Manufacturer"],
                ["dosageForm", "DOSAGE_FORM", "Dosage form"],
              ] as const
            ).map(([field, type, label]) => (
              <MedicineCatalogSelect
                key={field}
                id={`medicine-filter-${field}`}
                type={type}
                options={catalogOptions}
                value={filters[field]}
                placeholder={`All ${label.toLowerCase()}`}
                onChange={(value) => updateFilter(field, value)}
              />
            ))}
            <Input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => {
                setPage(1);
                setMinPrice(event.target.value);
              }}
              placeholder="Minimum price"
              className="h-11"
            />
            <Input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => {
                setPage(1);
                setMaxPrice(event.target.value);
              }}
              placeholder="Maximum price"
              className="h-11"
            />
            <select
              value={prescription}
              onChange={(event) => {
                setPage(1);
                setPrescription(event.target.value);
              }}
              className="h-11 rounded-xl border border-input bg-background px-3 text-sm"
              aria-label="Prescription requirement"
            >
              <option value="">All prescription types</option>
              <option value="true">Prescription required</option>
              <option value="false">No prescription required</option>
            </select>
            <select
              value={inStock}
              onChange={(event) => {
                setPage(1);
                setInStock(event.target.value);
              }}
              className="h-11 rounded-xl border border-input bg-background px-3 text-sm"
              aria-label="Stock availability"
            >
              <option value="">All stock states</option>
              <option value="true">In stock</option>
              <option value="false">Out of stock</option>
            </select>
            <select
              value={`${sortBy}:${sortOrder}`}
              onChange={(event) => {
                const [field, order] = event.target.value.split(":");
                setSortBy(field);
                setSortOrder(order);
                setPage(1);
              }}
              className="h-11 rounded-xl border border-input bg-background px-3 text-sm"
              aria-label="Sort medicines"
            >
              <option value="name:asc">Name: A to Z</option>
              <option value="name:desc">Name: Z to A</option>
              <option value="price:asc">Price: low to high</option>
              <option value="price:desc">Price: high to low</option>
              <option value="createdAt:desc">Newest first</option>
            </select>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {loading && (
            <p role="status" className="text-sm text-muted-foreground">
              Updating results…
            </p>
          )}
          {currentMedicines.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {currentMedicines.map((medicine) => (
                <Card
                  key={medicine.id}
                  className="overflow-hidden transition-shadow hover:shadow-md"
                >
                  <div className="flex h-40 items-center justify-center bg-emerald-50 p-4 dark:bg-emerald-950/30">
                    {medicine.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={medicine.imageUrl}
                        alt={medicine.name}
                        className="h-full max-w-full object-contain"
                      />
                    ) : (
                      <Pill className="size-16 text-emerald-700/70" />
                    )}
                  </div>
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-semibold leading-tight">
                          {medicine.name}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {medicine.genericName} · {medicine.strength}
                        </p>
                      </div>
                      {medicine.requiresPrescription && (
                        <Badge variant="outline">Rx</Badge>
                      )}
                    </div>
                    <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
                      {medicine.description}
                    </p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-lg font-bold text-emerald-800 dark:text-emerald-300">
                          {formatPrice(medicine.price)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {medicine.stock > 0
                            ? `${medicine.stock} in stock`
                            : "Out of stock"}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        disabled={!canOrder || medicine.stock < 1}
                        onClick={() => addToCart(medicine)}
                        className="gap-1.5 bg-emerald-800 hover:bg-emerald-900"
                      >
                        <ShoppingBag className="size-4" /> Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
              {loading
                ? "Loading medicines…"
                : currentMeta.total
                  ? "No medicines match your filters."
                  : "The shop is preparing its catalog. Please check back soon."}
            </div>
          )}
          {currentMeta.totalPages > 1 && (
            <div className="flex items-center justify-between border-t pt-4">
              <p className="text-sm text-muted-foreground">
                Page {currentMeta.page} of {currentMeta.totalPages} ·{" "}
                {currentMeta.total} medicines
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={page >= currentMeta.totalPages || loading}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
          {!canOrder && (
            <p className="text-sm text-muted-foreground">
              Sign in with a patient account to add items to your cart and place
              an order.
            </p>
          )}
        </section>

        <aside className="h-fit rounded-2xl border bg-card p-5 lg:sticky lg:top-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your basket</h2>
            <Badge variant="secondary">
              {cart.reduce((sum, line) => sum + line.quantity, 0)} items
            </Badge>
          </div>
          <div className="mt-4 space-y-4">
            {cart.length ? (
              cart.map(({ medicine, quantity }) => (
                <div
                  key={medicine.id}
                  className="flex items-center justify-between gap-3 border-b pb-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {medicine.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatPrice(medicine.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-7"
                      onClick={() => updateQuantity(medicine.id, quantity - 1)}
                      aria-label={`Remove one ${medicine.name}`}
                    >
                      −
                    </Button>
                    <span className="w-5 text-center text-sm">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-7"
                      disabled={quantity >= medicine.stock}
                      onClick={() => updateQuantity(medicine.id, quantity + 1)}
                      aria-label={`Add one ${medicine.name}`}
                    >
                      +
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-sm text-muted-foreground">
                Your basket is empty.
              </p>
            )}
          </div>
          <div className="mt-4 flex justify-between border-t pt-4 font-semibold">
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </div>
          {requiresPrescription && (
            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              A valid prescription is required for at least one item in this
              basket.
            </p>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="mt-3 text-sm text-emerald-700">
              {message}
            </p>
          )}
          {checkoutOpen && (
            <form action={submitOrder} className="mt-4 space-y-3">
              <Input
                name="contactNumber"
                required
                minLength={7}
                placeholder="Contact number"
              />
              <textarea
                name="deliveryAddress"
                required
                minLength={10}
                maxLength={500}
                placeholder="Full delivery address in Bangladesh"
                className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
              <Select name="paymentMethod" defaultValue="CASH_ON_DELIVERY">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CASH_ON_DELIVERY">
                    Cash on delivery
                  </SelectItem>
                  <SelectItem value="STRIPE">
                    Card payment (after approval)
                  </SelectItem>
                </SelectContent>
              </Select>
              {requiresPrescription && (
                <label className="block space-y-1 text-sm">
                  <span>Prescription document (PDF or image, max 5 MB)</span>
                  <Input
                    name="prescription"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    required
                  />
                </label>
              )}
              <Button
                className="w-full bg-emerald-800 hover:bg-emerald-900"
                disabled={busy}
              >
                {busy ? "Submitting..." : "Place order"}
              </Button>
            </form>
          )}
          {!checkoutOpen && (
            <Button
              className="mt-4 w-full bg-emerald-800 hover:bg-emerald-900"
              disabled={!canOrder || !cart.length}
              onClick={() => setCheckoutOpen(true)}
            >
              Continue to checkout
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}
