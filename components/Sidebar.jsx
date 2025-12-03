
import { RightArrowIcon } from "./Icons"
import { GetIconByName } from "./SidebarIcon"

function Sidebar() {
    const sidebarLinks = [
    { label: "dashboard", icon: "home" },
    { label: "host", icon: "host" },
    { label: "users",icon: "user" },
    { label: "agencies",icon: "agency" },
    { label: "coin management",icon: "coin" },
    { label: "transaction history",icon: "history" },
    { label: "live streams",icon: "streaming" },
    { label: "moderation",icon: "moderation" },
    { label: "analytics",icon: "analytics" },
    { label: "finance",icon: "finance" },
    { label: "pk masters",icon: "host" },
    { label: "kyc centre",icon: "host" },
    { label: "salary target" ,icon: "host"},
    { label: "gifts & assets",icon: "host" },
    { label: "settings",icon: "host" },
  ]

  return (
    <>
      <aside className="py-5 shadow-[0px_2px_11.9px_0px_rgba(43,43,43,0.09)]">
        <ul className="px-1.5 rounded-lg text-xl/none font-medium text-[#181717] grid gap-7.5">
          {sidebarLinks.map((link, idx) => 
            <li key={idx} className="flex items-center gap-2 px-2">
              <span><GetIconByName name={link.icon}/></span>
              {link.label}
            </li>
          )}
        </ul>

        <button className="mt-12 w-full px-4 text-2xl/none font-medium flex items-center justify-between">
          Data Store
          <span><RightArrowIcon /></span>
        </button>
      </aside>
    </>
  )
}

export default Sidebar