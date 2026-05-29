import { useState } from "react";
import imgVector from "../../imports/CoreServices/c9e5c642e79e343a9e3564b8fa1dbd25cbdbdc6d.png";
import { imgBackground, imgContainer, imgBackground1, imgContainer1 } from "../../imports/CoreServices/svg-9jil6";
import imgHyperNexvo from "../../imports/CoreServices/478bb72e521dee06974ce12182800ef9a2925b42.png";
import imgHyperNexvo1 from "../../imports/CoreServices/4e173c2d4ac56bae30d68df437e9c19e8c5627e7.png";

type ServiceId = "screen-printing" | "dtg" | "dtf" | "vinyl" | "embroidery";

interface Service {
  id: ServiceId;
  label: string;
  title: string;
  description: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    id: "screen-printing",
    label: "Screen Printing",
    title: "Screen Printed Apparel",
    description: "Screen printing delivers bold color with a clean, professional finish.",
    image: imgVector,
  },
  {
    id: "dtg",
    label: "Digital Printing (DTG)",
    title: "DTG Printed Apparel",
    description: "Direct-to-garment printing offers photo-quality detail on any fabric.",
    image:
      "https://images.unsplash.com/photo-1732414601271-0b63b575a795?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=220",
  },
  {
    id: "dtf",
    label: "Direct to Film (DTF) Printing",
    title: "DTF Transfer Printing",
    description: "DTF transfers produce vibrant, full-color prints on any garment with incredible detail.",
    image:
      "https://images.unsplash.com/photo-1643216671649-3fb0ce4026e2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=220",
  },
  {
    id: "vinyl",
    label: "Vinyl Printing",
    title: "Vinyl Heat Transfer",
    description: "Heat transfer vinyl creates durable, long-lasting custom designs on apparel.",
    image:
      "https://images.unsplash.com/photo-1773904215704-139e9ff8c894?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=220",
  },
  {
    id: "embroidery",
    label: "Embroidery",
    title: "Custom Embroidery",
    description: "Embroidery adds a premium, textured finish perfect for logos and brand marks.",
    image:
      "https://images.unsplash.com/photo-1560796952-f1c9b838544c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=180&w=220",
  },
];

export default function CoreServicesBanner() {
  const [activeId, setActiveId] = useState<ServiceId>("screen-printing");

  const active = SERVICES.find((s) => s.id === activeId)!;

  return (
    <div
      className="absolute content-stretch flex inset-0 items-center justify-between p-[48px] overflow-hidden"
      data-name="banner-with-tabs"
    >
      {/* Video background */}
      {/* Replace `src` below with your actual video URL, e.g. src="/videos/screen-printing.mp4" */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1663433567177-9f94be0bff4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1440&q=80"
        className="absolute inset-0 size-full object-cover -z-10"
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      {/* Left: Tabs */}
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[515px]">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div
            className="[word-break:break-word] flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            <p className="leading-[28px]">Our Decoration Services</p>
          </div>
        </div>

        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="absolute bg-[rgba(255,255,255,0.2)] bottom-0 left-0 top-0 w-[2px]" />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveId(service.id)}
                  className="content-stretch flex gap-[16px] items-center justify-center pl-[12px] py-[16px] relative rounded-[100px] shrink-0 text-left w-full cursor-pointer bg-transparent border-0"
                >
                  <div className="content-stretch flex flex-col items-center relative shrink-0">
                    <div
                      className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] text-center whitespace-nowrap transition-all duration-300"
                      style={{ color: isActive ? "white" : "rgba(255,255,255,0.5)" }}
                    >
                      <p className="leading-[48px]">{service.label}</p>
                    </div>
                  </div>
                  {/* Active indicator bar */}
                  <div
                    className="absolute bottom-0 left-0 top-0 w-[2px] transition-all duration-300"
                    style={{ backgroundColor: isActive ? "white" : "transparent" }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Content card */}
      <div className="h-[380px] relative rounded-[12px] shrink-0 w-[245px]">
        {/* Ghost card (back) */}
        <div
          className="-translate-x-1/2 absolute content-stretch flex flex-col h-[326px] items-start justify-center left-[calc(50%-0.5px)] opacity-40 pt-[24px] top-[53.78px] w-[210px]"
        >
          <div className="h-[302.14px] relative shrink-0 w-full">
            <div
              className="absolute bg-white content-stretch flex flex-col gap-[8.36px] inset-[0_0.3px_0_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] pb-[17.2px] pt-[10.32px] px-[10.32px] rounded-[10px]"
              style={{ maskImage: `url('${imgBackground}')` }}
            >
              <div className="h-[155.94px] relative shrink-0 w-full">
                <div
                  className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_155.94px] right-0 rounded-[10px] top-0"
                  style={{ maskImage: `url('${imgContainer}')` }}
                >
                  <div className="h-[155.94px] overflow-clip relative shrink-0 w-full">
                    <div className="absolute inset-[-0.03px_-0.03px_-0.04px_-0.02px]">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgHyperNexvo} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ghost card (middle) */}
        <div
          className="-translate-x-1/2 absolute content-stretch flex flex-col h-[326px] items-start justify-center left-[calc(50%-0.5px)] opacity-80 top-[34.78px] w-[228px]"
        >
          <div className="h-[326.72px] relative shrink-0 w-full">
            <div
              className="absolute bg-white content-stretch flex flex-col gap-[10.17px] inset-[0_0.14px_0_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] pb-[18.6px] pl-[11.16px] pr-[11.17px] pt-[11.16px] rounded-[10px]"
              style={{ maskImage: `url('${imgBackground1}')` }}
            >
              <div className="h-[168.63px] relative shrink-0 w-full">
                <div
                  className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_168.63px] right-0 rounded-[10px] top-0"
                  style={{ maskImage: `url('${imgContainer1}')` }}
                >
                  <div className="h-[168.63px] overflow-clip relative shrink-0 w-full">
                    <div className="absolute inset-[-0.04px_-0.03px_-0.03px_-0.03px]">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgHyperNexvo1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Front card — changes with active tab */}
        <div
          key={activeId}
          className="absolute bg-white content-stretch flex flex-col gap-[12px] items-start left-0 p-[12px] right-0 rounded-[10px] top-[0.71px] animate-[fadeInUp_0.35s_ease_forwards]"
        >
          <div className="h-[180px] relative shrink-0 w-[220px] overflow-hidden rounded-[6px]">
            <img
              alt={active.title}
              className="absolute block inset-0 max-w-none size-full object-cover"
              src={active.image}
            />
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black w-full">
                <p className="leading-[28px]">{active.title}</p>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
                <div
                  className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[12px] w-full"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  <p className="leading-[24px]">{active.description}</p>
                </div>
              </div>
            </div>
            <div className="bg-black h-[38px] max-w-[221px] relative rounded-[100px] shrink-0 cursor-pointer">
              <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip px-[21px] py-px relative rounded-[inherit] size-full">
                <div className="[word-break:break-word] capitalize flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                  <p className="leading-[30px]">Learn more</p>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
