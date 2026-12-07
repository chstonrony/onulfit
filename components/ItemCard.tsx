import type { ClothingItem } from "@/lib/types";
import { getColorHex, getLineColorHex } from "@/lib/colors";
import GarmentArt from "./GarmentArt";

const labels: Record<string, string> = { top: "상의", bottom: "하의", outer: "아우터", shoes: "신발", accessory: "액세서리" };

export default function ItemCard({ category, item, animationIndex = 0 }: { category: string; item: ClothingItem; animationIndex?: number }) {
  return <article className="card-enter rounded-xl border p-4" style={{ borderColor: "var(--t-bdr)", animationDelay: animationIndex * 80 + "ms" }}>
    <div className="flex items-center gap-3">
      <GarmentArt category={category} text={item.name} hex={getColorHex(item.color)} lineHex={getLineColorHex(item.color)} size={68} />
      <div><small>{labels[category]}</small><h3 className="font-bold">{item.name}</h3><p>{item.color}</p></div>
    </div><p className="mt-2 text-sm">{item.description}</p>
  </article>;
}
