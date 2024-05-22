import { useState } from "react"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,

} from "./ui/navigation-menu"
import { FLAGS, LOCALES } from "../constants/constant"
import { useTranslation } from "react-i18next"




export default function LanguagesCard() {
    const [language, setLanguage] = useState('En')
    const { i18n } = useTranslation()
    
    return (
        <NavigationMenu className="bg-[rgb(10, 16, 30)]">
            <NavigationMenuList className="bg-[rgb(10, 16, 30)]">
                <NavigationMenuItem>
                    <NavigationMenuTrigger className="w-32 px-3 text-[13.3px] uppercase font-medium hover:text-white focus:text-white active:text-white bg-[rgb(10, 16, 30)] hover:bg-[rgb(10, 16, 30)] active:bg-[rgb(10, 16, 30)] focus:bg-[rgb(10, 16, 30)]   text-white">
                        {language}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[rgb(10, 16, 30)]  hover:bg-[rgb(10, 16, 30)] active:bg-[rgb(10, 16, 30)] focus:bg-[rgb(10, 16, 30)]">
                        <ul className="px-0 py-0  md:w-[150px] lg:w-[150px] bg-[rgb(10, 16, 30)]  ">
                            {Object.keys(LOCALES).map((lang, index) => (
                                <li
                                    onClick={() => {
                                        setLanguage(lang)
                                        i18n.changeLanguage(lang)
                                    }}
                                    style={{ fontWeight: language === lang ? 'bold' : 'normal' }}
                                    key={index}
                                    title={lang}
                                    className="text-[13.5px] capitalize cursor-pointer flex justify-start align-middle items-center gap-1 mb-1 px-8 py-2.5">
                                    <img
                                        className="h-4 w-4 object-cover rounded-[2px]"
                                        src={FLAGS[index]}
                                    />
                                    {LOCALES[lang].title}
                                </li>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>

            </NavigationMenuList>
        </NavigationMenu>
    )
}
