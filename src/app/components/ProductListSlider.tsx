import { useState } from "react";
import { imgContainer4 } from "../../imports/HomepageFinal-1/svg-4towg";
import imgVector3 from "../../imports/HomepageFinal-1/eea681ddd76d0530d1cf8272e95db302b6b18f98.png";
import imgVector4 from "../../imports/HomepageFinal-1/8e05fa39f9d2b0f2491cfbd070895ad5a26f9281.png";
import imgVector7 from "../../imports/HomepageFinal-1/760dfa9d85e94a9ff84506521229eb79d6fc6e2d.png";

const CARD_WIDTH = 330;
const CARD_GAP = 24;
const CARD_STEP = CARD_WIDTH + CARD_GAP; // 354
const VISIBLE_WIDTH = 1344;
const TOTAL_TRACK = 6 * CARD_WIDTH + 5 * CARD_GAP; // 2100
const MAX_OFFSET = TOTAL_TRACK - VISIBLE_WIDTH; // 756
const MAX_STEP = 2;
const BAR_WIDTH = 1208; // computed from layout: 1344 - 48*2 - 12*2 - 16

const products = [
  { name: "Unisex Jersey T-Shirt 3001C", img: imgVector3 },
  { name: "Unisex CVC Crewneck T-Shirt N6210", img: imgVector4 },
  { name: "District Brand Very Important Unisex 100% Cotton T-Shirt DT6000", img: imgVector4 },
  { name: "Adult Ultra Cotton® T-Shirt G200", img: imgVector4 },
  { name: "Unisex CVC Crewneck T-Shirt N6210", img: imgVector4 },
  { name: "Unisex Softstyle T-Shirt G640", img: imgVector7 },
];

function ProductCard({ name, img }: { name: string; img: string }) {
  return (
    <div className="h-[434px] relative shrink-0 w-[330px]" data-name="Mask Group">
      <div
        className="absolute h-[432.89px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_432.89px] right-0 rounded-[10px] top-[-0.14px]"
        style={{ maskImage: `url('${imgContainer4}')` }}
      >
        <div className="absolute inset-[-0.55px_-0.5px_-0.56px_-0.5px]">
          <img alt={name} className="absolute block inset-0 max-w-none size-full" height="434" src={img} width="331" />
        </div>
        <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center p-[24px]">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full">
            <div className="flex-[1_0_0] min-h-px relative w-[110px]">
              <div className="flex flex-col justify-center size-full">
                <div className="relative size-full" />
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] min-w-full overflow-hidden relative shrink-0 text-[28px] text-ellipsis text-white w-[min-content] whitespace-nowrap">
              <p className="leading-[38px] overflow-hidden text-ellipsis">{name}</p>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0">
              <div className="bg-white h-[48px] relative rounded-[100px] shrink-0">
                <div className="content-stretch flex items-center justify-center overflow-clip px-[33px] py-px relative rounded-[inherit] size-full">
                  <div className="[word-break:break-word] capitalize flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
                    <p className="leading-[30px]">Start Designing</p>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[100px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductListSlider() {
  const [step, setStep] = useState(0);

  const offset = step === MAX_STEP ? MAX_OFFSET : step * CARD_STEP;
  const progressWidth = ((step + 1) / (MAX_STEP + 1)) * BAR_WIDTH;

  const prev = () => setStep((s) => Math.max(0, s - 1));
  const next = () => setStep((s) => Math.min(MAX_STEP, s + 1));

  return (
    <div
      className="bg-[#f7f6f2] content-stretch flex flex-col gap-[40px] items-start px-[48px] py-[80px] relative shrink-0 w-[1440px] z-[16]"
      data-name="Product List"
    >
      {/* Header */}
      <div className="content-stretch flex flex-col gap-[12px] items-center min-w-[820px] relative shrink-0 w-full">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <div
            className="[word-break:break-word] flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            <p className="leading-[28px]">Premium Essentials</p>
          </div>
        </div>
        <div className="relative shrink-0 w-full">
          <div className="flex flex-row justify-center size-full">
            <div className="content-stretch flex gap-[10px] items-start justify-center p-[10px] relative size-full">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] text-black text-center whitespace-nowrap">
                  <p className="leading-[48px]">Shop</p>
                </div>
                <div className="bg-[rgba(196,48,28,0.1)] content-stretch flex items-start justify-center relative shrink-0">
                  <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#c4301c] text-[40px] text-center whitespace-nowrap">
                    <p className="leading-[48px]">Best Sellers</p>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] text-black text-center whitespace-nowrap">
                  <p className="leading-[48px]">{`& Choose Your Style To Customize`}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slider body */}
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
        {/* Card track */}
        <div className="overflow-hidden w-full h-[434px]">
          <div
            className="flex gap-[24px] h-[434px] items-center"
            style={{
              transform: `translateX(-${offset}px)`,
              transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              width: `${TOTAL_TRACK}px`,
            }}
          >
            {products.map((p, i) => (
              <ProductCard key={i} name={p.name} img={p.img} />
            ))}
          </div>
        </div>

        {/* Controls: progress bar + prev/next */}
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
          {/* Progress bar margin area */}
          <div className="flex-[1_0_0] h-[2px] min-w-px relative">
            <div className="content-stretch flex flex-col items-start pr-[16px] relative size-full">
              <div className="bg-[rgba(0,0,0,0.1)] h-[2px] relative shrink-0 w-full">
                <div
                  className="absolute bg-black h-[2px] left-0 top-0"
                  style={{
                    width: `${progressWidth}px`,
                    transition: "width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Prev button */}
          <button
            onClick={prev}
            disabled={step === 0}
            className="bg-white max-w-[1340px] rounded-[24px] shrink-0 size-[48px] cursor-pointer"
            style={{ opacity: step === 0 ? 0.5 : 1, transition: "opacity 0.2s" }}
          >
            <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip p-px relative rounded-[inherit] size-full">
              <div className="relative shrink-0 size-[20px]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <path d="M12.5 16.25L6.25 10L12.5 3.75" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[24px]" />
          </button>

          {/* Next button */}
          <button
            onClick={next}
            disabled={step === MAX_STEP}
            className="bg-white max-w-[1340px] rounded-[24px] shrink-0 size-[48px] cursor-pointer"
            style={{ opacity: step === MAX_STEP ? 0.5 : 1, transition: "opacity 0.2s" }}
          >
            <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip p-px relative rounded-[inherit] size-full">
              <div className="relative shrink-0 size-[20px]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <path d="M7.5 3.75L13.75 10L7.5 16.25" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[24px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
