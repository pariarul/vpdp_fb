const DesignTemplateT19 = ({
 district, block, village,
}) => {
  return (
    <div className="w-[794px] h-[1122px] mx-auto bg-white  p-5 mt-6">
      
      <div className="grid grid-cols-2 gap-10 text-center text-sm font-medium leading-7">
        
        {/* 1 */}
        <div className=" p-6 rounded-sm">
          <div >{village}</div>
          <div>{village} ஊராட்சி</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>

        {/* 2 */}
        <div className=" p-6 rounded-sm">
          <div>மண்டல உதவி அலுவலர் (நி - )</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>

        {/* 3 */}
        <div className=" p-6 rounded-sm">
          <div>துணை வட்டார வளர்ச்சி அலுவலர் (ஊராட்சிகள்)</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>

        {/* 4 */}
        <div className=" p-6 rounded-sm">
          <div>துணை வட்டார வளர்ச்சி அலுவலர் (பொது)</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>  

        {/* 5 */}
        <div className=" p-6 rounded-sm">
          <div>வட்டார வளர்ச்சி அலுவலர் (கி.சா)</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>

        {/* 6 */}
        <div className=" p-6 rounded-sm ">
          <div>வட்டார வளர்ச்சி அலுவலர் (ஊ.சா)</div>
          <div>{block}  ஊராட்சி ஒன்றியம்</div>
          <div>{district} மாவட்டம்</div>
        </div>

      </div>
    </div>
  );
};

export default DesignTemplateT19;
