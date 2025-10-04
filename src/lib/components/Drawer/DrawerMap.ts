import { lazy } from "react";
import { ElementObjectTypes } from "../../shared/types/ElementObjectTypes";
import { EnumElementTypes } from "../../shared/enums/EnumElementTypes";
import { LazyElementsType } from "../../shared/types/LazyElementsType";

const LazyButton = lazy(() => import('../Button/Button').then(m => ({ default: m.Button }))) as LazyElementsType;
const LazyInput = lazy(() => import('../Input/Input').then(m => ({ default: m.Input }))) as LazyElementsType;

export const DrawerMap: ElementObjectTypes = {
    [EnumElementTypes.BUTTON]: LazyButton,
    [EnumElementTypes.INPUT]: LazyInput
}