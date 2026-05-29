import svgPaths from "./svg-zz4gp9hsyd";
import imgVector from "./1d8e4f4a1e258d3ed8bd854bcda9833fcc0dd869.png";
import imgDownJacket from "./436852f9b5205caa1e84d1166875d86687fded53.png";
import imgVector1 from "./1d8e4f4a1e258d3ed8bd854bcda9833fcc0dd869.png";
import imgTrendyPants from "./2c3966ad6cab7152ef737310013eb8b3e39bc429.png";
import imgVector2 from "./1d8e4f4a1e258d3ed8bd854bcda9833fcc0dd869.png";
import imgBanksHood from "./7f9e882d478961649f514eef93beeae80c8fde85.png";
import imgContainer2 from "./feedc715458a03c4109bd3fe89ee6080aa940513.png";
import { imgBackground, imgContainer, imgContainer1 } from "./svg-i4xyf";

function Heading2MotionElement() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2 → motion-element">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[32px] text-black w-full">
        <p className="leading-[42px]">Clients Love Us</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Heading2MotionElement />
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p2fcd6d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonPreviousSlide() {
  return (
    <div className="bg-[#f7f6f2] opacity-50 relative rounded-[24px] shrink-0 size-[48px]" data-name="Button - Previous slide">
      <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Svg />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d="M7.5 3.75L13.75 10L7.5 16.25" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonNextSlide() {
  return (
    <div className="bg-[#f7f6f2] relative rounded-[24px] shrink-0 size-[48px]" data-name="Button - Next slide">
      <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Svg1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.2)] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function MotionElement() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="motion-element">
      <ButtonPreviousSlide />
      <ButtonNextSlide />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[32px] relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <MotionElement />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">Melissa H.</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[13.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[22px]">Verified Buyer</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_8px] items-center relative shrink-0" data-name="Container">
      <Heading />
      <Container7 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px] mb-0">“Hands down one of the best shirts</p>
        <p className="leading-[24px] mb-0">I’ve ever owned. Fits great, feels</p>
        <p className="leading-[24px]">amazing, seems to stay cool.”</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container5 />
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_179.54px] right-0 rounded-[10px] top-0" style={{ maskImage: `url('${imgContainer}')` }} data-name="Container">
      <div className="h-[180px] relative shrink-0 w-[144px]" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="180" src={imgVector} width="144" />
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="h-[179.54px] relative shrink-0 w-[143.26px]" data-name="Mask Group">
      <Container9 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <MaskGroup1 />
    </div>
  );
}

function DownJacket() {
  return (
    <div className="absolute inset-0 rounded-[4px]" data-name="Down Jacket">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[4px]">
        <div className="absolute bg-white inset-0 rounded-[4px]" />
        <div className="absolute inset-0 overflow-hidden rounded-[4px]">
          <img alt="" className="absolute h-[100.01%] left-0 max-w-none top-0 w-full" src={imgDownJacket} />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="-translate-y-1/2 absolute h-[53.33px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[40px_53.33px] rounded-[5px] top-1/2 w-[40px]" style={{ maskImage: `url('${imgContainer1}')` }} data-name="Container">
      <DownJacket />
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="h-[53.33px] relative shrink-0 w-[40px]" data-name="Mask Group">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Down Jacket</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container13 />
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <MaskGroup2 />
      <Container12 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#f7f6f2] content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container3 />
      <Container10 />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background />
    </div>
  );
}

function Group() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 1 / 6">
      <MaskGroup />
    </div>
  );
}

function Group16Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 1 / 6:margin">
      <Group />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">Cindy L.</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[13.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[22px]">Verified Buyer</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_8px] items-center relative shrink-0" data-name="Container">
      <Heading1 />
      <Container18 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container17 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px] mb-0">“The denim is strong and of high</p>
        <p className="leading-[24px]">quality, with just a bit of stretch.”</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container16 />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_179.54px] right-0 rounded-[10px] top-0" style={{ maskImage: `url('${imgContainer}')` }} data-name="Container">
      <div className="h-[180px] relative shrink-0 w-[144px]" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="180" src={imgVector1} width="144" />
      </div>
    </div>
  );
}

