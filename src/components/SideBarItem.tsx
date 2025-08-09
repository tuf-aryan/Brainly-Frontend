import type { ReactElement } from "react"


export function SideBarItem({text,icon}:{
    text:string,
    icon:ReactElement
}){
    return (
        <div className="flex text-gray-700 cursor-pointer">
            <div className="p-2">{icon}</div>
            <div className="p-2">{text}</div></div>
    )
}