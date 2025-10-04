import { EnumElementTypes } from "../../enums/EnumElementTypes";
import { ElementCommonType } from "../../types/ElementCommonType";

export interface IPropsButton extends ElementCommonType {
    type: EnumElementTypes.BUTTON | `${EnumElementTypes.BUTTON}`
    label?: string;
    icon?: string;
    color?: string;
    onClick?: (props: { values: object | undefined | null, key: string | number }) => void
} 