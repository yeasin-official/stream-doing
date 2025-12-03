import Sidebar from "./Sidebar"
import UserContent from "./UserContent"

function MainContent() {

  return (
    <main className="mt-10 px-12.5 grid grid-cols-[1fr_4.5fr] gap-9">
      <Sidebar />
      <UserContent />
    </main>
  )
}

export default MainContent