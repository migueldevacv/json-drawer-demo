import { JSX, LazyExoticComponent } from "react";
import { Element } from "./Element";

export type LazyElementsType = LazyExoticComponent<(props: Element) => JSX.Element>;