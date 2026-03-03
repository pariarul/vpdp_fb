import React from "react";

const VillageMapT4= ({ village }) => {
  return (
    <div className="w-[794px] h-[1123px] mx-auto my-6 p-8 bg-white ">

      {/* Header Title */}
      <h2 className="text-center font-bold mb-4 text-2xl">
       <span className="text-black"> {village}</span>  கிராம ஊராட்சி வரலாறு
      </h2>

      {/* Big Border Box */}
      <div className="border-2 border-black h-[1000px]">
        {/* Future: map / image / content goes here */}
      </div>

    </div>
  );
};

export default VillageMapT4;
