import LogoImg from "../public/logo_img.svg";

function Logo() {

  return (
    <div className="flex items-center gap-2">
        <div>
           <img src={LogoImg} alt="Logo" />
        </div>
        <div className="font-semibold grid gap-3">
            <h1 className="text-xl/none">StreamDoing</h1>
            <p className="text-base/none text-[#4473FF]">Admin Panel</p>
        </div>
    </div>
  )
}

export default Logo