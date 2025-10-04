import { EnumElementTypes } from "../enums/EnumElementTypes";
import { ICommonElement } from "../interfaces/ICommonElement";
import { ElementTypeVariants } from "./ElementTypeVariants";

export type ElementCommonType = (ICommonElement & { type: EnumElementTypes | ElementTypeVariants })