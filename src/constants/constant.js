


import img1 from "../assets/icon1.png";
import img2 from "../assets/icon2.png";
import UNSPLASH_IMG from "../assets/IMG_0277.jpg";
import img4 from "../assets/icon4.png";
import img5 from "../assets/icon5.png";
import PROFILE_IMG from "../assets/kervensbanner.png";


import USA_FLAG_IMG from "../assets/usaflag.jpg"
import HT_FLAG_IMG from "../assets/haitiflag.png"
import SPAIN_FLAG_IMG from "../assets/spainflag.png"
import FR_FLAG_IMG from "../assets/franceflag.png"
import ESSA1_FLAG_IMG from "../assets/essa1.png"
import ESSA2_FLAG_IMG from "../assets/essa2.png"


const USA_FLAG = USA_FLAG_IMG
const UNSPLASH = UNSPLASH_IMG
const HT_FLAG = HT_FLAG_IMG
const SPAIN_FLAG = SPAIN_FLAG_IMG
const FR_FLAG = FR_FLAG_IMG


export const PROFILE = PROFILE_IMG
export const ESSA2_FLAG = ESSA2_FLAG_IMG
export const ESSA1_FLAG = ESSA1_FLAG_IMG


export const SERVICES_NAME = import.meta.env.SERVICES_NAME;
export const TEMPLATE_NAME = import.meta.env.TEMPLATE_NAME;
export const CODE = import.meta.env.CODE
    ;
export const SERVICES_IMG = [
    img1,
    img2,
    img4,
    img5,
];





const LOCALES = {
    en: { title: 'English' },
    es: { title: 'Español' },
    ht: { title: 'Kreyol' },
    fr: { title: 'Francais' },
};



const LINKS = [
    "HOME",
    "ABOUT",
    "SERVICES",
    "SKILLS",
    "PROJECTS",
    "RESUME",
    "CONTACT",
]



const FLAGS = [
    USA_FLAG,
    SPAIN_FLAG,
    HT_FLAG,
    FR_FLAG

]

export {
    LINKS,
    FLAGS,
    LOCALES,
    UNSPLASH
}