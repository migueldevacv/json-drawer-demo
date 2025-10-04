import { useContext } from "react"
import { IContextUpdatedFunctions } from "../interfaces/IContextUpdatedFunctions";
import { ContextUpdatedFunctions } from "../context/UpdatedFunctions/ContextUpdatedFunctions";

export function useUpdatedFunctions() {
    const context = useContext<IContextUpdatedFunctions>(ContextUpdatedFunctions);

    return context;
}