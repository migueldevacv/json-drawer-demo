import { EnumElementTypes } from "../enums/EnumElementTypes";
import { ElementTypeVariants } from "./ElementTypeVariants";
import { LazyElementsType } from "./LazyElementsType";

export type ElementObjectTypes = { 
    [key in (ElementTypeVariants | EnumElementTypes)]?: LazyElementsType
}