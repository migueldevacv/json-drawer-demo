import { useElements } from '../../shared/hooks/UseElements';
import { Element } from '../../shared/types/Element';
import { useMemo, useState } from 'react';
import { Renderer } from './Renderer';
import { IPropsDrawer } from '../../shared/interfaces/components/IPropsDrawer';
import { ContextUpdatedFunctionsProvider } from '../../shared/context/UpdatedFunctions/ContextUpdatedFunctionsProvider';
import { IContextUpdatedFunctions } from '../../shared/interfaces/IContextUpdatedFunctions';

export function Drawer(props: IPropsDrawer) {
    const { fields, fieldsValues, setFieldsValues } = useElements();
    const [mappedFunctions, setMappedFunctions] = useState<IContextUpdatedFunctions>({})

    const fieldsElements = useMemo(() => {
        const values = fieldsValues ?? props.fieldsValues
        const setValues = setFieldsValues ?? props.setFieldsValues
        return (fields ?? props.fields ?? []).map((field: Element, index: number) => {
            field.elementId = index

            // Sobrescribimos siempre el onClick si es botón
            if (field.type === 'button' && field.onClick) {
                setMappedFunctions(prev => ({
                    ...prev,
                    [index]: () => field.onClick?.({ values: values, key: index })
                }))
            }

            if (('accessor' in field) && field.accessor && values) {
                field.value = values[field.accessor] as (typeof field.value)

                if (!('onChange' in field)) {
                    field.onChange = ({ value, accessor }) => {
                        setValues?.((prev) => ({
                            ...prev,
                            [accessor]: value
                        }))
                    }

                }
            }

            if (field._debug) field._debug({ field })

            if (!field._if)
                return <Renderer key={index} {...field} />

            if (field._if(field))
                return <Renderer key={index} {...field} />
        });
    }, [
        fields,
        props.fields,
        fieldsValues,
        props.fieldsValues
    ])

    return <>
        <ContextUpdatedFunctionsProvider value={mappedFunctions}>
            <div id='fieldDrawer' className={`grid grid-cols-1 gap-2 ${props.className ?? ''}`}>
                {fieldsElements.map(field => field)}
            </div>
        </ContextUpdatedFunctionsProvider>
    </>
}