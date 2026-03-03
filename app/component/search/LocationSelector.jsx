"use client";

import { useEffect, useState } from "react";
import { ref, get } from "firebase/database";
import { db } from "../../../firebase";

/* ================= HELPERS ================= */

const clean = (v = "") => v.replace(/\t/g, "").trim();

const normalize = (v = "") =>
  v.replace(/\t/g, "").replace(/\s+/g, "").normalize("NFC");

/* ================= COMPONENT ================= */

export default function LocationSelector({ onChange }) {
  const [data, setData] = useState([]);
  const [district, setDistrict] = useState("");
  const [block, setBlock] = useState("");
  const [village, setVillage] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const snapshot = await get(ref(db, "vpdp_26"));
        if (!snapshot.exists()) return;

        const raw = snapshot.val();
        const cleaned = Object.values(raw).map((r) => ({
          ...r,
          dst_t_name: clean(r.dst_t_name),
          dst_e_name: clean(r.dst_e_name),
          blk_t_name: clean(r.blk_t_name),
          blk_e_name: clean(r.blk_e_name),
          pts_t_name: clean(r.pts_t_name),
          pts_e_name: clean(r.pts_e_name),
        }));

        setData(cleaned);
      } catch (err) {
        console.error("Firebase error:", err);
      }
    };

    loadData();
  }, []);

  const districts = [
    ...new Set(
      data
        .filter((r) => {
          if (!search) return true;
          return (
            normalize(r.dst_t_name).includes(normalize(search)) ||
            normalize(r.dst_e_name).includes(normalize(search))
          );
        })
        .map((r) => r.dst_t_name)
    ),
  ];

  const blocks = [
    ...new Set(
      data
        .filter((r) => r.dst_t_name === district)
        .map((r) => r.blk_t_name)
        .filter(Boolean)
    ),
  ];

  const villages = [
    ...new Set(
      data
        .filter(
          (r) =>
            r.dst_t_name === district &&
            r.blk_t_name === block
        )
        .map((r) => r.pts_t_name)
        .filter(Boolean)
    ),
  ];

  useEffect(() => {
    onChange?.({ district, block, village });
  }, [district, block, village]);

  return (
    <div className="flex justify-center px-3 py-6 bg-white">
      <div className="w-full max-w-sm border border-black rounded-xl p-4 space-y-3">

        {/* HEADER */}
        <div className="text-center border-b border-black pb-2">
          <h2 className="text-sm font-semibold">VPDP - 2026</h2>
          <p className="text-[11px] text-gray-600">
            Select administrative unit
          </p>
        </div>

        {/* SEARCH */}
        <input
          placeholder="Search district (Tamil / English)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm px-3 py-2 border border-black rounded-md"
        />

        {/* DISTRICT */}
        <select
          value={district}
          onChange={(e) => {
            setDistrict(e.target.value);
            setBlock("");
            setVillage("");
          }}
          className="w-full text-sm px-3 py-2 border border-black rounded-md"
        >
          <option value="">District</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* BLOCK */}
        <select
          value={block}
          disabled={!district}
          onChange={(e) => {
            setBlock(e.target.value);
            setVillage("");
          }}
          className="w-full text-sm px-3 py-2 border border-black rounded-md disabled:opacity-50"
        >
          <option value="">Block</option>
          {blocks.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        {/* VILLAGE */}
        <select
          value={village}
          disabled={!block}
          onChange={(e) => setVillage(e.target.value)}
          className="w-full text-sm px-3 py-2 border border-black rounded-md disabled:opacity-50"
        >
          <option value="">Village / PTS</option>
          {villages.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>

        {/* PREVIEW */}
        {(district || block || village) && (
          <div className="pt-2 border-t border-black text-xs space-y-1">
            <div><b>D:</b> {district || "-"}</div>
            <div><b>B:</b> {block || "-"}</div>
            <div><b>V:</b> {village || "-"}</div>
          </div>
        )}

      </div>
    </div>
  );
}