function MaskGroup4() {
  return (
    <div className="h-[179.54px] relative shrink-0 w-[143.26px]" data-name="Mask Group">
      <Container20 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <MaskGroup4 />
    </div>
  );
}

function TrendyPants() {
  return (
    <div className="absolute inset-0 rounded-[4px]" data-name="Trendy Pants">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
        <img alt="" className="absolute h-[100.01%] left-0 max-w-none top-0 w-full" src={imgTrendyPants} />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="-translate-y-1/2 absolute h-[53.33px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[40px_53.33px] rounded-[5px] top-1/2 w-[40px]" style={{ maskImage: `url('${imgContainer1}')` }} data-name="Container">
      <TrendyPants />
    </div>
  );
}

function MaskGroup5() {
  return (
    <div className="h-[53.33px] relative shrink-0 w-[40px]" data-name="Mask Group">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container22 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Trendy Pants</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <MaskGroup5 />
      <Container23 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link1 />
    </div>
  );
}

function Background1() {
  return (
    <div className="absolute bg-[#f7f6f2] content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container14 />
      <Container21 />
    </div>
  );
}

function MaskGroup3() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background1 />
    </div>
  );
}

function Group1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 2 / 6">
      <MaskGroup3 />
    </div>
  );
}

function Group26Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 2 / 6:margin">
      <Group1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">Wilson J.</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[13.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[22px]">Verified Buyer</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_7.99px] items-center relative shrink-0" data-name="Container">
      <Heading2 />
      <Container29 />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px] mb-0">“Hands down one of the best shirts</p>
        <p className="leading-[24px] mb-0">I’ve ever owned. Fits great, feels</p>
        <p className="leading-[24px]">amazing, seems to stay cool.”</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container27 />
      <Container30 />
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_179.54px] right-0 rounded-[10px] top-0" style={{ maskImage: `url('${imgContainer}')` }} data-name="Container">
      <div className="h-[180px] relative shrink-0 w-[144px]" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="180" src={imgVector2} width="144" />
      </div>
    </div>
  );
}

function MaskGroup7() {
  return (
    <div className="h-[179.54px] relative shrink-0 w-[143.26px]" data-name="Mask Group">
      <Container31 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container26 />
      <MaskGroup7 />
    </div>
  );
}

function BanksHood() {
  return (
    <div className="absolute inset-0 rounded-[4px]" data-name="Banks Hood">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
        <img alt="" className="absolute h-[100.01%] left-0 max-w-none top-0 w-full" src={imgBanksHood} />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="-translate-y-1/2 absolute h-[53.33px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[40px_53.33px] rounded-[5px] top-1/2 w-[40px]" style={{ maskImage: `url('${imgContainer1}')` }} data-name="Container">
      <BanksHood />
    </div>
  );
}

function MaskGroup8() {
  return (
    <div className="h-[53.33px] relative shrink-0 w-[40px]" data-name="Mask Group">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container33 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Banks Hood</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <MaskGroup8 />
      <Container34 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link2 />
    </div>
  );
}

function Background2() {
  return (
    <div className="absolute bg-[#f7f6f2] content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container25 />
      <Container32 />
    </div>
  );
}

function MaskGroup6() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background2 />
    </div>
  );
}

function Group2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 3 / 6">
      <MaskGroup6 />
    </div>
  );
}

function Group36Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 3 / 6:margin">
      <Group2 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black whitespace-nowrap">
        <p className="leading-[28px]">Samantha T.</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_8px] items-center relative shrink-0" data-name="Container">
      <Heading3 />
      <div className="h-[22px] relative shrink-0 w-[91.48px]" data-name="Rectangle" />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container39 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[15px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px] mb-0">{`"This shirt is among the top in my`}</p>
        <p className="leading-[24px]">{`collection. It fits excellently."`}</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container38 />
      <Container40 />
    </div>
  );
}

function Container41() {
  return <div className="h-[179.07px] relative rounded-[10px] shrink-0 w-[143.26px]" data-name="Container" />;
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container37 />
      <Container41 />
    </div>
  );
}

function Container43() {
  return (
    <div className="-translate-y-1/2 absolute h-[53.33px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[40px_53.33px] rounded-[5px] top-1/2 w-[40px]" style={{ maskImage: `url('${imgContainer1}')` }} data-name="Container">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[100.01%] left-0 max-w-none top-0 w-full" src={imgContainer2} />
      </div>
    </div>
  );
}

