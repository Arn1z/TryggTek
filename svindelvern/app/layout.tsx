import "./style.css";
import type { ReactNode } from "react";
export const metadata={title:"TryggTek | Digitalt svindelvern",description:"Undersøk mistenkelige meldinger og lenker."};
export default function Layout({children}:{children:ReactNode}){return <html lang="nb"><body>{children}</body></html>}