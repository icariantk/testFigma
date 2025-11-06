import { imgEllipse } from '../assets';

interface ComponentProps {
  className?: string;
}

export function Component({ className }: ComponentProps) {
  return (
    <div className={className} data-name="Component" data-node-id="0:125">
      <div className="absolute bottom-[46.43%] flex flex-col font-['Roboto:Bold',sans-serif] font-bold justify-center leading-[0] left-[25.9%] right-0 text-[13px] text-black text-nowrap top-0" data-node-id="0:124" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre">Pawel Czerwinski</p>
      </div>
      <div className="absolute bottom-0 flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] left-[25.9%] right-[5.04%] text-[11px] text-[rgba(0,0,0,0.8)] text-nowrap top-[53.57%]" data-node-id="0:126" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre">@pawel_czerwinski</p>
      </div>
      <div className="absolute bottom-0 left-0 right-[79.86%] top-0" data-name="Ellipse" data-node-id="0:127">
        <img alt="" className="block max-w-none size-full" height="28" src={imgEllipse} width="28" />
      </div>
    </div>
  );
}

