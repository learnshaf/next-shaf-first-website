
import { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
};

export default function Card ({children}:CardProps){
    return (
        <div className="border rounded-lg p-6 shadow-sm">
          {children}
        </div>
    );
}