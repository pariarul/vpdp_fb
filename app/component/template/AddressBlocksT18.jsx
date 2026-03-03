const AddressBlocksT18 = ({
 district, block, village
  ,wardCount = 12,
}) => {
  return (
    <div
      className="w-[794px] h-[1122px] mx-auto bg-white p-8 "
    >
      <div className="grid grid-cols-2 gap-6 text-center text-sm">
        {Array.from({ length: wardCount }).map((_, index) => (
          <div
            key={index}
            className=" p-4 leading-6 rounded-sm"
          >
            <p className="  text-base">
             {village}  ஊராட்சி
            </p>
            <p>வார்டு உறுப்பினர் (வார்டு எண் - {index + 1})</p>
            <p>{block} ஊராட்சி ஒன்றியம்</p>
            <p>{district} மாவட்டம்</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddressBlocksT18;
