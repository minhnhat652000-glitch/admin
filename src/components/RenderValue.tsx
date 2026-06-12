import type { Props } from "../card/card";
import { getLabel } from "./BuildSections";

export const RenderValue = ({ data }: Props) => {
    // 1. String / number
    if (typeof data === "string" || typeof data === "number") {
        return <span className="whitespace-pre-wrap break-words leading-relaxed">{data}</span>;
    }

    // 2. ARRAY → render từng phần tử, KHÔNG SHOW 0,1
    if (Array.isArray(data)) {
        return (
            <div className="space-y-2 ml-4">
                {data.map((item, idx) => (
                    <div key={idx} className="border-l-2 pl-2">
                        <RenderValue data={item} />
                    </div>
                ))}
            </div>
        );
    }

    // 3. OBJECT
    if (typeof data === "object" && data !== null) {
        return (
            <div className="ml-4 space-y-1">
                {Object.entries(data).map(([k, v]) => (
                    <div key={k}>
                        <strong className="mb-2">{getLabel(k)}: </strong>
                        <RenderValue data={v} />
                    </div>
                ))}
            </div>
        );
    }

    return null;
};