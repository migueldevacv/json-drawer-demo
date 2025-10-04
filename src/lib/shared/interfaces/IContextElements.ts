import { Element } from "../types/Element";
import { IObjectType } from "./IObjectType";

export interface IContextElements {
    fields: Element[],
    setFields?: React.Dispatch<React.SetStateAction<Element[]>>
    fieldsValues?: IObjectType
    setFieldsValues?: React.Dispatch<React.SetStateAction<IObjectType>>
}