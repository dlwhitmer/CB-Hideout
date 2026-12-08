import { InsertMagicSingle } from "../../../../../lib/db/schema";
import StatRow from "../../../StatRow";
import ManaSymbols from "./ManaSymbols";
import Link from "next/link";

type Props = {
  product: InsertMagicSingle;
  showBack: boolean;
};

export default function MagicSingleHeader({ product, showBack }: Props) {
  const name = showBack ? product.backName : product.frontName;
  const manaCost = showBack ? product.backManaCost : product.frontManaCost;
  const typeLine = showBack ? product.backTypeLine : product.frontTypeLine;
  const settype = product.setType;
  const colors = showBack ? product.backColors : product.frontColors;

  const formatColors = (colors: string | null) => {
    const colorNames: Record<string, string> = {
      W: "White",
      U: "Blue",
      B: "Black",
      R: "Red",
      G: "Green",
    };

    return colors
      ? (JSON.parse(colors) as string[])
          .map((color) => colorNames[color] ?? color)
          .join(", ")
      : "";
  };

  return (
    <section className="pb-3">
      <div className="stat-cat">
        <Link
        href={"/magic/singles"}
        className="text-white p-2 border mb-5"
        >
          Add To Wish List
       </Link>
        <span>
          <h2 className="stat-h2  bg-[#58508d]">Card Name</h2>
        </span>
        <span>
          <p className="card-name">{name}</p>
        </span>
      </div>
      <div className="stat-rows">
        <StatRow
          label="Mana Cost"
          value={<ManaSymbols manaCost={manaCost ?? ""} />}
        />
        <StatRow label="Type Line" value={typeLine} />
        <StatRow label="Colors" value={formatColors(colors)} />

        <StatRow
          label="Color Identity"
          value={formatColors(product.colorIdentity)}
        />
        <StatRow label="Set Type" value={settype} />
      </div>
    </section>
  );
}
