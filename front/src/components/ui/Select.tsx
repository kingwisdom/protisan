import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options?: { label: string; value: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, children, options, ...props }) => (
    <div className="form-control w-full max-w-xs">
        {label && <label className="label"><span className="label-text">{label}</span></label>}
        <select {...props} className={`select select-bordered w-full ${props.className || ""}`}>
            {options
                ? options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))
                : children}
        </select>
    </div>
);
