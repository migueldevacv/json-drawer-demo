import { RefObject } from "react";

export interface ICommonElement {
    key?: number;
    elementId?: string | number;
    className?: string;
    style?: React.CSSProperties;
    error?: boolean;
    tooltip?: string;
    disabled?: boolean;
    ref?: <T>() => RefObject<T>
    _debug?: <T>(prop: T) => void;
    _if?: <T>(prop: T) => boolean;
}