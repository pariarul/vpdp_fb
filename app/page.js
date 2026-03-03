"use client";

import { useRef, useState } from "react";

import LocationSelector from "./component/search/LocationSelector";
import AddressBlocksT18 from "./component/template/AddressBlocksT18";
import AnnualPlanTableT16 from "./component/template/AnnualPlanTableT16";
import DesignTemplateT19 from "./component/template/DesignTemplateT19";
import FinancialSourcesTableT15 from "./component/template/FinancialSourcesTableT15";
import GramaSabhT2 from "./component/template/GramaSabhaT2";
import GramaSabhaT3 from "./component/template/GramaSabhaT3";
import KurippugalTablepart1T10 from "./component/template/KurippugalTablepart1T10";
import KurippugalTablePart2T11 from "./component/template/KurippugalTablePart2T11";
import KurippugalTablePart3T12 from "./component/template/KurippugalTablePart3T12";
import KurippugalTablePart4T13 from "./component/template/KurippugalTablePart4T13";
import KurippugalTablePart5T14 from "./component/template/KurippugalTablePart5T14";
import SDGPosterT20 from "./component/template/SDGPosterT20";
import SimpleRegisterTableT17 from "./component/template/SimpleRegisterTableT17";
import VillageDetailsT5 from "./component/template/VillageDetailsT5";
import VillageDetailsTable1T6 from "./component/template/VillageDetailsTable1T6";
import VillageDetailsTable2T7 from "./component/template/VillageDetailsTable2T7";
import VillageMapT4 from "./component/template/VillageMapT4";
import VillagePanchayatT1 from "./component/template/VillagePanchayatT1";
import VillagePlanApprovaT8 from "./component/template/VillagePlanApprovaT8";
import VillageSummaryDetailsT9 from "./component/template/VillageSummaryDetailsT9";

export default function Page() {
  const [selected, setSelected] = useState({
    district: "",
    block: "",
    village: "",
  });

  const printRef = useRef(null);

  const handlePrint = () => {
    window.print(); // WINDOWS PRINT
  };

  return (
    <div className="p-4">

      {/* ===== CONTROLS (HIDDEN DURING PRINT) ===== */}
      <div className="no-print space-y-3 mb-4">
        <LocationSelector onChange={setSelected} />

        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-black text-white rounded text-sm "
        >
           Save as PDF
        </button>
      </div>

      {/* ===== PRINT CONTENT ===== */}
      <div ref={printRef} className="print-area bg-white">

        <div className="page-break">
          <VillagePanchayatT1
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break"><GramaSabhT2 /></div>
        <div className="page-break"><GramaSabhaT3 /></div>

        <div className="page-break">
          <VillageMapT4 village={selected.village} />
        </div>

        <div className="page-break">
          <VillageDetailsT5
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break">
          <VillageDetailsTable1T6
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break"><VillageDetailsTable2T7 /></div>

        <div className="page-break">
          <VillagePlanApprovaT8 village={selected.village} />
        </div>

        <div className="page-break">
          <VillageSummaryDetailsT9
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break">
          <KurippugalTablepart1T10 village={selected.village} />
        </div>

        <div className="page-break"><KurippugalTablePart2T11 /></div>
        <div className="page-break"><KurippugalTablePart3T12 /></div>
        <div className="page-break"><KurippugalTablePart4T13 /></div>
        <div className="page-break"><KurippugalTablePart5T14 /></div>
        <div className="page-break"><FinancialSourcesTableT15 /></div>
        <div className="page-break"><AnnualPlanTableT16 /></div>

        <div className="page-break">
          <SimpleRegisterTableT17
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break">
          <AddressBlocksT18
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break">
          <DesignTemplateT19
            district={selected.district}
            block={selected.block}
            village={selected.village}
          />
        </div>

        <div className="page-break"><SDGPosterT20 /></div>

      </div>
    </div>
  );
}