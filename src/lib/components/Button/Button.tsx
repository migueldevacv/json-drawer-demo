import { useUpdatedFunctions } from "../../shared/hooks/UseUpdatedFunctions";
import { IPropsButton } from "../../shared/interfaces/components/IPropsButton";
import { Button as MatButton, Tooltip } from "@mui/material";

export function Button({
    elementId,
    icon,
    color,
    disabled = false,
    label = '',
    style = {},
    className = '',
    tooltip = ''
}: IPropsButton) {
    const hookFunctions = useUpdatedFunctions();

    const onClickEvent = () => {
        console.log("onclick", elementId, hookFunctions);
        if (elementId && hookFunctions[elementId])
            hookFunctions[elementId]?.()
    }

    return (<>
        <Tooltip title={tooltip}>
            <MatButton
                variant="contained"
                endIcon={icon}
                style={{
                    ...style,
                    backgroundColor: color ? color : (!disabled) ? '#234C6A' : '#7c7c7c',
                    color: 'white',
                    height: '45px',
                    width: '100%'
                }}
                className={`mt-4 rounded-sm ${className}`}
                disabled={disabled}
                onClick={onClickEvent}
            >
                {label}
            </MatButton>
        </Tooltip>
    </>)
}