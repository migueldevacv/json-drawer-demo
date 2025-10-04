import React from "react";
import { LazyElementsType } from "../../shared/types/LazyElementsType";
import { Element } from "../../shared/types/Element";
import { DrawerMap } from "./DrawerMap";

export const Renderer = React.memo((field: Element) => {
    const Component: LazyElementsType | undefined = DrawerMap[field.type];
    if (!Component) return null;
    return <Component {...field} />;
}, (prev: Element, next: Element) => {
    return JSON.stringify(prev) === JSON.stringify(next);
});
