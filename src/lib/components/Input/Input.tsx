import { useState, useEffect } from "react";
import { EnumTypesInput, IPropsInput } from "../../shared";
import { useRef } from 'react';
import './Input.css'

export function Input({
    prevent = false,
    label = '',
    icon = '',
    className = '',
    accessor = '',
    inputType = 'text',
    isFocused = false,
    disabled = false,
    overwrite = false,
    onlyUppercase = true,
    allowAsci = true,
    onChange = () => { },
    ref,
    ...props
}: IPropsInput) {
    const [focused, setFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const finalRef = (ref?.<HTMLInputElement>() ?? inputRef);

    useEffect(() => {
        // if (props.value !== '' || [EnumTypesInput.NUMBER, EnumTypesInput.DECIMAL].includes(inputType as EnumTypesInput)) {
        //     setFocused(true)
        //     return
        // }
        // setFocused(false)
    }, [props.value]);

    const handleInputFocus = (e: any) => {
        // { console.log(focused) }
        setFocused(true);
        if (overwrite)
            e.target.select()
    };

    const handleInputBlur = () => {
        if (!props.value && (![EnumTypesInput.NUMBER, EnumTypesInput.DECIMAL].includes(inputType as EnumTypesInput)) && !isFocused) {
            setFocused(false);
        }
    };


    return (
        <>
            <div className={`containerInputComp ${className} ${(focused /* || inputType === 'date' || inputType === 'time' || inputType === 'datetime-local' || inputType === 'color' */) ? "focused" : ""}    `}>
                {(![EnumTypesInput.NUMBER, EnumTypesInput.DECIMAL].includes(inputType as EnumTypesInput)) && (
                    <label className='labelComp' htmlFor={accessor}>{label}</label>
                )}

                {(icon !== '' && focused) ? (
                    <span className='material-icons custom-input-icon'>{icon}</span>
                ) : null}

                <input
                    id={accessor}
                    name={accessor}
                    disabled={disabled}
                    className={`rounded-sm ${(icon === '') ? "inputComp" : 'inputCompIcon'}`}
                    onChange={(e) => {
                        const copyElement = { ...e };
                        const onlyUpper = onlyUppercase
                        let value = copyElement.target.value
                        // console.log();

                        onChange({ value: value, accessor: accessor })
                        // if (onlyUpper && inputType != EnumTypesInput.PASSWORD) {
                        //     value = String(value ?? '').toUpperCase()

                        //     console.log(1, value);
                        // }


                        // if (inputType == EnumTypesInput.ZIP_CODE) {

                        //     console.log(2, value);
                        //     return value.length < 6 && onChange({ value: value, accessor: accessor })
                        // }


                        // if (!allowAsci) {
                        //     console.log(3, value);
                        //     value = `${value}`.replace(/[^a-zA-ZÑñ\s]/g, '');
                        // }

                        // console.log(4, value);
                        // return onChange({ value: value, accessor: accessor })
                    }}
                    type={inputType}
                    onKeyDown={(e) => {
                        if (inputType === EnumTypesInput.NUMBER) {
                            ["e", "E"].includes(e.key)
                        }
                        if (!prevent)
                            ["Enter"].includes(e.key) && e.preventDefault()
                    }}
                    value={props.value || ''}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    ref={finalRef}
                />

                {/* {(inputType === inputTypes.decimal || inputType === inputTypes.number) && <label className='labelComp' htmlFor="inputField">{props.label}</label>} */}

            </div>
        </>)
};