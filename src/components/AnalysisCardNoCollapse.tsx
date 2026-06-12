import type { Props } from "../card/card";
import { RenderValue } from "./RenderValue";

export const AnalysisCardNoCollapse = ({ section, index, newSet }: Props) => {
    return (
        <div className="border-2 border-indigo-400 rounded-xl p-4 space-y-3">
            {/* Header */}
            <div className="block sm:flex justify-between items-start">
                <div className="mb-2 sm:mb-0">
                    <p className="text-indigo-600 text-[18px]">{section?.title}</p>
                </div>
            </div>

            <div className="space-y-2">
                {section?.items.map((item, idx) => (
                    <div
                        key={idx}
                        className="border rounded-md p-2 bg-gray-50"
                    >
                        <strong>{item.label && item.label + ': '}</strong>
                        <RenderValue data={item.value} />
                    </div>
                ))}
            </div>
        </div>
    );
}