import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useProfile } from "../App";
import { useLang } from "../contexts/LanguageContext";
import {
  CURRENCY_ICONS,
  SHOP_ITEMS,
  getItemsByCategory,
} from "../utils/shopData";
import type { ShopCategory, ShopItem } from "../utils/shopData";

const CATEGORIES: {
  id: ShopCategory;
  label: string;
  emoji: string;
  color: string;
}[] = [
  {
    id: "outfits",
    label: "Outfits",
    emoji: "👗",
    color: "bg-[oklch(0.65_0.22_340)]",
  },
  { id: "hats", label: "Hats", emoji: "🎩", color: "bg-[oklch(0.83_0.16_85)]" },
  {
    id: "pets",
    label: "Pets",
    emoji: "🐾",
    color: "bg-[oklch(0.65_0.18_135)]",
  },
  {
    id: "backgrounds",
    label: "Bgs",
    emoji: "🌄",
    color: "bg-[oklch(0.72_0.12_198)]",
  },
  {
    id: "accessories",
    label: "Accessories",
    emoji: "🪄",
    color: "bg-[oklch(0.58_0.22_290)]",
  },
  {
    id: "powerups",
    label: "Power-ups",
    emoji: "⚡",
    color: "bg-[oklch(0.73_0.18_55)]",
  },
];

export default function ShopTab() {
  const { profile, updateProfile } = useProfile();
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("outfits");
  const [confirmItem, setConfirmItem] = useState<ShopItem | null>(null);

  const items = getItemsByCategory(activeCategory);

  const canAfford = (item: ShopItem) => {
    return (
      (profile.currencies as Record<string, number>)[item.currency] >=
      item.price
    );
  };

  const isOwned = (item: ShopItem) => profile.inventory.includes(item.id);

  const isEquipped = (item: ShopItem) => {
    const eq = profile.equipped as Record<string, number | undefined>;
    return Object.values(eq).includes(item.id);
  };

  const handleBuy = (item: ShopItem) => {
    if (isOwned(item)) {
      // Equip it
      handleEquip(item);
      return;
    }
    if (!canAfford(item)) {
      toast.error(`Not enough ${item.currency}!`);
      return;
    }
    setConfirmItem(item);
  };

  const handleEquip = (item: ShopItem) => {
    const slotMap: Record<ShopCategory, string | null> = {
      outfits: "outfit",
      hats: "hat",
      pets: "pet",
      backgrounds: "background",
      accessories: "accessory",
      powerups: null,
    };
    const slot = slotMap[item.category];
    if (!slot) return;
    updateProfile((prev) => ({
      ...prev,
      equipped: { ...prev.equipped, [slot]: item.id },
    }));
    toast.success(`${item.emoji} ${item.name} equipped!`);
  };

  const confirmPurchase = () => {
    if (!confirmItem) return;
    updateProfile((prev) => {
      const curr = { ...prev.currencies };
      (curr as Record<string, number>)[confirmItem.currency] -=
        confirmItem.price;
      return {
        ...prev,
        currencies: curr,
        inventory: [...prev.inventory, confirmItem.id],
      };
    });
    toast.success(`${confirmItem.emoji} ${confirmItem.name} purchased!`);
    setConfirmItem(null);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Currency bar */}
      <div
        className="bg-white border-b border-border px-4 py-2 flex gap-3 overflow-x-auto"
        data-ocid="shop.currencies_bar"
      >
        {(["stars", "diamonds", "rubies", "gold", "silver"] as const).map(
          (c) => (
            <div key={c} className="flex items-center gap-1 flex-shrink-0">
              <span className="text-lg">{CURRENCY_ICONS[c]}</span>
              <span className="font-black text-sm text-foreground">
                {(profile.currencies as Record<string, number>)[c]}
              </span>
            </div>
          ),
        )}
      </div>

      {/* Category tabs */}
      <div
        className="flex overflow-x-auto gap-2 px-3 py-2 bg-white border-b border-border"
        data-ocid="shop.category_tabs"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            data-ocid={`shop.${cat.id}.tab`}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-black text-xs transition-all ${
              activeCategory === cat.id
                ? `${cat.color} text-white shadow-md`
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Items grid */}
      <div className="flex-1 overflow-auto p-3">
        <div className="grid grid-cols-2 gap-3" data-ocid="shop.items_list">
          <AnimatePresence mode="wait">
            {items.map((item, i) => {
              const owned = isOwned(item);
              const equipped = isEquipped(item);
              const affordable = canAfford(item);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  data-ocid={`shop.item.${i + 1}`}
                  className={`bg-white rounded-2xl border-2 p-3 flex flex-col items-center gap-2 shadow-xs transition-all ${
                    equipped
                      ? "border-emerald-400 bg-emerald-50"
                      : owned
                        ? "border-[oklch(0.72_0.12_198)]"
                        : !affordable
                          ? "opacity-60 border-border"
                          : "border-border hover:border-[oklch(0.72_0.12_198)]"
                  }`}
                >
                  <div className="text-4xl">{item.emoji}</div>
                  <div className="text-center">
                    <p className="font-black text-foreground text-sm leading-tight">
                      {item.name}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5 leading-tight line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-black">
                    {!owned && (
                      <>
                        <span>{CURRENCY_ICONS[item.currency]}</span>
                        <span>{item.price}</span>
                        {!affordable && <span className="text-xs">🔒</span>}
                      </>
                    )}
                    {owned && equipped && (
                      <span className="text-emerald-600 text-xs">
                        ✅ Equipped
                      </span>
                    )}
                    {owned && !equipped && (
                      <span className="text-[oklch(0.72_0.12_198)] text-xs">
                        ✓ Owned
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBuy(item)}
                    data-ocid={`shop.item.${i + 1}.button`}
                    className={`w-full rounded-full py-1.5 font-black text-sm transition-all active:scale-95 ${
                      equipped
                        ? "bg-emerald-100 text-emerald-700"
                        : owned
                          ? "bg-[oklch(0.72_0.12_198)] text-white"
                          : affordable
                            ? "bg-[oklch(0.83_0.16_85)] text-foreground"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                    disabled={!owned && !affordable}
                  >
                    {equipped
                      ? t.shopEquipped
                      : owned
                        ? t.shopEquip
                        : affordable
                          ? t.shopBuy
                          : t.shopNeedMore}
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Confirm dialog */}
      <Dialog
        open={!!confirmItem}
        onOpenChange={(open) => !open && setConfirmItem(null)}
      >
        <DialogContent data-ocid="shop.purchase.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Purchase</DialogTitle>
          </DialogHeader>
          {confirmItem && (
            <div className="flex flex-col items-center gap-3 py-2">
              <span className="text-6xl">{confirmItem.emoji}</span>
              <p className="font-black text-foreground text-xl">
                {confirmItem.name}
              </p>
              <p className="text-muted-foreground text-sm text-center">
                {confirmItem.description}
              </p>
              <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2">
                <span className="text-xl">
                  {CURRENCY_ICONS[confirmItem.currency]}
                </span>
                <span className="font-black">
                  {confirmItem.price} {confirmItem.currency}
                </span>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmItem(null)}
              data-ocid="shop.purchase.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmPurchase}
              data-ocid="shop.purchase.confirm_button"
              className="bg-[oklch(0.83_0.16_85)] text-foreground hover:bg-[oklch(0.78_0.16_85)]"
            >
              Buy Now!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
