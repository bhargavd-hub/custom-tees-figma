import imgVector from "./4c3a43ab985aa82e69d2905d637369a85a7dbd16.png";
import imgVector1 from "./4c3a43ab985aa82e69d2905d637369a85a7dbd16.png";
import imgVector2 from "./4c3a43ab985aa82e69d2905d637369a85a7dbd16.png";
import imgVector3 from "./6efc29b0898326b9d968c66773bf10a78e9f571c.png";
import { imgLinkTuneWearFlex, imgContainer, imgBackground } from "./svg-tojod";

function Heading2MotionElement() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2 → motion-element">
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[28px]">For Every Occasion</p>
      </div>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Tab">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#262626] text-[40px] whitespace-nowrap">
        <p className="leading-[48px]">Community Organizations</p>
      </div>
      <div className="absolute bg-[#262626] bottom-[-4px] h-[2px] left-0 right-0" data-name="Horizontal Divider" />
    </div>
  );
}

function Tab1() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-30 relative shrink-0" data-name="Tab">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] text-black whitespace-nowrap">
        <p className="leading-[48px]">{`Schools & Teams`}</p>
      </div>
      <div className="absolute bg-black bottom-[-4px] h-[2px] left-0 opacity-0 right-0" data-name="Horizontal Divider" />
    </div>
  );
}

function Tab2() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-30 relative shrink-0" data-name="Tab">
      <div className="[word-break:break-word] flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[40px] text-black whitespace-nowrap">
        <p className="leading-[48px]">{`Businesses & Events`}</p>
      </div>
      <div className="absolute bg-black bottom-[-4px] h-[2px] left-0 opacity-0 right-0" data-name="Horizontal Divider" />
    </div>
  );
}

function Tablist() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Tablist">
      <Tab />
      <Tab1 />
      <Tab2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Heading2MotionElement />
      <Tablist />
    </div>
  );
}

function MotionElement() {
  return (
    <div className="h-[100px] overflow-clip relative shrink-0 w-full" data-name="motion-element">
      <div className="-translate-y-1/2 absolute aspect-[100/100] left-0 right-0 top-1/2" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgVector} width="100" />
      </div>
    </div>
  );
}

function LinkTuneWearFlex() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100px] right-0 rounded-[6px] top-0" style={{ maskImage: `url('${imgLinkTuneWearFlex}')` }} data-name="Link - TuneWear Flex">
      <MotionElement />
    </div>
  );
}

function LinkTuneWearFlexMaskGroup() {
  return (
    <div className="h-[100px] relative shrink-0 w-full" data-name="Link - TuneWear Flex:mask-group">
      <LinkTuneWearFlex />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col h-[100px] items-start overflow-clip px-[2px] relative rounded-[16px] shrink-0 w-[104px]" data-name="Container">
      <LinkTuneWearFlexMaskGroup />
    </div>
  );
}

function MotionElement1() {
  return (
    <div className="h-[100px] overflow-clip relative shrink-0 w-full" data-name="motion-element">
      <div className="-translate-y-1/2 absolute aspect-[100/100] left-0 right-0 top-1/2" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgVector1} width="100" />
      </div>
    </div>
  );
}

function LinkTuneWearFlex1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100px] right-0 rounded-[6px] top-0" style={{ maskImage: `url('${imgLinkTuneWearFlex}')` }} data-name="Link - TuneWear Flex">
      <MotionElement1 />
    </div>
  );
}

function LinkTuneWearFlexMaskGroup1() {
  return (
    <div className="h-[100px] relative shrink-0 w-full" data-name="Link - TuneWear Flex:mask-group">
      <LinkTuneWearFlex1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col h-[100px] items-start overflow-clip px-[2px] relative rounded-[16px] shrink-0 w-[104px]" data-name="Container">
      <LinkTuneWearFlexMaskGroup1 />
    </div>
  );
}

function MotionElement2() {
  return (
    <div className="h-[100px] overflow-clip relative shrink-0 w-full" data-name="motion-element">
      <div className="-translate-y-1/2 absolute aspect-[100/100] left-0 right-0 top-1/2" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgVector2} width="100" />
      </div>
    </div>
  );
}

