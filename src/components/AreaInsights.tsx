"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";

export default function AreaInsights() {
  const [activeTab, setActiveTab] = useState("crime");

  const tabs = [
    { id: "crime", label: "Crime Rate", icon: "🚔" },
    { id: "air", label: "Air Quality", icon: "💨" },
    { id: "water", label: "Water Quality", icon: "💧" },
    { id: "access", label: "Accessibility", icon: "🏗" },
  ];

  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2.5 mb-5">
        <span className="w-1 h-5 bg-primary rounded-sm inline-block"></span>
        Area Insights
      </h3>

      {/* TABS */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? "border-primary text-primary bg-primary-light"
                : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      {/* ===================== CRIME RATE ===================== */}
      {activeTab === "crime" && (
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <div className="text-[15px] font-semibold text-gray-900">Crime Safety Index — Madhurawada</div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">Low Risk · 82/100</span>
          </div>
          {/* Progress bar */}
          <div className="bg-[#e8e0d8] rounded h-2 mb-1.5 overflow-hidden">
            <div className="h-full rounded bg-gradient-to-r from-green-400 to-green-700" style={{ width: "82%" }}></div>
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 mb-5">
            <span>High Risk</span><span>Low Risk</span>
          </div>

          {/* Sub-metrics */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-green-600">0.8</div>
              <div className="text-[11px] text-gray-500">Violent Crime / 1K</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-green-600">4.2</div>
              <div className="text-[11px] text-gray-500">Property Crime / 1K</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-green-600">92%</div>
              <div className="text-[11px] text-gray-500">Feel Safe at Night</div>
            </div>
          </div>

          {/* Breakdown + Source */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
            <div>
              <div className="text-xs text-gray-500 font-semibold mb-2">Crime Type Breakdown</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-[13px] text-gray-700 w-28 shrink-0">Theft / Burglary</span>
                  <div className="flex-1 bg-[#e8e0d8] rounded h-1.5"><div className="h-full rounded bg-orange-500" style={{ width: "22%" }}></div></div>
                  <span className="text-xs text-gray-500 w-12 text-right">Low</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[13px] text-gray-700 w-28 shrink-0">Vehicle Crime</span>
                  <div className="flex-1 bg-[#e8e0d8] rounded h-1.5"><div className="h-full rounded bg-green-500" style={{ width: "15%" }}></div></div>
                  <span className="text-xs text-gray-500 w-12 text-right">Very Low</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[13px] text-gray-700 w-28 shrink-0">Violent Crime</span>
                  <div className="flex-1 bg-[#e8e0d8] rounded h-1.5"><div className="h-full rounded bg-green-500" style={{ width: "8%" }}></div></div>
                  <span className="text-xs text-gray-500 w-12 text-right">Very Low</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-semibold mb-2">Source Comparison</div>
              <div className="text-[13px] text-gray-700 flex items-center gap-1.5">
                <BarChart3 size={14} className="text-blue-500" /> <span className="font-semibold text-primary">Visakhapatnam Police Data (2024)</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">Ranked <strong className="text-green-600">#2 safest</strong> neighborhood in Vizag North out of 15 precincts.</div>
              <div className="text-xs text-gray-500 mt-1.5">45% lower crime rate than Vizag city average.</div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200 text-[11px] text-gray-500 leading-relaxed">
            Data sourced from Visakhapatnam Police Crime Statistics Report 2024, National Crime Records Bureau (NCRB), and resident survey data. Safety index is updated quarterly.
          </div>
        </div>
      )}

      {/* ===================== AIR QUALITY ===================== */}
      {activeTab === "air" && (
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <div className="text-[15px] font-semibold text-gray-900">Air Quality Index (AQI) — Real-time</div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-700">Moderate · AQI 78</span>
          </div>
          {/* Progress bar */}
          <div className="bg-[#e8e0d8] rounded h-2 mb-1.5 overflow-hidden">
            <div className="h-full rounded bg-gradient-to-r from-orange-400 to-orange-600" style={{ width: "52%" }}></div>
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 mb-5">
            <span>0 — Good</span><span>100 — Moderate</span><span>300+ — Hazardous</span>
          </div>

          {/* Sub-metrics */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-orange-600">78</div>
              <div className="text-[11px] text-gray-500">Overall AQI</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-orange-600">42 µg</div>
              <div className="text-[11px] text-gray-500">PM2.5</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-lg font-bold text-green-600">28 µg</div>
              <div className="text-[11px] text-gray-500">PM10</div>
            </div>
          </div>

          {/* Extra pollutant details */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-sm font-bold text-green-600">0.04 ppm</div>
              <div className="text-[11px] text-gray-500">CO Level</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-sm font-bold text-green-600">12 ppb</div>
              <div className="text-[11px] text-gray-500">NO₂</div>
            </div>
            <div className="bg-white rounded-lg p-2.5 text-center border border-gray-200">
              <div className="text-sm font-bold text-orange-600">38 ppb</div>
              <div className="text-[11px] text-gray-500">Ozone (O₃)</div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-[13px] text-orange-800 mb-3">
            ⚠️ Moderate: Acceptable for most, but sensitive individuals (asthma, elderly) may experience mild effects.
          </div>

          <div className="pt-3 border-t border-gray-200 text-[11px] text-gray-500 leading-relaxed">
            AQI measured via CPCB (Central Pollution Control Board) stations at Madhurawada & Rushikonda. Coastal properties benefit from sea breezes that typically reduce PM2.5 by 15–20% compared to inland areas.
          </div>
        </div>
      )}

      {/* ===================== WATER QUALITY ===================== */}
      {activeTab === "water" && (
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <div className="text-[15px] font-semibold text-gray-900">Water Quality Index (WQI)</div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">Good · 86/100</span>
          </div>
          {/* Progress bar */}
          <div className="bg-[#e8e0d8] rounded h-2 mb-1.5 overflow-hidden">
            <div className="h-full rounded bg-gradient-to-r from-green-400 to-green-700" style={{ width: "86%" }}></div>
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 mb-5">
            <span>Unfit (0)</span><span>Excellent (100)</span>
          </div>

          {/* Water params grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white rounded-lg p-3.5 border border-gray-200">
              <div className="text-xs text-gray-500 uppercase tracking-wider">pH Level</div>
              <div className="text-xl font-bold text-green-600 mt-1">7.4</div>
              <div className="text-xs text-gray-500 mt-0.5">Ideal: 6.5 – 8.5 ✅</div>
            </div>
            <div className="bg-white rounded-lg p-3.5 border border-gray-200">
              <div className="text-xs text-gray-500 uppercase tracking-wider">TDS (ppm)</div>
              <div className="text-xl font-bold text-green-600 mt-1">180</div>
              <div className="text-xs text-gray-500 mt-0.5">WHO limit: 500 ppm ✅</div>
            </div>
            <div className="bg-white rounded-lg p-3.5 border border-gray-200">
              <div className="text-xs text-gray-500 uppercase tracking-wider">Turbidity</div>
              <div className="text-xl font-bold text-green-600 mt-1">0.8 NTU</div>
              <div className="text-xs text-gray-500 mt-0.5">Limit: 5 NTU ✅</div>
            </div>
            <div className="bg-white rounded-lg p-3.5 border border-gray-200">
              <div className="text-xs text-gray-500 uppercase tracking-wider">Coliform Bacteria</div>
              <div className="text-xl font-bold text-green-600 mt-1">ND</div>
              <div className="text-xs text-gray-500 mt-0.5">Not Detected ✅</div>
            </div>
          </div>

          {/* Water Availability */}
          <div className="text-[13px] font-semibold text-gray-900 mb-2.5">Water Availability & Access</div>
          <div className="grid grid-cols-2 gap-2.5 mb-3">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-[11px] text-gray-500">Supply Hours / Day</div>
              <div className="text-xl font-bold text-green-600 mt-0.5">22 hrs</div>
              <div className="text-[11px] text-gray-500">Near continuous</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-[11px] text-gray-500">Source</div>
              <div className="text-base font-bold text-green-600 mt-0.5">GVMC Piped</div>
              <div className="text-[11px] text-gray-500">Municipal + Treated</div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-200 text-[11px] text-gray-500 leading-relaxed">
            Data from GVMC (Greater Visakhapatnam Municipal Corporation) water testing report Q1 2025. Madhurawada locality consistently scores among the highest for water quality in the city.
          </div>
        </div>
      )}

      {/* ===================== ACCESSIBILITY ===================== */}
      {activeTab === "access" && (
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <div className="text-[15px] font-semibold text-gray-900">Livability & Accessibility Score</div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">Excellent · 91/100</span>
          </div>
          {/* Progress bar */}
          <div className="bg-[#e8e0d8] rounded h-2 mb-1.5 overflow-hidden">
            <div className="h-full rounded bg-gradient-to-r from-green-400 to-green-700" style={{ width: "91%" }}></div>
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 mb-5">
            <span>Poor</span><span>Average</span><span>Excellent</span>
          </div>

          {/* Walk + Transit Scores */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <div className="text-xs text-gray-500">Walk Score</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-xl font-bold text-green-600">88</div>
                <div className="text-xs text-gray-500">Very Walkable</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-gray-200">
              <div className="text-xs text-gray-500">Transit Score</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="text-xl font-bold text-orange-500">74</div>
                <div className="text-xs text-gray-500">Excellent Transit</div>
              </div>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="text-[13px] font-semibold text-gray-900 mb-2.5">Infrastructure Availability</div>
          <div className="space-y-2">
            {[
              { icon: "🏥", name: "GVP Hospital", dist: "0.5 km" },
              { icon: "🏫", name: "Oakridge International", dist: "1.2 km" },
              { icon: "🛒", name: "Metro Mall / D-Mart", dist: "0.8 km" },
              { icon: "🏏", name: "ACA-VDCA Stadium", dist: "1.5 km" },
              { icon: "🏥", name: "Ujjwal Hospital", dist: "1.2 km" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center text-[13px]">
                <span className="text-gray-700">{item.icon} {item.name}</span>
                <span className="text-green-600 font-semibold">{item.dist}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200 text-[11px] text-gray-500 leading-relaxed">
            Accessibility score combines walk score, public transit access, road connectivity, and proximity to essential services. Madhurawada ranks in the top 10% of Vizag neighborhoods.
          </div>
        </div>
      )}
    </div>
  );
}