function MaskGroup10() {
  return (
    <div className="h-[53.33px] relative shrink-0 w-[40px]" data-name="Mask Group">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container43 />
      </div>
    </div>
  );
}

function Container44() {
  return <div className="h-[24px] relative shrink-0 w-[109.49px]" data-name="Container" />;
}

function Link3() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <MaskGroup10 />
      <Container44 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link3 />
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-[#f7f6f2] content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container36 />
      <Container42 />
    </div>
  );
}

function MaskGroup9() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background3 />
    </div>
  );
}

function Group3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 4 / 6">
      <MaskGroup9 />
    </div>
  );
}

function Group46Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 4 / 6:margin">
      <Group3 />
    </div>
  );
}

function Container48() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_8.01px] items-center relative shrink-0" data-name="Container">
      <div className="h-[28px] relative shrink-0 w-[99.05px]" data-name="Heading 3" />
      <div className="h-[22px] relative shrink-0 w-[91.48px]" data-name="Rectangle" />
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container48 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container47 />
    </div>
  );
}

function Container49() {
  return <div className="h-[179.07px] relative rounded-[10px] shrink-0 w-[143.26px]" data-name="Container" />;
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container46 />
      <Container49 />
    </div>
  );
}

function Container51() {
  return <div className="h-[53.33px] relative rounded-[5px] shrink-0 w-[40px]" data-name="Container" />;
}

function Container52() {
  return <div className="h-[24px] relative shrink-0 w-[118.46px]" data-name="Container" />;
}

function Link4() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <Container51 />
      <Container52 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link4 />
    </div>
  );
}

function Background4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container45 />
      <Container50 />
    </div>
  );
}

function MaskGroup11() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background4 />
    </div>
  );
}

function Group4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 5 / 6">
      <MaskGroup11 />
    </div>
  );
}

function Group56Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 5 / 6:margin">
      <Group4 />
    </div>
  );
}

function Container56() {
  return (
    <div className="content-center flex flex-wrap gap-[0px_8px] items-center relative shrink-0" data-name="Container">
      <div className="h-[28px] relative shrink-0 w-[58.61px]" data-name="Heading 3" />
      <div className="h-[22px] relative shrink-0 w-[91.48px]" data-name="Rectangle" />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container56 />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[254.07px]" data-name="Container">
      <Container55 />
    </div>
  );
}

function Container57() {
  return <div className="h-[179.07px] relative rounded-[10px] shrink-0 w-[143.26px]" data-name="Container" />;
}

function Container53() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container54 />
      <Container57 />
    </div>
  );
}

function Container59() {
  return <div className="h-[53.33px] relative rounded-[5px] shrink-0 w-[40px]" data-name="Container" />;
}

function Container60() {
  return <div className="h-[24px] relative shrink-0 w-[143.83px]" data-name="Container" />;
}

function Link5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center pt-[13px] relative shrink-0 w-full" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <Container59 />
      <Container60 />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full" data-name="Container">
      <Link5 />
    </div>
  );
}

function Background5() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col inset-[-0.36px_0_0.49px_0] items-start mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] px-[16px] py-[20px] rounded-[10px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background">
      <Container53 />
      <Container58 />
    </div>
  );
}

function MaskGroup12() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Mask Group">
      <Background5 />
    </div>
  );
}

function Group5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px relative w-[441.33px]" data-name="Group - 6 / 6">
      <MaskGroup12 />
    </div>
  );
}

function Group66Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[8px] relative self-stretch shrink-0 w-[449.33px]" data-name="Group - 6 / 6:margin">
      <Group5 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex h-[310px] items-start relative shrink-0 w-[1389px]" data-name="Container">
      <Group16Margin />
      <Group26Margin />
      <Group36Margin />
      <Group46Margin />
      <Group56Margin />
      <Group66Margin />
    </div>
  );
}

function TestimonialsComponent() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="testimonials-component">
      <Container2 />
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center px-[48px] py-[80px] relative size-full" data-name="Testimonials">
      <Container />
      <TestimonialsComponent />
    </div>
  );
}