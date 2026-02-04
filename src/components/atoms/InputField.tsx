import { InputHTMLAttributes, ReactNode, forwardRef } from "react";
import clsx from "clsx";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: ReactNode;
    error?: string | boolean;
    helperText?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
    (
        {
            label,
            error,
            helperText,
            startIcon,
            endIcon,
            className,
            disabled,
            id,
            ...props
        },
        ref
    ) => {
        const isError = Boolean(error);
        const generatedId = id || props.name;

        return (
            <div className={clsx("flex flex-col gap-1.5 w-full", className)}>
                {label && (
                    <label
                        htmlFor={generatedId}
                        className="text-sm font-medium text-text-secondary"
                    >
                        {label}
                    </label>
                )}

                <div className="relative flex items-center">
                    {startIcon && (
                        <div className="absolute left-3 text-icon-secondary pointer-events-none flex items-center justify-center">
                            {startIcon}
                        </div>
                    )}

                    <input
                        ref={ref}
                        id={generatedId}
                        disabled={disabled}
                        className={clsx(
                            "w-full py-3 rounded-full border text-md outline-none",
                            "bg-surface-primary text-text-primary placeholder:text-text-tertiary",
                            "disabled:bg-surface-subtle disabled:text-text-tertiary disabled:cursor-not-allowed",
                            startIcon ? "pl-10" : "px-5",
                            endIcon ? "pr-10" : "px-5",
                            isError
                                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-border-subtle focus:border-brand-primary"
                        )}
                        {...props}
                    />

                    {endIcon && (
                        <div className="absolute right-3 text-icon-secondary pointer-events-none flex items-center justify-center">
                            {endIcon}
                        </div>
                    )}
                </div>

                {(helperText || (isError && typeof error === "string")) && (
                    <p
                        className={clsx(
                            "text-xs",
                            isError ? "text-red-600 font-medium" : "text-text-tertiary"
                        )}
                    >
                        {isError && typeof error === "string" ? error : helperText}
                    </p>
                )}
            </div>
        );
    }
);

InputField.displayName = "InputField";

export default InputField;
