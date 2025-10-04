import { createContext } from 'react';
import { IContextElements } from '../../interfaces/IContextElements';


export const ContextElements = createContext<IContextElements>({} as IContextElements);