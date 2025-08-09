import { Logo } from "../icons/Logo";
import { Twitter } from "../icons/Twiiterr";
import { Youtube } from "../icons/Youtube";
import { SideBarItem } from "./SideBarItem";

export function SideBar() {
  return (
    <div className="h-screen border-r w-72 bg-white fixed left-0 top-0">
      <div className="text-3xl pl-6 mt-4 font-bold text-gray-700 flex itmes-center">
        <div className="pr-6 text-purple-700"> <Logo /></div>
        <h1>Brainly </h1>
      </div>

      <div className="pt-4 pl-6 mt-4 ">
        <SideBarItem text="Twitter" icon={<Twitter />} />
        <SideBarItem text="Youtube" icon={<Youtube />} />
      </div>
    </div>
  );
}
