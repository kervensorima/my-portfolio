
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import {
    Drawer,
    DrawerContent,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { FaPlus } from "react-icons/fa"

export function ImageDrawer({ project }) {


    const pictures = project?.projectPictures
    // alert(JSON.stringify(pictures))



    return (
        <Drawer>
            <DrawerTrigger asChild>
                <FaPlus size={20} className=" text-[#040C16] font-thin" />
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full px-4 py-4 border">
                    <Carousel className="w-full">
                        <CarouselContent>
                            {pictures?.map((picture, index) => (
                                <CarouselItem key={index}>
                                    <img
                                        src={`${picture}`}
                                        alt=""
                                        className="h-[38vw]  m-auto block cursor-pointer object-cover"
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        <CarouselPrevious className="text-orange-500" />
                        <CarouselNext className="text-orange-500" />

                    </Carousel>
                </div>
            </DrawerContent>
        </Drawer>
    )
}
