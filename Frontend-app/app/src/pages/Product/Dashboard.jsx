
import { useMemo, useState } from "react";
import {
  Search, LayoutDashboard, Package, Layers,
  Warehouse, ShoppingCart, Receipt, Truck,
  Users, Store, Building2, Handshake, Wallet,
  UserRound, Wrench, ChartNoAxesCombined,
  CreditCard, ShieldCheck, Car, CalendarDays,
  Megaphone, Settings, ClipboardList, Coffee,
  ArrowUpRight, Bell, Menu, X, FileText,
  ScanBarcode, Headphones, DoorOpen, Trash2,
  ChevronRight
} from "lucide-react";

const modules = [
  // SUPERMARKET
  { title: "Product Management", desc: "Manage all supermarket products", icon: Package, color: "blue", path: "/products", group: "Supermarket" },
  { title: "Category Management", desc: "Organize product categories", icon: Layers, color: "purple", path: "/categories", group: "Supermarket" },
  { title: "Inventory Management", desc: "Monitor stock and availability", icon: Warehouse, color: "emerald", path: "/inventory", group: "Supermarket" },
  { title: "POS Billing", desc: "Manage customer billing", icon: ShoppingCart, color: "orange", path: "/billing", group: "Supermarket" },
  { title: "Invoice Management", desc: "Create and manage invoices", icon: Receipt, color: "pink", path: "/invoices", group: "Supermarket" },
  { title: "Supplier Management", desc: "Manage suppliers and orders", icon: Truck, color: "cyan", path: "/suppliers", group: "Supermarket" },
  { title: "Purchase Management", desc: "Manage purchase orders", icon: ClipboardList, color: "indigo", path: "/purchases", group: "Supermarket" },
  { title: "Customer Management", desc: "Manage customer details", icon: Users, color: "rose", path: "/customers", group: "Supermarket" },
  { title: "Barcode Scanner", desc: "Scan and identify products", icon: ScanBarcode, color: "violet", path: "/scanner", group: "Supermarket" },
  { title: "Returns & Refunds", desc: "Handle product returns", icon: Wallet, color: "amber", path: "/returns", group: "Supermarket" },
  { title: "Stock Transfers", desc: "Transfer stock between stores", icon: Truck, color: "teal", path: "/transfers", group: "Supermarket" },
  { title: "Discount Management", desc: "Manage offers and discounts", icon: Megaphone, color: "red", path: "/discounts", group: "Supermarket" },

  // MALL
  { title: "Shop Management", desc: "Manage mall shops", icon: Store, color: "blue", path: "/shops", group: "Mall" },
  { title: "Floor Management", desc: "Manage floors and locations", icon: Building2, color: "purple", path: "/floors", group: "Mall" },
  { title: "Tenant Management", desc: "Manage tenants and agreements", icon: Handshake, color: "emerald", path: "/tenants", group: "Mall" },
  { title: "Rent Management", desc: "Manage rent and collections", icon: Wallet, color: "orange", path: "/rent", group: "Mall" },
  { title: "Lease Management", desc: "Manage rental contracts", icon: FileText, color: "pink", path: "/leases", group: "Mall" },
  { title: "Parking Management", desc: "Manage vehicle parking", icon: Car, color: "cyan", path: "/parking", group: "Mall" },
  { title: "Mall Events", desc: "Manage mall events and bookings", icon: CalendarDays, color: "indigo", path: "/events", group: "Mall" },
  { title: "Food Court", desc: "Manage food court outlets", icon: Coffee, color: "rose", path: "/foodcourt", group: "Mall" },
  { title: "Advertisement", desc: "Manage advertising spaces", icon: Megaphone, color: "violet", path: "/advertisements", group: "Mall" },
  { title: "Facility Management", desc: "Manage mall facilities", icon: DoorOpen, color: "amber", path: "/facilities", group: "Mall" },

  // OPERATIONS
  { title: "Employee Management", desc: "Manage staff information", icon: UserRound, color: "blue", path: "/employees", group: "Operations" },
  { title: "Attendance Management", desc: "Track employee attendance", icon: CalendarDays, color: "purple", path: "/attendance", group: "Operations" },
  { title: "Salary Management", desc: "Manage employee salaries", icon: Wallet, color: "emerald", path: "/salary", group: "Operations" },
  { title: "Maintenance", desc: "Manage maintenance requests", icon: Wrench, color: "orange", path: "/maintenance", group: "Operations" },
  { title: "Security Management", desc: "Manage security operations", icon: ShieldCheck, color: "pink", path: "/security", group: "Operations" },
  { title: "Cleaning Management", desc: "Manage cleaning schedules", icon: Trash2, color: "cyan", path: "/cleaning", group: "Operations" },
  { title: "Help Desk", desc: "Manage customer complaints", icon: Headphones, color: "indigo", path: "/helpdesk", group: "Operations" },

  // FINANCE & REPORTS
  { title: "Sales Reports", desc: "Analyze supermarket sales", icon: ChartNoAxesCombined, color: "blue", path: "/sales-reports", group: "Finance & Reports" },
  { title: "Expense Management", desc: "Track business expenses", icon: CreditCard, color: "purple", path: "/expenses", group: "Finance & Reports" },
  { title: "Payment Management", desc: "Manage payment transactions", icon: Wallet, color: "emerald", path: "/payments", group: "Finance & Reports" },
  { title: "Financial Reports", desc: "View profit and loss reports", icon: FileText, color: "orange", path: "/financial-reports", group: "Finance & Reports" },
  { title: "User Management", desc: "Manage user access", icon: ShieldCheck, color: "pink", path: "/users", group: "Finance & Reports" },
  { title: "Settings", desc: "Configure system settings", icon: Settings, color: "slate", path: "/settings", group: "Finance & Reports" },
];

