import Link from "next/link";
import Navbar from "@/components/Navbar";
import AreaInsights from "@/components/AreaInsights";
import PropertyGallery from "@/components/PropertyGallery";
import { MapPin, Bed, Bath, Square, ArrowLeft, CheckCircle2 } from "lucide-react";

const properties: Record<string, {
  title: string; price: string; priceSub: string; location: string;
  beds: number; baths: number; sqft: number; status: string; age: string; floor: string;
  images: string[]; description: string[]; amenities: string[];
  details: { label: string; value: string }[];
  nearby: { icon: string; name: string; dist: string }[];
  agent: string; agentTitle: string;
  emi: { label: string; value: string }[];
  emiTotal: string;
}> = {
  "srimukha-avenue": {
    title: "2 BHK Flat for Sale in Srimukha Avenue",
    price: "₹45.00 Lac",
    priceSub: "₹4,285 / sq ft | Price Negotiable",
    location: "Srimukha Avenue, Madhurawada, Visakhapatnam",
    beds: 2, baths: 2, sqft: 1050, status: "Ready to Move", age: "0-1 Yr", floor: "3rd",
    images: ["/images/srimukha venue.jpg", "/images/srimukha venue2.jpg"],
    description: [
      "This beautiful 2 BHK flat in Madhurawada, Visakhapatnam is situated in Srimukha Avenue, an excellent and peaceful community. The flat has a 40.0 Feet wide facing road, ensuring good accessibility and ventilation.",
      "Containing 2 bedroom(s) and well-designed spaces, this flat is spread over an area of 1050 sq.ft. The residential building has 15 floors in total and the flat for sale is located on the 3rd floor. The property comes fully furnished with quality woodwork already done, making it ready to move in.",
      "The flat offers a comfortable lifestyle with essential amenities including full power backup (generator), lift, and open car parking. There are no water problems in this locality, with 24x7 water supply available from borewell and tank sources."
    ],
    amenities: ["Lift(s)", "Maintenance Staff", "Park", "Visitor Parking", "Municipal Water", "Borewell/Tank", "24/7 Security", "CCTV Surveillance", "Play Area", "Bike Parking"],
    details: [
      { label: "Type", value: "Residential Apartment" }, { label: "Status", value: "Ready to Move" },
      { label: "Facing", value: "East Facing" }, { label: "Furnishing", value: "Furnished" },
      { label: "Parking", value: "1 Open Car Park" }, { label: "Floor", value: "3rd of 15 Floors" },
      { label: "Society", value: "Srimukha Avenue" }, { label: "Ownership", value: "Freehold / Approved" },
      { label: "RERA ID", value: "P51900012345" },
    ],
    nearby: [
      { icon: "🏥", name: "GVP Hospital", dist: "0.5 km · 2 min drive" },
      { icon: "🏥", name: "Ujjwal Hospital", dist: "1.2 km · 5 min" },
      { icon: "🛍️", name: "Metro Mall / Reliance Smart", dist: "1.5 km · 6 min" },
      { icon: "🛒", name: "D-Mart Madhurawada", dist: "0.8 km · 3 min" },
      { icon: "🏏", name: "ACA-VDCA Stadium", dist: "1.5 km · 5 min" },
      { icon: "🏖️", name: "Rushikonda Beach", dist: "4.5 km · 12 min" },
      { icon: "🎓", name: "GITAM University", dist: "4.0 km · 10 min" },
    ],
    agent: "Srinivasa Rao", agentTitle: "Owner / MR Verified",
    emi: [
      { label: "Property Price", value: "₹45.00 Lac" }, { label: "Down Payment (20%)", value: "₹9.00 Lac" },
      { label: "Loan Amount", value: "₹36 Lac" }, { label: "Interest Rate", value: "8.5% p.a." },
      { label: "Tenure", value: "15 years" },
    ],
    emiTotal: "EMI ≈ ₹35,942 / month",
  },
  "raja-rajeswari": {
    title: "2 BHK Flat for Sale in Raja Rajeswari Residency",
    price: "₹42.50 Lac",
    priceSub: "₹4,047 / sq ft | Price Negotiable",
    location: "Near IT Hub, Madhurawada, Visakhapatnam",
    beds: 2, baths: 2, sqft: 1050, status: "Ready to Move", age: "0-1 Yr", floor: "3rd",
    images: ["/images/rajeswari-main.jpg", "/images/rajeswari-living.jpg", "/images/rajeswari-kitchen.jpg", "/images/rajeswari-exterior.jpg"],
    description: [
      "Welcome to Raja Rajeswari Residency, a meticulously designed 2 BHK apartment in Madhurawada. Boasting a modern layout, this property ensures ample natural light and cross-ventilation.",
      "The community is secure and well-maintained, offering a peaceful environment just minutes away from the bustling IT hub. The flat is spread over 1050 sq.ft with quality furnishing.",
      "The flat offers a comfortable lifestyle with essential amenities including full power backup, lift, and covered parking. 24x7 water supply available from borewell and municipal sources."
    ],
    amenities: ["Covered Parking", "CCTV Surveillance", "Borewell & Municipal Water", "Lift Available", "100% Vastu", "Spacious Balcony", "24/7 Security", "Play Area", "Maintenance Staff", "Visitor Parking"],
    details: [
      { label: "Type", value: "Residential Apartment" }, { label: "Status", value: "Ready to Move" },
      { label: "Facing", value: "East Facing" }, { label: "Furnishing", value: "Semi-Furnished" },
      { label: "Parking", value: "1 Covered Car Park" }, { label: "Floor", value: "3rd of 12 Floors" },
      { label: "Society", value: "Raja Rajeswari Residency" }, { label: "Ownership", value: "Freehold / Approved" },
      { label: "RERA ID", value: "P51900012346" },
    ],
    nearby: [
      { icon: "🏥", name: "Ujjwal Hospital", dist: "0.3 km · 2 min" },
      { icon: "🏥", name: "GVP Hospital", dist: "0.8 km · 3 min drive" },
      { icon: "🛒", name: "D-Mart Madhurawada", dist: "0.8 km · 3 min" },
      { icon: "🛍️", name: "Metro Mall / Reliance Smart", dist: "1.5 km · 6 min" },
      { icon: "🏏", name: "ACA-VDCA Stadium", dist: "1.5 km · 5 min" },
      { icon: "🏖️", name: "Rushikonda Beach", dist: "2.0 km · 8 min" },
      { icon: "🎓", name: "GITAM University", dist: "4.0 km · 10 min" },
    ],
    agent: "Srinivasa Rao", agentTitle: "Owner / MR Verified",
    emi: [
      { label: "Property Price", value: "₹42.50 Lac" }, { label: "Down Payment (20%)", value: "₹8.50 Lac" },
      { label: "Loan Amount", value: "₹34 Lac" }, { label: "Interest Rate", value: "8.5% p.a." },
      { label: "Tenure", value: "15 years" },
    ],
    emiTotal: "EMI ≈ ₹33,946 / month",
  },
};

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id as keyof typeof properties;
  const p = properties[id];

  if (!p) {
    return (<div className="min-h-screen flex flex-col"><Navbar /><div className="flex-1 flex items-center justify-center"><h1 className="text-2xl font-bold">Property not found</h1></div></div>);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 w-full pt-4">
        {/* Breadcrumb */}
        <div className="text-[13px] text-gray-500 mb-4">
          <Link href="/" className="hover:text-primary">Home</Link> &gt; Vizag &gt; Madhurawada &gt; <span className="text-primary">{p.title}</span>
        </div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-7">

          {/* ===== LEFT COLUMN ===== */}
          <div>
            {/* GALLERY */}
            <PropertyGallery images={p.images} title={p.title} />

            {/* TITLE SECTION */}
            <div className="bg-white rounded-xl p-6 md:p-8 mt-4 shadow-sm border border-gray-200">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Verified by MR Properties</span>
                    <span className="text-xs text-gray-500 font-medium">Posted 2 days ago</span>
                  </div>
                  <h1 className="font-serif text-2xl md:text-[28px] font-extrabold text-gray-900 leading-tight">{p.title}</h1>
                  <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-1.5"><MapPin size={14} className="text-primary" /> {p.location}</div>
                  <div className="text-[13px] text-green-600 font-semibold mt-2.5 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_theme(colors.green.500)]"></span>
                    14 people viewed this in the last 24 hours
                  </div>
                </div>
                <div className="text-left md:text-right">
                  <div className="font-serif text-3xl md:text-[32px] font-extrabold text-primary">{p.price}</div>
                  <div className="text-[13px] text-gray-500">{p.priceSub}</div>
                </div>
              </div>
              {/* Stats row */}
              <div className="flex gap-0 mt-6 bg-primary-light rounded-xl p-5">
                {[
                  { val: String(p.beds), label: "Bedrooms" }, { val: String(p.baths), label: "Bathrooms" },
                  { val: p.sqft.toLocaleString(), label: "Sq Ft" }, { val: p.age, label: "Property Age" },
                  { val: p.floor, label: "Floor" },
                ].map((s, i, arr) => (
                  <div key={i} className={`flex-1 text-center ${i < arr.length - 1 ? "border-r border-gray-300" : ""}`}>
                    <div className="text-xl font-bold text-gray-900">{s.val}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
              {/* Action row */}
              <div className="flex gap-2.5 mt-5 flex-wrap">
                <button className="flex-1 bg-primary text-white py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 cursor-pointer hover:opacity-90">📞 Contact Agent</button>
                <button className="bg-green-500 text-white py-2.5 px-5 rounded-lg font-medium text-sm flex items-center gap-2 cursor-pointer hover:opacity-90">💬 WhatsApp</button>
                <button className="bg-white text-gray-700 py-2.5 px-4 rounded-lg font-medium text-sm border border-gray-200 cursor-pointer hover:bg-gray-50">🔖 Save</button>
                <button className="bg-white text-gray-700 py-2.5 px-4 rounded-lg font-medium text-sm border border-gray-200 cursor-pointer hover:bg-gray-50">↗ Share</button>
              </div>
            </div>

            {/* PROPERTY DETAILS */}
            <div className="bg-white rounded-xl p-6 mt-4 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2.5 mb-5">
                <span className="w-1 h-5 bg-primary rounded-sm"></span> Property Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {p.details.map((d, i) => (
                  <div key={i}>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">{d.label}</div>
                    <div className="text-[15px] font-semibold text-gray-900 mt-1">{d.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ABOUT */}
            <div className="bg-white rounded-xl p-6 mt-4 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2.5 mb-5">
                <span className="w-1 h-5 bg-primary rounded-sm"></span> About this Property
              </h3>
              {p.description.map((para, i) => (
                <p key={i} className="text-[15px] text-gray-600 leading-relaxed mb-3 last:mb-0">{para}</p>
              ))}
            </div>

            {/* AMENITIES */}
            <div className="bg-white rounded-xl p-6 mt-4 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2.5 mb-5">
                <span className="w-1 h-5 bg-primary rounded-sm"></span> Features & Amenities
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {p.amenities.map((a, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2 text-[13px] font-medium flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-primary" /> {a}
                  </div>
                ))}
              </div>
            </div>

            {/* AREA INSIGHTS */}
            <div className="bg-white rounded-xl p-6 mt-4 shadow-sm border border-gray-200">
              <AreaInsights />
            </div>

            {/* NEARBY */}
            <div className="bg-white rounded-xl p-6 mt-4 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2.5 mb-5">
                <span className="w-1 h-5 bg-primary rounded-sm"></span> Nearby Places
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {p.nearby.map((n, i) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="text-xl w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm">{n.icon}</div>
                    <div>
                      <div className="text-[13px] font-semibold text-gray-900">{n.name}</div>
                      <div className="text-xs text-gray-500">{n.dist}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== RIGHT COLUMN ===== */}
          <div>
            <div className="lg:sticky top-[72px] space-y-4">
              {/* Agent Card */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-gray-200">
                  <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center text-2xl border-2 border-primary/20">👤</div>
                  <div>
                    <div className="text-base font-bold text-gray-900">{p.agent}</div>
                    <div className="text-[13px] text-gray-500">{p.agentTitle}</div>
                    <div className="text-xs text-secondary font-medium mt-0.5">Verified Seller in Madhurawada</div>
                  </div>
                </div>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold text-[15px] mb-2.5 cursor-pointer hover:opacity-90">📞 Call Agent</button>
                <button className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold text-[15px] mb-2.5 cursor-pointer hover:opacity-90">💬 WhatsApp</button>
                <button className="w-full bg-white text-gray-700 py-3 rounded-lg font-semibold text-[15px] border border-gray-200 cursor-pointer hover:bg-gray-50">📅 Schedule a Visit</button>

                <div className="border-t border-gray-200 my-5"></div>
                <div className="text-sm font-semibold text-gray-900 mb-3">Send an Enquiry</div>
                <div className="space-y-3">
                  <div><label className="text-xs text-gray-500 block mb-1">Your Name</label><input type="text" placeholder="e.g. Rahul Mehta" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-900 outline-none focus:border-primary" /></div>
                  <div><label className="text-xs text-gray-500 block mb-1">Phone Number</label><input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-900 outline-none focus:border-primary" /></div>
                  <div><label className="text-xs text-gray-500 block mb-1">Message</label><textarea rows={3} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-gray-50 text-gray-900 outline-none focus:border-primary resize-none" defaultValue="I'm interested in this property. Please share more details."></textarea></div>
                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold text-sm cursor-pointer hover:opacity-90">Send Request →</button>
                </div>
              </div>

              {/* EMI Card */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <div className="text-[15px] font-bold text-gray-900 mb-3.5">💰 EMI Estimator</div>
                {p.emi.map((e, i) => (
                  <div key={i} className="flex justify-between text-[13px] mb-2">
                    <span className="text-gray-500">{e.label}</span>
                    <span className="font-semibold text-gray-900">{e.value}</span>
                  </div>
                ))}
                <div className="bg-primary text-white text-center rounded-lg py-3 mt-3 text-lg font-bold">{p.emiTotal}</div>
                <div className="text-[11px] text-gray-500 text-center mt-1.5">*Indicative estimate. Consult your bank for exact rates.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
