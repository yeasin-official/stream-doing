import { BanIcon, DeleteIcon, FilterIcon, ViewIcon } from "./Icons";

function DataList() {
    const userList = [
        { id: "USR-3092", name: "Razia Sultana", type: "normal", level: 1, diamonds: "2.25M", beans: "108k", location: "New York", status: "active" },
        { id: "HST-2048", name: "Riad Hossain", type: "host", level: 6, diamonds: "4.32M", beans: "108k", location: "Pakistan", status: "active" },
        { id: "COIN-015", name: "Mohammod Asif", type: "normal", level: 18, diamonds: "1.08M", beans: "60.3k", location: "Bangladesh", status: "suspended" },
        { id: "HST-2150", name: "Nova Hoq", type: "host", level: 12, diamonds: "2.79M", beans: "108k", location: "Kuwait", status: "active" },
        { id: "USR-5201", name: "Juwel Hossain", type: "normal", level: 17, diamonds: "1.62M", beans: "99k", location: "India", status: "active" },
    ]
    return(
        <section>
            <div className="flex items-center justify-between h-10">
                <input className="block w-[70%] h-full px-3 rounded-lg border border-[#BBBBBB] placeholder:text-lg/none placeholder:text-[#686868]" type="text" placeholder="Search by ID or Name"/>
                <div className="*:cursor-pointer *:rounded-md *:px-4.5 h-full flex gap-2 text-xl/none font-medium text-[#181717]">
                    <button className="flex items-center gap-2 border border-[#CCCCCC]">
                        <FilterIcon />
                        Filter
                    </button>
                    <button className="text-white bg-linear-[148.579deg,#6DA5FF_0%,#F576D6_100%]">Add User</button>
                </div>
            </div>

            <section className="mt-6 py-8 rounded-xl shadow-[0px_2px_11.9px_0px_rgba(43,43,43,0.09)]">
                <table className="w-full border border-white/35">
                    <thead>
                        <tr className="border-b border-[#DFDFDF] *:py-4 text-lg/none font-medium text-[#535353]">
                            <td className="pl-6">User ID</td>
                            <td>Name</td>
                            <td>Type</td>
                            <td>Level</td>
                            <td>Diamonds</td>
                            <td>Beans</td>
                            <td>Location</td>
                            <td>Status</td>
                            <td>Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        {userList.map((user) => 
                            <tr key={user.id} className="border-b hover:bg-neutral-100 border-[#DFDFDF] *:py-4">
                                <td className="pl-6 text-lg/none font-medium text-[#181717]">{user.id}</td>
                                <td className="text-lg/none font-normal text-[#181717]">{user.name}</td>
                                <td>
                                    {user.type === "host" ? <span className="bg-linear-[90deg,rgba(235,87,255,59%)_0%,rgba(51,37,201,59%)_100%)] rounded-full py-1 px-3 capitalize text-xs/none font-medium text-white">{user.type}</span> : <span className="bg-linear-[90deg,rgba(121,212,155,59%)_0%,rgba(37,201,98,59%)_100%)] rounded-full py-1 px-3 capitalize text-xs/none font-medium text-[#005D23]">{user.type}</span>}
                                </td>
                                <td>
                                    {(() => {
                                        switch (user.level) {
                                        case 6:
                                            return <span className="bg-[#0C9D85] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span>
                                            break;
                                        case 12:
                                            return <span className="bg-linear-[-180deg,#5DB90A_0%,#175111_100%] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span>
                                            break; 
                                        case 17:
                                            return <span className="bg-linear-[-180deg,#B249F3_0%,#510C9B_100%] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span>
                                            break;            
                                        case 18:
                                            return <span className="bg-linear-[-180deg,#FA77BD_0%,#940C44_100%] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span>
                                            break;           
                                        default:
                                            return <span className="bg-[#46934F] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span>
                                            break;
                                        }
                                    })()}
                                    
                                    {/* {user.level === 6 ? <span className="bg-[#0C9D85] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span> : ""}
                                    <span className="bg-[#46934F] rounded-full py-1 px-3 capitalize text-xs/none font-bold text-white">Lv{user.level}</span> */}
                                </td>
                                <td className="text-lg/none font-normal text-[#181717]">{user.diamonds}</td>
                                <td className="text-lg/none font-normal text-[#181717]">{user.beans}</td>
                                <td className="text-lg/none font-normal text-[#181717]">{user.location}</td>
                                <td>
                                    {user.status === "suspended" ? <span className="bg-linear-[#FFBFBF] rounded-full py-1 px-3 capitalize text-xs/none font-medium text-[#D21B20]">{user.status}</span> : <span className="bg-linear-[90deg,rgba(121,212,155,59%)_0%,rgba(37,201,98,59%)_100%)] rounded-full py-1 px-3 capitalize text-xs/none font-medium text-[#005D23]">{user.status}</span>}
                                </td>
                                <td className="flex items-center gap-5">
                                    <button><ViewIcon /></button>
                                    <button><BanIcon /></button>
                                    <button><DeleteIcon /></button>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>
        </section>
    )
}

export default DataList;