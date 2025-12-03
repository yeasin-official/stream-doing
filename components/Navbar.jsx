import { LogoutIcon } from "./Icons"
import Logo from "./Logo"

function Navbar() {

  return (
    <nav className="px-12.5 pt-15 pb-4 flex items-center justify-between shadow-[0_8px_17.9px_0_rgba(0,0,0,0.06)]">
        <Logo />
        <button className="text-[#BE8283] text-xl/none font-medium flex items-center gap-2.5 cursor-pointer">
            <LogoutIcon />
            Logout
        </button>
    </nav>
  )
}

export default Navbar