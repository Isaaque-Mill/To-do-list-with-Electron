
type CardProps = {
    name: string;
    description: string;
    onClose: () => void;
};
export default function Card({name, description, onClose}: CardProps) {
    

    return (
        <div className="w-395 h-screen flex absolute backdrop-blur-sm items-center justify-center">
            <div className="w-200 relative flex items-center  flex-col h-100 bg-grey-500 border-2 border-blue-500 rounded-lg p-5 m-5">
                <i className="pi pi-times text-white absolute top-5 right-5 cursor-pointer scale-180" onClick={onClose}></i>
                <h2 className="text-white font-semibold text-2xl mb-2">{name}</h2>
                <p className="text-white">{description}</p>
            </div>
        </div>
    )
}