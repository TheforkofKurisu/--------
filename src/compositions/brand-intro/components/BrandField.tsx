import {BRAND_CONTENT} from "../content";
import {BRAND_FRAGMENT_VISUALS} from "../styles";
import {BRAND_FRAGMENT_STARTS} from "../timing";
import {BrandFragment} from "./BrandFragment";

type BrandFieldProps = {
  frame: number;
};

export const BrandField = ({frame}: BrandFieldProps) => {
  return (
    <>
      {BRAND_CONTENT.fragments.map((content, index) => {
        const visual = BRAND_FRAGMENT_VISUALS[index];
        const start = BRAND_FRAGMENT_STARTS[index];

        if (!visual || start === undefined) {
          return null;
        }

        return <BrandFragment key={content.id} content={content} frame={frame} start={start} visual={visual} />;
      })}
    </>
  );
};
