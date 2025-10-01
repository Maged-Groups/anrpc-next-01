import { FaHouseMedical, FaPencil, FaTrash, FaFacebook, FaPerson, FaSuitcase, FaQuestion, FaGear } from 'react-icons/fa6'

export default function Icon({ iconName, color }) {

    switch (iconName) {
        case "home":
            return <FaHouseMedical color={color} />
        case 'pencil':
            return <FaPencil color={color}  />
        case 'trash':
            return <FaTrash color={color} />
        case 'user':
            return <FaPerson color={color} />
        case 'question':
            return <FaQuestion color={color} />
        case 'settings':
            return <FaGear color={color} />
        default:
            return <FaSuitcase color={color} />
    }

}


