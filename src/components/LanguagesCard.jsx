import { useState } from "react"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,

} from "./ui/navigation-menu"
import { FLAGS } from "../constants/constant"




export default function LanguagesCard() {
    const [language, setLanguage] = useState('English')
    return (
        <NavigationMenu className="bg-[rgb(10, 16, 30)]">
            <NavigationMenuList className="bg-[rgb(10, 16, 30)]">
                <NavigationMenuItem>
                    <NavigationMenuTrigger className="w-32 px-3 text-[13.3px] font-medium hover:text-white focus:text-white active:text-white bg-[rgb(10, 16, 30)] hover:bg-[rgb(10, 16, 30)] active:bg-[rgb(10, 16, 30)] focus:bg-[rgb(10, 16, 30)]   text-white">
                        {language}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[rgb(10, 16, 30)]  hover:bg-[rgb(10, 16, 30)] active:bg-[rgb(10, 16, 30)] focus:bg-[rgb(10, 16, 30)] ">
                        <ul className="px-0 py-0  md:w-[140px] lg:w-[140px] bg-[rgb(10, 16, 30)]  ">
                            {['English', 'Spanish', 'Kreyol', 'French'].map((lang, index) => (
                                <li onClick={() => {
                                    setLanguage(lang)
                                }} key={index} title={lang} className="text-[13.5px] cursor-pointer flex justify-start align-middle items-center gap-1 capitalize mb-1 px-8 py-2.5">
                                    <img
                                        className="h-4 w-4 object-cover rounded-[2px]"
                                        src={FLAGS[index]}
                                    />
                                    {lang}
                                </li>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>

            </NavigationMenuList>
        </NavigationMenu>
    )
}
