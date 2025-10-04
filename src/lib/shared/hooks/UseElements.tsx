import { useContext } from "react"
import { IContextElements } from "../interfaces/IContextElements";
import { ContextElements } from "../context/Elements/ContextElements";

export function useElements() {
    const context = useContext<IContextElements>(ContextElements);

    return context;
}