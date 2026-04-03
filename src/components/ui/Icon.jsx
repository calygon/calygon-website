

export default function Icon({ name, size = "24px", color = "#FFFFFF" }) {

    switch(name) {

        case "menu":
            return (
                <svg xmlns="http://www.w3.org/2000/svg" height={size} width={size} fill={color} viewBox="0 -960 960 960"  >
                    <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
                </svg>
            )
        
        case "close":
            return (
                <svg xmlns="http://www.w3.org/2000/svg" height={size} width={size} fill={color} viewBox="0 -960 960 960" >
                    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                </svg>
            )
    }
}