function LinkTuneWearFlex2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100px] right-0 rounded-[6px] top-0" style={{ maskImage: `url('${imgLinkTuneWearFlex}')` }} data-name="Link - TuneWear Flex">
      <MotionElement2 />
    </div>
  );
}

function LinkTuneWearFlexMaskGroup2() {
  return (
    <div className="h-[100px] relative shrink-0 w-full" data-name="Link - TuneWear Flex:mask-group">
      <LinkTuneWearFlex2 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col h-[100px] items-start overflow-clip px-[2px] relative rounded-[16px] shrink-0 w-[104px]" data-name="Container">
      <LinkTuneWearFlexMaskGroup2 />
    </div>
  );
}

function MotionElement3() {
  return (
    <div className="h-[100px] overflow-clip relative shrink-0 w-full" data-name="motion-element">
      <div className="-translate-y-1/2 absolute aspect-[100/100] left-0 right-0 top-1/2" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgVector} width="100" />
      </div>
    </div>
  );
}

function LinkTuneWearFlex3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100px] right-0 rounded-[6px] top-0" style={{ maskImage: `url('${imgLinkTuneWearFlex}')` }} data-name="Link - TuneWear Flex">
      <MotionElement3 />
    </div>
  );
}

function LinkTuneWearFlexMaskGroup3() {
  return (
    <div className="h-[100px] relative shrink-0 w-full" data-name="Link - TuneWear Flex:mask-group">
      <LinkTuneWearFlex3 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col h-[100px] items-start overflow-clip px-[2px] relative rounded-[16px] shrink-0 w-[104px]" data-name="Container">
      <LinkTuneWearFlexMaskGroup3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-start flex flex-wrap gap-[0px_8px] h-[100px] items-start relative shrink-0 w-[513.5px]" data-name="Container">
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] capitalize flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-white whitespace-nowrap">
          <p className="leading-[30px]">Get a quote</p>
        </div>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-black max-w-[512.5px] relative rounded-[100px] shrink-0" data-name="Link">
      <div className="content-stretch flex items-center justify-center max-w-[inherit] overflow-clip px-[33px] py-[9px] relative rounded-[inherit] size-full">
        <Container7 />
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[509.5px]" data-name="Container">
      <Link />
    </div>
  );
}

function Tabpanel() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Tabpanel">
      <Container1 />
      <div className="[word-break:break-word] flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#4d4d4d] text-[16px] w-[438px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Bring your group together with a clean, coordinated look that stands out.</p>
      </div>
      <Container6 />
    </div>
  );
}

function TabsComponent() {
  return (
    <div className="relative shrink-0 w-full" data-name="tabs-component">
      <div className="content-stretch flex flex-col gap-[40px] items-start pr-[100px] relative size-full">
        <Container />
        <Tabpanel />
      </div>
    </div>
  );
}

function TabsComponentMargin() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative" data-name="tabs-component:margin">
      <TabsComponent />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[628.3px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[624px_628.3px] overflow-clip right-0 rounded-[10px] top-0" style={{ maskImage: `url('${imgContainer}')` }} data-name="Container">
      <div className="absolute inset-[0.15px_0.25px_0.15px_-0.25px]" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="628" src={imgVector3} width="624" />
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="flex-[1_0_0] h-[628.3px] min-w-px overflow-clip relative rounded-[20px]" data-name="Mask Group">
      <Container8 />
    </div>
  );
}

function Background() {
  return <div className="absolute bg-black h-[28px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[24px_28px] opacity-0 rounded-[10px] top-0 w-[24px]" style={{ maskImage: `url('${imgBackground}')` }} data-name="Background" />;
}

function MaskGroup1() {
  return (
    <div className="absolute h-[28px] left-[650.5px] top-0 w-[24px]" data-name="Mask Group">
      <Background />
    </div>
  );
}

function CollectionTabs() {
  return (
    <div className="relative shrink-0 w-full" data-name="collection-tabs">
      <div className="flex flex-row items-center size-full">
        <div className="content-center flex flex-wrap gap-0 items-center px-[48px] relative size-full">
          <TabsComponentMargin />
          <MaskGroup />
          <MaskGroup1 />
        </div>
      </div>
    </div>
  );
}

export default function WideCategories() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip px-[48px] py-[80px] relative rounded-[20px] size-full" data-name="Wide Categories">
      <CollectionTabs />
    </div>
  );
}