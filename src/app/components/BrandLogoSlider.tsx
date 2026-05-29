import imgMotionElement from "../../imports/HomepageFinal-1/2e9ec9bfde6ca2578437c0fb7fea6635ab7492e2.png";
import imgMotionElement1 from "../../imports/HomepageFinal-1/e36c1eff6fae1f465c382f20850eb7ec2d4b6d26.png";
import imgMotionElement2 from "../../imports/HomepageFinal-1/525bf9e8cd487708f1ddc784950092cdab16d47e.png";
import imgMotionElement3 from "../../imports/HomepageFinal-1/367ef7eec9685c4ffb0a030834a1344b2d4c12a6.png";
import imgMotionElement4 from "../../imports/HomepageFinal-1/4ae1de99846f91c4a517809766ad3f4f46233b17.png";
import imgMotionElement5 from "../../imports/HomepageFinal-1/94651ef072ab16047d95499dda2082eee9fef141.png";
import imgMotionElement6 from "../../imports/HomepageFinal-1/df2dc6cdf02caba3811335edfb8cb872a54df2bf.png";
import imgMotionElement7 from "../../imports/HomepageFinal-1/012ef502c4b641c249c9ee0a372446bbfd21332e.png";
import imgMotionElement8 from "../../imports/HomepageFinal-1/e2d9a9880c50e12c13edbde9fef06a4392da4c48.png";
import imgMotionElement9 from "../../imports/HomepageFinal-1/652b23e6c4ab455196ee5c0964dd87bfd07b4bea.png";

const LOGOS = [
  imgMotionElement,
  imgMotionElement1,
  imgMotionElement2,
  imgMotionElement3,
  imgMotionElement4,
  imgMotionElement5,
  imgMotionElement6,
  imgMotionElement7,
  imgMotionElement8,
  imgMotionElement9,
];

export default function BrandLogoSlider() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
      {/* Heading */}
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
        <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[32px] text-black text-center w-full">
          <p className="leading-[48px]">Quality Apparel Brands We Print On</p>
        </div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden relative shrink-0 w-full">
        <div className="flex" style={{ animation: "brandMarquee 20s linear infinite" }}>
          {[...LOGOS, ...LOGOS].map((src, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0"
              style={{ width: "198.33px", height: "71.5px" }}
            >
              <img
                alt=""
                className="max-w-none object-contain pointer-events-none"
                style={{ width: "130px", height: "71.5px", mixBlendMode: i % LOGOS.length === 6 ? "multiply" : "normal" }}
                src={src}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes brandMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
