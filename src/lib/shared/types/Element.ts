import { IPropsButton } from "../interfaces/components/IPropsButton";
import { IPropsDrawer } from "../interfaces/components/IPropsDrawer";
import { IPropsInput } from "../interfaces/components/IPropsInput";
import { ElementCommonType } from "./ElementCommonType";

export type Element = ElementCommonType & (
    IPropsButton
    | IPropsInput
    | IPropsDrawer
)