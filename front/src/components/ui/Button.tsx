import { cn } from "../../utils/cn";



export default function Button({ children, className, ...props }: any) {
    return (
        <button
            {...props}
            className={cn(
                "btn btn-primary rounded-full px-6 text-white hover:opacity-90 transition-all",
                className
            )}
        >
            {children}
        </button>
    );
}