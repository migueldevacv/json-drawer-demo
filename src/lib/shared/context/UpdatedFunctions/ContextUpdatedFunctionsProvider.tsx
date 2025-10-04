import { ReactNode } from 'react';
import { IContextUpdatedFunctions } from '../../interfaces/IContextUpdatedFunctions';
import { ContextUpdatedFunctions } from '../UpdatedFunctions/ContextUpdatedFunctions';

export const ContextUpdatedFunctionsProvider = ({ children, value }: { children: ReactNode, value: IContextUpdatedFunctions }) => {
    return (<>
        <ContextUpdatedFunctions.Provider value={value}>
            {children}
        </ContextUpdatedFunctions.Provider>
    </>)
}