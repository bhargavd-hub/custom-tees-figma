import { useState } from "react";
import imgVector9 from "../../imports/HomepageFinal-1/4c3a43ab985aa82e69d2905d637369a85a7dbd16.png";
import imgVector12 from "../../imports/HomepageFinal-1/6efc29b0898326b9d968c66773bf10a78e9f571c.png";
import { imgLinkTuneWearFlex, imgContainer7, imgBackground2 } from "../../imports/HomepageFinal-1/svg-4towg";

type TabId = "community" | "schools" | "businesses";

interface TabData {
  id: TabId;
  label: string;
  description: string;
  thumbnails: string[];
  photo: string;
}

const TABS: TabData[] = [
  {
    id: "community",
    label: "Community Organizations",
    description: "Bring your group together with a clean, coordinated look that stands out.",
    thumbnails: [imgVector9, imgVector9, imgVector9, imgVector9],
    photo: imgVector12,
  },
  {
    id: "schools",
    label: "Schools & Teams",
    description: "Outfit your team with custom gear that builds school spirit and lasting pride.",
    thumbnails: [
      "https://images.unsplash.com/photo-1592591281876-5b8f77de7965?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100",
      "https://images.unsplash.com/photo-1592591281876-5b8f77de7965?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100&q=70",
      "https://images.unsplash.com/photo-1765046804547-06375f9a707b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100",
      "https://images.unsplash.com/photo-1765046804547-06375f9a707b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100&q=70",
    ],
    photo:
      "https://images.unsplash.com/photo-1765046804547-06375f9a707b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
  },
  {
    id: "businesses",
    label: "Businesses & Events",
    description: "Make a lasting impression at your next event with branded custom apparel.",
    thumbnails: [
      "https://images.unsplash.com/photo-1773883949033-455699ab1361?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100",
      "https://images.unsplash.com/photo-1773883949033-455699ab1361?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100&q=70",
      "https://images.unsplash.com/photo-1714317438040-0e8584215699?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100",
      "https://images.unsplash.com/photo-1714317438040-0e8584215699?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100&q=70",
    ],
    photo:
      "https://images.unsplash.com/photo-1773883949033-455699ab1361?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
  },
];

function ProductThumbnail({ src }: { src: string }) {
  return (
    <div className="content-stretch flex flex-col h-[100px] items-start overflow-clip px-[2px] relative rounded-[16px] shrink-0 w-[104px]">
      <div className="h-[100px] relative shrink-0 w-full">
        <div
          className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100px] right-0 rounded-[6px] top-0"
          style={{ maskImage: `url('${imgLinkTuneWearFlex}')` }}
        >
          <div className="h-[100px] overflow-clip relative shrink-0 w-full">
            <div className="-translate-y-1/2 absolute aspect-[100/100] left-0 right-0 top-1/2">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full object-cover"
                height="100"
                src={src}
                width="100"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WideCategoriesInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = TABS[activeIndex];

  return (
    <div className="relative rounded-[20px] shrink-0 w-full z-[14]" data-name="Wide Categories">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[48px] py-[80px] relative size-full">
          {/* collection-tabs */}
          <div className="relative shrink-0 w-full" data-name="collection-tabs">
            <div className="flex flex-row items-center size-full">
              <div className="content-center flex flex-wrap gap-0 items-center px-[48px] relative size-full">

                {/* LEFT: tabs + content */}
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative" data-name="tabs-component:margin">
                  <div className="relative shrink-0 w-full" data-name="tabs-component">
                    <div className="content-stretch flex flex-col gap-[40px] items-start pr-[100px] relative size-full">

                      {/* Header + Tablist */}
                      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[4px] relative shrink-0 w-full">
                        {/* "For Every Occasion" heading */}
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div
                            className="[word-break:break-word] flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black w-full"
                            style={{ fontVariationSettings: "'wdth' 100" }}
                          >
                            <p className="leading-[28px]">For Every Occasion</p>
                          </div>
                        </div>

                        {/* Tab buttons */}
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Tablist">
                          {TABS.map((tab, i) => {
                            const isActive = i === activeIndex;
                            return (
                              <button
                                key={tab.id}
                                onClick={() => setActiveIndex(i)}
                                className="content-stretch flex flex-col items-start relative shrink-0 bg-transparent border-0 cursor-pointer p-0 text-left"
                                style={{ opacity: isActive ? 1 : 0.3 }}
                              >
                                <div
                                  className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] whitespace-nowrap transition-colors duration-300"
                                  style={{ color: isActive ? "#262626" : "black" }}
                                >
                                  <p className="leading-[48px]">{tab.label}</p>
                                </div>
                                <div
                                  className="absolute bottom-[-4px] h-[2px] left-0 right-0 transition-opacity duration-300"
                                  style={{
                                    backgroundColor: isActive ? "#262626" : "black",
                                    opacity: isActive ? 1 : 0,
                                  }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Tabpanel: thumbnails + description + CTA */}
                      <div
                        key={active.id}
                        className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full"
                        style={{ animation: "wideCatFadeIn 0.35s ease" }}
                      >
                        {/* 4 product thumbnails */}
                        <div className="content-start flex flex-wrap gap-[0px_8px] h-[100px] items-start relative shrink-0 w-[513.5px]">
                          {active.thumbnails.map((src, i) => (
                            <ProductThumbnail key={i} src={src} />
                          ))}
                        </div>

                        {/* Description */}
                        <div
                          className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[16px] w-[438px]"
                          style={{ fontVariationSettings: "'wdth' 100" }}
                        >
                          <p className="leading-[24px]">{active.description}</p>
                        </div>

                        {/* CTA button */}
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[509.5px]">
                          <div className="bg-black max-w-[512.5px] relative rounded-[100px] shrink-0 cursor-pointer">
                            <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip px-[33px] py-[9px] relative rounded-[inherit] size-full">
                              <div className="[word-break:break-word] capitalize flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
                                <p className="leading-[30px]">Get a quote</p>
                              </div>
                            </div>
                            <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT: large photo */}
                <div
                  key={`photo-${active.id}`}
                  className="flex-[1_0_0] h-[628.3px] min-w-px overflow-clip relative rounded-[20px]"
                  style={{ animation: "wideCatFadeIn 0.4s ease" }}
                  data-name="Mask Group"
                >
                  <div
                    className="absolute h-[628.3px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[624px_628.3px] overflow-clip right-0 rounded-[10px] top-0"
                    style={{ maskImage: `url('${imgContainer7}')` }}
                  >
                    <div className="absolute inset-[0.15px_0.25px_0.15px_-0.25px]">
                      <img
                        alt={active.label}
                        className="absolute block inset-0 max-w-none size-full object-cover"
                        height="628"
                        src={active.photo}
                        width="624"
                      />
                    </div>
                  </div>
                </div>

                {/* Small decorative overlay (opacity-0, kept for layout fidelity) */}
                <div className="absolute h-[28px] left-[650.5px] top-0 w-[24px]">
                  <div
                    className="absolute bg-black h-[28px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[24px_28px] opacity-0 rounded-[10px] top-0 w-[24px]"
                    style={{ maskImage: `url('${imgBackground2}')` }}
                  />
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wideCatFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
