import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { useState } from "react";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from 'primereact/button';
import Card from "../components/card";


type items = {
    id: number;
    name: string;
    description: string;
}


export default function CreatePage() {
    const [name, setName] = useState("");
    const [textArea, setTextArea] = useState<string>("");
    const [items, setItems] = useState<items[]>([]);
    const [showCard, setShowCard] = useState<items | null>(null);




    function handleCreate() {
        if (!name) return;

        const newItem: items = {
            id: Date.now(),
            name: name,
            description: textArea,
        };

        setItems((prev) => [...prev, newItem]);

        setName("");
        setTextArea("");
    };


    function removerItem(id: number) {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }


    return (
        <>
            <div className="w-full h-screen bg-primary flex">
                <div className="w-100 h-auto flex items-center justify-center flex-col border-2 gap-5 border-blue-500 p-5 rounded-lg">
                    <FloatLabel className="">
                        <InputText className="border-2 border-blue-500 focus:outline-none outline-none ring-0 p-2 rounded-lg w-64 text-white" id="username" value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
                        <label className="bg-primary" htmlFor="Name">Name</label>
                    </FloatLabel>
                    <FloatLabel >
                        <InputTextarea className="border-2 border-blue-500 focus:outline-none ring-0 p-2 rounded-lg w-64 text-white resize-none" value={textArea} onChange={(e) => setTextArea(e.target.value)} rows={5} cols={30} />
                        <label className="bg-primary" htmlFor="description">Description</label>
                    </FloatLabel>
                    <Button onClick={handleCreate} className="text-white border-2 border-blue-500 focus:outline-none ring-0 shadow-none rounded-lg w-64 h-8" label="Create" raised />
                </div>
                <div className="w-screen h-screen flex items-center justify-center flex-col">
                    {items.map((item) => (
                        <div key={item.id} className="w-200 h-auto flex items-center justify-between border-2 gap-5 border-blue-500 p-5 relative rounded-lg hover:scale-105 cursor-pointer transition-all duration-200" onClick={() => setShowCard(item)}>
                            <p className="text-white font-semibold text-2xl max-w-[26ch] truncate">{item.name}</p>
                            <p className="pi pi-trash text-4xl font-semibold text-white hover:text-red-500 transition-all duration-200 absolute right-5" onClick={(e) => (e.stopPropagation(), removerItem(item.id))} ></p>
                        </div>
                    ))}
                    {showCard && (<Card name={showCard.name} description={showCard.description}  onClose={() => setShowCard(null)} />)}
                </div>
            </div>
        </>
    )
}