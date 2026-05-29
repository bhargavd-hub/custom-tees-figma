import { useState } from "react";
import imgDownJacket from "../../imports/Testimonials-1/436852f9b5205caa1e84d1166875d86687fded53.png";
import imgTrendyPants from "../../imports/Testimonials-1/2c3966ad6cab7152ef737310013eb8b3e39bc429.png";
import imgBanksHood from "../../imports/Testimonials-1/7f9e882d478961649f514eef93beeae80c8fde85.png";
import imgContainer2 from "../../imports/Testimonials-1/feedc715458a03c4109bd3fe89ee6080aa940513.png";
import { imgBackground, imgContainer, imgContainer1 } from "../../imports/Testimonials-1/svg-73pz8";

const CARDS = [
  {
    name: "Melissa H.",
    badge: "Verified Buyer",
    quote: '"Hands down one of the best shirts I\'ve ever owned. Fits great, feels amazing, seems to stay cool."',
    photo: "https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgDownJacket,
    product: "Down Jacket",
  },
  {
    name: "Cindy L.",
    badge: "Verified Buyer",
    quote: '"The denim is strong and of high quality, with just a bit of stretch."',
    photo: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgTrendyPants,
    product: "Trendy Pants",
  },
  {
    name: "Wilson J.",
    badge: "Verified Buyer",
    quote: '"Hands down one of the best shirts I\'ve ever owned. Fits great, feels amazing, seems to stay cool."',
    photo: "https://images.unsplash.com/photo-1576775068668-c147f14c36f7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgBanksHood,
    product: "Banks Hood",
  },
  {
    name: "Samantha T.",
    badge: "Verified Buyer",
    quote: '"This shirt is among the top in my collection. It fits excellently."',
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgContainer2,
    product: "Classic Tee",
  },
  {
    name: "Jordan M.",
    badge: "Verified Buyer",
    quote: '"Amazing quality and fast delivery. Exactly what I was looking for."',
    photo: "https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgDownJacket,
    product: "Down Jacket",
  },
  {
    name: "Alex P.",
    badge: "Verified Buyer",
    quote: '"Perfect fit and great material. Feels premium and looks great."',
    photo: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=144&q=80",
    thumb: imgTrendyPants,
    product: "Trendy Pants",
  },
];

const CARD_W = 441.33;
const CARD_MARGIN = 8;
const CARD_STEP = CARD_W + CARD_MARGIN;
const VISIBLE = 3;
const MAX_STEP = CARDS.length - VISIBLE;

function TestimonialCard({ card }: { card: typeof CARDS[number] }) {
  return (
    // matches Group16Margin: self-stretch to inherit the track's 310px height
    <div
      className="content-stretch flex flex-col items-start justify-center relative self-stretch shrink-0"
      style={{ width: `${CARD_W + CARD_MARGIN}px`, paddingRight: `${CARD_MARGIN}px` }}
    >
      {/* Group: flex-[1_0_0] propagates height down */}
      <div
        className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative"
        style={{ width: `${CARD_W}px` }}
      >
        {/* MaskGroup: flex-[1_0_0] so Background absolute can fill it */}
        <div className="flex-[1_0_0] min-h-px relative w-full">
          {/* Background: absolute, fills MaskGroup via inset */}
          <div
            className="absolute bg-[#f7f6f2] content-stretch flex flex-col items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]"
            style={{
              maskImage: `url('${imgBackground}')`,
              inset: "-0.36px 0 0.49px 0",
            }}
          >
            {/* Top: quote + photo */}
            <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full">
              {/* Left: name, badge, quote */}
              <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[254.07px]">
                <div className="content-stretch flex items-center relative shrink-0">
                  <div className="content-center flex flex-wrap gap-[0px_8px] items-center relative shrink-0">
                    <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
                      <p className="leading-[28px]">{card.name}</p>
                    </div>
                    <div
                      className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[13.5px] whitespace-nowrap"
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    >
                      <p className="leading-[22px]">{card.badge}</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div
                    className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black w-full"
                    style={{ fontVariationSettings: "'wdth' 100" }}
                  >
                    <p className="leading-[24px]">{card.quote}</p>
                  </div>
                </div>
              </div>

              {/* Right: product photo with radial mask */}
              <div className="h-[179.54px] relative shrink-0 w-[143.26px]">
                <div
                  className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_179.54px] right-0 rounded-[10px] top-0"
                  style={{ maskImage: `url('${imgContainer}')` }}
                >
                  <div className="h-[180px] relative shrink-0 w-[144px]">
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full object-cover"
                      height="180"
                      src={card.photo}
                      width="144"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: product link */}
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full">
              <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
                {/* Small product thumbnail */}
                <div className="h-[53.33px] relative shrink-0 w-[40px]">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                    <div
                      className="-translate-y-1/2 absolute h-[53.33px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[40px_53.33px] rounded-[5px] top-1/2 w-[40px]"
                      style={{ maskImage: `url('${imgContainer1}')` }}
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
                        <img
                          alt=""
                          className="absolute h-[100.01%] left-0 max-w-none top-0 w-full object-cover"
                          src={card.thumb}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black whitespace-nowrap"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  <p className="leading-[24px]">{card.product}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSlider() {
  const [step, setStep] = useState(0);

  return (
    <div className="bg-white relative shrink-0 w-full z-[5]">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[48px] py-[80px] relative size-full">

          {/* Header: title + prev/next buttons */}
          <div className="content-stretch flex gap-[16px] items-center pb-[32px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[32px] text-black w-full">
                <p className="leading-[42px]">Clients Love Us</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="bg-[#f7f6f2] relative rounded-[24px] shrink-0 size-[48px] cursor-pointer border-0 p-0 transition-opacity duration-200"
                style={{ opacity: step === 0 ? 0.5 : 1 }}
              >
                <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
                  <div className="relative shrink-0 size-[20px]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <path d="M12.5 16.25L6.25 10L12.5 3.75" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[24px]" />
              </button>
              <button
                onClick={() => setStep((s) => Math.min(MAX_STEP, s + 1))}
                className="bg-[#f7f6f2] relative rounded-[24px] shrink-0 size-[48px] cursor-pointer border-0 p-0 transition-opacity duration-200"
                style={{ opacity: step === MAX_STEP ? 0.5 : 1 }}
              >
                <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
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

          {/* Slider track */}
          <div className="overflow-hidden relative shrink-0 w-full">
            <div
              className="content-stretch flex items-start relative shrink-0"
              style={{
                height: "310px",
                transform: `translateX(-${step * CARD_STEP}px)`,
                transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {CARDS.map((card, i) => (
                <TestimonialCard key={i} card={card} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
