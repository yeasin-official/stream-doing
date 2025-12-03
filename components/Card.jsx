import { ProfileIcon } from "./Icons"

function Card({ label, stats, info }) {

  return (
    <section className="pt-4.5 pb-4 px-6.5 rounded-xl border border-white/35 shadow-[0px_2px_11.9px_0px_rgba(43,43,43,0.09)]">
        <div className="flex justify-between items-start">
            <div className="text-[#181717] grid gap-5">
                <p className="text-base/none font-medium">{label}</p>
                <h3 className="text-3xl/none font-semibold">{stats}</h3>
                {info && <p className="text-base/none font-normal text-[#00A728]">{info}</p>}
            </div>

            <div className="bg-linear-[180deg,rgba(150,98,255,42%)_0%,rgba(161,218,241,42%)_100%)] aspect-square rounded-md w-11.5 flex items-center justify-center">
                <ProfileIcon />
            </div>
        </div>
    </section>
  )
}

export default Card