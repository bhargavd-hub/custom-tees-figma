import { useState } from "react";
import imgVector16 from "../../imports/HomepageFinal-1/f08fece146e78c2542b28aa6c309b3567377b9bb.png";
import { imgContainer11 } from "../../imports/HomepageFinal-1/svg-4towg";

const FAQS = [
  {
    question: "What is the turnaround time for custom t-shirts?",
    answer: "Most orders are completed within 5–7 business days, with timing depending on print method, quantity, and artwork approval.",
  },
  {
    question: "Is there a minimum order requirement?",
    answer: "We typically require a minimum of 12 pieces per order. However, some print methods like DTG have no minimum — perfect for small runs.",
  },
  {
    question: "Can I use my own design or logo?",
    answer: "Absolutely! You can upload your artwork in PNG, PDF, or AI format. Our team will review and prepare it for the best possible print result.",
  },
  {
    question: "What types of garments can you print on?",
    answer: "We print on t-shirts, hoodies, hats, bags, jackets, and more. We work with top brands like Bella+Canvas, Gildan, and Next Level to ensure quality.",
  },
  {
    question: "Do you offer rush or same-day delivery?",
    answer: "Yes, rush orders are available for an additional fee. Contact us to discuss your timeline and we'll do our best to accommodate your schedule.",
  },
  {
    question: "Where is Custom Tees located?",
    answer: "We are based in Dallas, TX and ship nationwide. Local pickup is also available for DFW area customers.",
  },
];

function PlusIcon() {
  return (
    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <path d="M12 5V19" stroke="#8D1417" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      <path d="M19 12H5" stroke="#8D1417" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <path d="M19 12H5" stroke="#8D1417" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="content-center flex flex-wrap gap-0 items-center justify-center relative shrink-0 w-full">

      {/* Left panel: "Still have questions?" card */}
      <div className="flex flex-row items-center self-stretch">
        <div className="content-stretch flex flex-col h-full items-start justify-center overflow-clip px-[50px] relative shrink-0 w-[472px]">
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-full">
            <div className="h-[509.05px] overflow-clip relative shrink-0 w-full">
              <div
                className="absolute h-[509.05px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_509.05px] overflow-clip right-0 rounded-[10px] top-0"
                style={{ maskImage: `url('${imgContainer11}')` }}
              >
                <div className="absolute inset-[-0.48px_0_-0.47px_0]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="510" src={imgVector16} width="372" />
                </div>
                <div className="absolute content-stretch flex flex-col inset-0 items-center overflow-clip p-[40px]">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip relative">
                    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[290px]">
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Urbanist:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-center text-white whitespace-nowrap">
                          <p className="leading-[42px]">Still have questions?</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                        <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
                          <p className="leading-[24px]">Explore our guides and FAQs to choose the right product, print method, and timeline.</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-center pt-[8px] relative shrink-0 w-full">
                      <div className="bg-white h-[48px] max-w-[237px] relative rounded-[100px] shrink-0 cursor-pointer">
                        <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip px-[33px] py-px relative rounded-[inherit] size-full">
                          <div className="[word-break:break-word] capitalize flex flex-col font-['Urbanist:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#072835] text-[15px] text-center whitespace-nowrap">
                            <p className="leading-[30px]">Help Center</p>
                          </div>
                        </div>
                        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[100px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel: accordion */}
      <div className="content-stretch flex flex-col items-center justify-center px-[50px] relative shrink-0 w-[708px]">
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
          {/* Heading */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] flex flex-col font-['Urbanist:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-black w-full">
              <p className="leading-[42px]">Frequently Asked Questions</p>
            </div>
          </div>

          {/* FAQ items */}
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full"
                >
                  {/* Summary row */}
                  <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full">
                    <div aria-hidden="true" className="absolute border-[#616161] border-b-[0.2px] border-solid inset-[0_0_-0.2px_0] pointer-events-none" />
                    <div className="flex-[1_0_0] min-w-px relative">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
                        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Urbanist:SemiBold',sans-serif] font-semibold justify-center leading-[0] min-w-px relative text-[18px] text-black">
                          <p className="leading-[24px]">{faq.question}</p>
                        </div>
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : i)}
                          className="block cursor-pointer relative shrink-0 size-[24px] bg-transparent border-0 p-0"
                        >
                          {isOpen ? <MinusIcon /> : <PlusIcon />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Answer */}
                  {isOpen && (
                    <div
                      className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#616161] text-[16px] w-full pb-[8px]"
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    >
                      <p className="leading-[24px]">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
