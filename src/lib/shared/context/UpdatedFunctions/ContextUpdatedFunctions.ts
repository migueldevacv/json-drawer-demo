import { createContext } from 'react';
import { IContextUpdatedFunctions } from '../../interfaces/IContextUpdatedFunctions';


export const ContextUpdatedFunctions = createContext<IContextUpdatedFunctions>({} as IContextUpdatedFunctions);