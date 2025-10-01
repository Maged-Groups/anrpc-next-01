import Icon from "../atoms/Icon";

export default function Button({ children, color, title, iconName }) {

    return (
        <button title={title} className={`inline-flex gap-4 rounded-md px-4 py-1 ${color}`}>
            {children}
            {
                iconName && <Icon  iconName={iconName} />
            }
        </button>
    )
}