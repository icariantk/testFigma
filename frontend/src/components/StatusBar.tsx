import { imgBattery, imgWifi, imgCellularConnection } from '../assets';

export function StatusBar() {
  return (
    <div className="absolute h-[44px] left-0 top-0 w-full" data-name="Status Bar">
      <div className="absolute h-[16px] right-[14px] top-[15px] w-[68px]" data-name="Connections">
        <div className="absolute h-[12px] right-0 top-[2px] w-[25px]" data-name="Battery">
          <img alt="" className="block max-w-none size-full" src={imgBattery} />
        </div>
        <div className="absolute bottom-0 left-[29.41%] right-[39.71%] top-[6.25%]" data-name="Wifi">
          <img alt="" className="block max-w-none size-full" src={imgWifi} />
        </div>
        <div className="absolute h-[12px] right-[50px] top-[2px] w-[18px]" data-name="Cellular Connection">
          <img alt="" className="block max-w-none size-full" src={imgCellularConnection} />
        </div>
      </div>
      <div className="absolute h-[23px] left-[21px] top-[8px] w-[56px]" data-name="Time">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[0.33px] not-italic right-[1.67px] text-[15px] text-black text-center top-[calc(50%-5.5px)] tracking-[-0.3333px]">
          9:27
        </p>
      </div>
    </div>
  );
}

