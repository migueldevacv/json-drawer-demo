
import { EnumElementTypes } from "../../enums/EnumElementTypes";
import { EnumTypesInput } from "../../enums/EnumTypesInput";
import { Element } from "../../types/Element";
import { ICommonElement } from "../ICommonElement";
import { ChangeEvent } from "react";

export interface IPropsInput extends ICommonElement {
    type: EnumElementTypes.INPUT | `${EnumElementTypes.INPUT}`
    label?: string;
    accessor?: string;
    inputType?: EnumTypesInput | `${EnumTypesInput}`
    value?: string;
    onChange?: (input: { value: string, accessor: string }) => void;
    placeholder?: string
    prevent?: boolean
    icon?: string
    allowAsci?: boolean
    overwrite?: boolean
    onlyUppercase?: boolean
    isFocused?: boolean
}