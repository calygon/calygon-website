import Icon from "../ui/Icon.jsx";
import { useState } from "react";

export default function Header() {

    const [isOpen, setIsOpen] = useState(false);

    return (

        <header className="
            p-3.5
            bg-(--surface)
        ">  

            <nav className="flex items-center justify-between">
                <HeaderLogo />

                <button onClick={ () => setIsOpen(!isOpen) }>
                    <Icon name={ isOpen ? "close" : "menu" } size="30px" />
                </button>
            </nav>
            
        </header>

    );
}

export function HeaderLogo() {

    return (

        <h1 
            style={{ WebkitTextFillColor: "transparent"  }}
            className="
                w-fit
                text-(--accent)
                text-[30px]
                bg-clip-text
                bg-(image:--gradient)
            ">
            <b>Caly</b>

            <span className="font-light">
                gon
            </span>
        </h1>
    );

}

export function Menu() {
    
}