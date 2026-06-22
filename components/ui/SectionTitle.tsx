import { ReactNode } from "react";

type SectionTitleProps = {
    children: ReactNode;
}

export default function SectionTitle({children}:SectionTitleProps){

    return(
        <div className="text-4xl font-bold text-center m-2">{children}</div>
    );
};