import type { PageForgeStarter } from "../../catalog/templates/templates";
import { StarterPreview } from "./StarterPreview";

// A fanned row above the steps; on wide screens two move beside the heading.
const places = [
  "-mr-sm -rotate-6 xl:absolute xl:left-0 xl:top-md xl:mr-0 xl:h-32 xl:w-40",
  "z-10 xl:absolute xl:right-0 xl:top-md xl:h-32 xl:w-40 xl:rotate-6",
  // The third one only fills the row: beside the heading, one on each side is balanced.
  "-ml-sm rotate-6 xl:hidden",
];

/** Small tilted pictures of real designs. Decoration only: the cards below name them. */
export function HeroPictures({ starters }: { starters: readonly PageForgeStarter[] }) {
  return (
    <div aria-hidden="true" className="flex justify-center xl:contents">
      {starters.slice(0, places.length).map((starter, index) => (
        <div
          className={`pointer-events-none h-24 w-28 overflow-hidden rounded-lg shadow-md sm:w-32 ${places[index]}`}
          key={starter.id}
        >
          <StarterPreview starter={starter} />
        </div>
      ))}
    </div>
  );
}
