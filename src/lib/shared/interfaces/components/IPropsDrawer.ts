import { EnumElementTypes } from "../../enums/EnumElementTypes";
import { Element } from "../../types/Element";
import { ICommonElement } from "../ICommonElement";
import { IObjectType } from "../IObjectType";

export interface IPropsDrawer extends ICommonElement {
    type?: EnumElementTypes.CHILDS | `${EnumElementTypes.CHILDS}`
    fields?: Element[];
    fieldsValues?: IObjectType;
    setFieldsValues?: React.Dispatch<React.SetStateAction<IObjectType>>
    errors?: string[] | object[]
}