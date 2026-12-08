"use client";

import { InsertOnePieceSingle } from "../../../../../lib/db/schema";
import OnePieceSinglesImage from "./onepiecesinglesimage";
import OnePieceSinglesHeader from "./onepiecesinglesheader";
import OnePieceSinglesStats from "./onepiecesinglesstats";
import OnePieceSinglesText from "./onepiecesinglestext";

type Props = {
  product: InsertOnePieceSingle;
};

export default function OnePieceSinglesDisplay({ product }: Props) {
  return (
    <div className="image-top">
      <div className="display-image">
        <OnePieceSinglesImage product={product} />
      </div>
      <OnePieceSinglesHeader product={product} />
      <OnePieceSinglesStats product={product}/>
      <OnePieceSinglesText product={product}/>
      <div className=" display-stats"></div>
    </div>
  );
}
