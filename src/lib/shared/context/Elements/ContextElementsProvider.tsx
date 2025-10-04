import { ReactNode } from 'react';
import { ContextElements } from './ContextElements';
import { IContextElements } from '../../interfaces/IContextElements';

export const ContextElementsProvider = ({ children, value }: {children: ReactNode, value: IContextElements}) => {
    return (<>
        <ContextElements.Provider value={value}>
            {children}
        </ContextElements.Provider>
    </>)
}