import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Search, MapPin, Bed, Bath, Square, Phone, Heart } from "lucide-react";

export default function Home() {
  const properties = [
    {
      id: "srimukha-avenue",
      title: "2 BHK Flat in Srimukha Avenue",
      price: "₹45.00 Lac",
      location: "Srimukha Avenue, Madhurawada, Vizag",
      beds: 2,
      baths: 2,
      sqft: 1050,
      image: "/images/srimukha venue.jpg",
      badge: "Verified",
      agent: "MR Properties Exclusive",
    },
    {
      id: "raja-rajeswari",
      title: "2 BHK Flat in Raja Rajeswari Residency",
      price: "₹42.50 Lac",
      location: "Near IT Hub, Madhurawada, Vizag",
      beds: 2,
      baths: 2,
      sqft: 1050,
      image: "/images/rajeswari-main.jpg",
      badge: "Hot Deal",
      badgeColor: "bg-primary text-white",
      agent: "Srinivasa Rao",
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* HERO */}
      <div 
        className="relative py-20 px-6 text-center text-white"
        style={{
          background: "linear-gradient(rgba(30,58,138,0.8), rgba(30,58,138,0.9)), url('/images/srimukha venue.jpg') center/cover"
        }}
      >
        <h1 className="font-serif text-5xl font-bold mb-4">Find Your Dream Home in Vizag</h1>
        <p className="text-lg text-white/90 mb-10">Discover premium verified properties across top localities</p>
        
        <div className="max-w-4xl mx-auto bg-white p-3 rounded-2xl flex gap-3 shadow-2xl items-center flex-wrap">
          <select className="flex-1 min-w-[150px] p-3 border border-gray-200 rounded-lg text-gray-900 bg-white outline-none focus:border-primary font-medium">
            <option>Visakhapatnam</option>
          </select>
          <input 
            type="text" 
            className="flex-[2] min-w-[200px] p-3 border border-gray-200 rounded-lg text-gray-900 bg-white outline-none focus:border-primary font-medium placeholder:text-gray-400" 
            placeholder="Search by locality, project, or landmark (e.g. Madhurawada)" 
            defaultValue="Madhurawada" 
          />
          <select className="flex-1 min-w-[150px] p-3 border border-gray-200 rounded-lg text-gray-900 bg-white outline-none focus:border-primary font-medium">
            <option>Apartments/Flats</option>
            <option>Independent House</option>
            <option>Villa</option>
            <option>Plots</option>
          </select>
          <button className="bg-secondary text-gray-900 border-none py-3 px-8 rounded-lg text-base font-bold cursor-pointer transition-colors hover:bg-[#c2a033] flex items-center justify-center gap-2">
            <Search size={18} /> Search
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto my-10 px-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        
        {/* SIDEBAR FILTERS */}
        <aside className="bg-white p-6 rounded-xl border border-gray-200 h-fit lg:sticky top-[90px]">
          <div className="text-lg font-bold text-gray-900 mb-5 flex items-center justify-between">
            Filters <span className="text-sm text-primary cursor-pointer font-medium">Clear All</span>
          </div>

          <div className="mb-6">
            <span className="text-sm font-semibold text-gray-900 mb-3 block">Locality in Vizag</span>
            {["Madhurawada", "MVP Colony", "Seethammadhara", "Rushikonda", "Gajuwaka"].map((loc, i) => (
              <label key={loc} className="flex items-center gap-2.5 mb-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked={i === 0} /> 
                <span className="text-sm text-foreground">{loc}</span>
              </label>
            ))}
          </div>

          <div className="mb-6">
            <span className="text-sm font-semibold text-gray-900 mb-3 block">Budget (₹)</span>
            <div className="flex gap-2.5 items-center">
              <input type="number" placeholder="Min" defaultValue="3000000" className="w-full p-2 border border-gray-200 rounded-md text-sm outline-none" />
              <span className="text-gray-500">-</span>
              <input type="number" placeholder="Max" defaultValue="8000000" className="w-full p-2 border border-gray-200 rounded-md text-sm outline-none" />
            </div>
          </div>

          <div className="mb-6">
            <span className="text-sm font-semibold text-gray-900 mb-3 block">BHK Type</span>
            {["1 BHK", "2 BHK", "3 BHK", "4+ BHK"].map((type, i) => (
              <label key={type} className="flex items-center gap-2.5 mb-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked={i === 1} /> 
                <span className="text-sm text-foreground">{type}</span>
              </label>
            ))}
          </div>

          <div className="mb-6">
            <span className="text-sm font-semibold text-gray-900 mb-3 block">Property Status</span>
            {["Ready to Move", "Under Construction"].map((status, i) => (
              <label key={status} className="flex items-center gap-2.5 mb-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-primary" defaultChecked={i === 0} /> 
                <span className="text-sm text-foreground">{status}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* LISTINGS */}
        <main>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Properties for Sale in Madhurawada, Vizag</h2>
              <div className="text-sm text-gray-500 mt-1">Showing 2 verified results</div>
            </div>
            <select className="p-2 px-4 border border-gray-200 rounded-lg text-sm bg-white outline-none">
              <option>Relevance</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {properties.map((prop) => (
              <Link href={`/properties/${prop.id}`} key={prop.id} className="bg-white rounded-xl overflow-hidden border border-gray-200 flex flex-col cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary group">
                <div className="h-[220px] relative overflow-hidden">
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider z-10 shadow-sm ${prop.badgeColor || 'bg-secondary text-gray-900'}`}>
                    {prop.badge}
                  </span>
                  <Image 
                    src={prop.image} 
                    alt={prop.title} 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="font-serif text-2xl font-bold text-primary mb-2">{prop.price}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-1.5 leading-snug">{prop.title}</h3>
                  <div className="text-[13px] text-gray-500 mb-4 flex items-center gap-1.5">
                    <MapPin size={14} className="text-primary"/> {prop.location}
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                      <Bed size={16} className="text-gray-400" /> {prop.beds} <span className="text-gray-400">Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                      <Bath size={16} className="text-gray-400" /> {prop.baths} <span className="text-gray-400">Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                      <Square size={16} className="text-gray-400" /> {prop.sqft} <span className="text-gray-400">Sq.Ft</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center py-3.5 px-5 bg-gray-50 border-t border-gray-200 text-[13px]">
                  <div className="font-semibold text-gray-900 flex items-center gap-2">
                    {prop.agent.includes("Exclusive") ? "⭐" : "👤"} {prop.agent}
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-primary-light text-primary border-none w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-colors hover:bg-primary hover:text-white">
                      <Phone size={16} />
                    </button>
                    <button className="bg-primary-light text-primary border-none w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-colors hover:bg-primary hover:text-white">
                      <Heart size={16} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
