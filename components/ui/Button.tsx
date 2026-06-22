import { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    variant?: "primary" | "outline";
    onClick?: () => void;
};

export default function Button({children, variant = "primary", onClick}: ButtonProps){

    const styles = {
        primary: "bg-white text-black",
        outline: "border border-white",
    };

    return(
        <button onClick={onClick} className = {`px-6 py-3 rounded-lg ${styles[variant]}`}>
            {children}
        </button>
    );
}