const groups = ["All Modules", "Supermarket", "Mall", "Operations", "Finance & Reports"];

const colors = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
  emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600",
  orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-600",
  pink: "bg-pink-50 text-pink-600 group-hover:bg-pink-600",
  cyan: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600",
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600",
  rose: "bg-rose-50 text-rose-600 group-hover:bg-rose-600",
  violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-600",
  amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-600",
  teal: "bg-teal-50 text-teal-600 group-hover:bg-teal-600",
  red: "bg-red-50 text-red-600 group-hover:bg-red-600",
  slate: "bg-slate-100 text-slate-600 group-hover:bg-slate-700",
};

function Dashboard() {
  const [active, setActive] = useState("All Modules");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredModules = useMemo(() => {
    return modules.filter((item) => {
      const matchesGroup =
        active === "All Modules" || item.group === active;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.desc.toLowerCase().includes(search.toLowerCase());

      return matchesGroup && matchesSearch;
    });
  }, [active, search]);

  const openModule = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 text-white p-6 transition-transform lg:translate-x-0 lg:static lg:flex lg:flex-col ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>

        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-xl font-extrabold">SUPER<span className="text-blue-400">MALL</span></h1>
            <p className="text-xs text-slate-400 mt-1">Management System</p>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>

        <p className="text-xs text-slate-500 uppercase font-bold mb-4">
          Main Menu
        </p>

        <nav className="space-y-2">
          {groups.map((group) => (
            <button
              key={group}
              onClick={() => {
                setActive(group);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm transition ${active === group ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
            >
              <LayoutDashboard size={19} />
              {group}
              <ChevronRight size={16} className="ml-auto" />
            </button>
          ))}
        </nav>

        <div className="mt-auto bg-slate-900 rounded-2xl p-4">
          <p className="font-bold text-sm">Need Help?</p>
          <p className="text-xs text-slate-400 mt-2">
            Contact system administrator for support.
          </p>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-9">

        {/* Topbar */}
        <header className="flex items-center justify-between gap-4 mb-9">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu size={25} />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Dashboard Overview
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Welcome to your Supermarket & Mall Management System
              </p>
            </div>
          </div>

          <button className="relative p-3 bg-white rounded-xl border border-slate-200">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </header>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-9">

          <StatCard title="Total Modules" value={modules.length} icon={Package} color="blue" />
          <StatCard title="Supermarket Modules" value={modules.filter(m => m.group === "Supermarket").length} icon={ShoppingCart} color="purple" />
          <StatCard title="Mall Modules" value={modules.filter(m => m.group === "Mall").length} icon={Building2} color="emerald" />
          <StatCard title="Operations Modules" value={modules.filter(m => m.group === "Operations").length} icon={Users} color="orange" />

        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex items-center gap-3">
          <Search className="text-slate-400" size={21} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search all modules..."
            className="w-full outline-none text-sm text-slate-700"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-5">
          {groups.map((group) => (
            <button
              key={group}
              onClick={() => setActive(group)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-sm font-semibold transition ${active === group ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-white text-slate-600 border hover:bg-slate-100"}`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Cards */}
        {active === "All Modules" ? (
          groups.slice(1).map((group) => {
            const items = filteredModules.filter(m => m.group === group);
            if (!items.length) return null;

            return (
              <section key={group} className="mb-10">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{group}</h3>
                    <p className="text-xs text-slate-500 mt-1">{items.length} management modules</p>
                  </div>
                  <span className="text-xs font-semibold text-blue-600">{items.length} Modules</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {items.map(item => <ModuleCard key={item.path} item={item} onOpen={openModule} />)}
                </div>
              </section>
            );
          })
        ) : (
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-5">
              {active} Modules
            </h3>
            {filteredModules.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                {filteredModules.map(item => <ModuleCard key={item.path} item={item} onOpen={openModule} />)}
              </div>
            ) : (
              <p className="text-center text-slate-500 py-16">No modules found.</p>
            )}
          </section>
        )}

      </main>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    emerald: "bg-emerald-100 text-emerald-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="text-3xl font-extrabold text-slate-800 mt-2">{value}</h3>
        </div>
        <div className={`p-4 rounded-xl ${styles[color]}`}>
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ item, onOpen }) {
  const Icon = item.icon;

  return (
    <button
      onClick={() => onOpen(item.path)}
      className="group text-left relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
    >
      <div className="flex justify-between items-start">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${colors[item.color]} group-hover:text-white`}>
          <Icon size={23} />
        </div>

        <ArrowUpRight size={19} className="text-slate-300 group-hover:text-blue-600 transition" />
      </div>

      <h4 className="font-bold text-slate-800 mt-5 group-hover:text-blue-600 transition">
        {item.title}
      </h4>

      <p className="text-xs leading-5 text-slate-500 mt-2 min-h-10">
        {item.desc}
      </p>

      <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between items-center">
        <span className="text-xs font-bold text-blue-600">Open Module</span>
        <ChevronRight size={17} className="text-slate-400 group-hover:translate-x-1 transition" />
      </div>
    </button>
  );
}

export default Dashboard;
