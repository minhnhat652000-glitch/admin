import { CaretRightOutlined } from "@ant-design/icons";
import type { Props } from "../card/card";
import { Collapse } from "antd";
import { RenderValue } from "./RenderValue";

export const AnalysisCard = ({ section, index, newSet }: Props) => {
    const isFirst = index === 0;
    return (
        <Collapse
            defaultActiveKey={isFirst ? [section?.key as string] : []}
            className="border-2 border-indigo-400 rounded-xl"
            expandIcon={({ isActive }) => (<CaretRightOutlined rotate={isActive ? 90 : 0} className="!text-indigo-600 text-[16px] mt-2 transition-transform" />)}
            items={[{
                key: section?.key as string,
                label: (<div className="flex justify-between items-center w-full pr-4">
                    <p className="text-indigo-600 text-[18px] font-medium">
                        {section?.title}
                    </p>
                </div>),
                children: (
                    <div className="space-y-2">
                        {section?.items.map((item, idx) => (
                            <div
                                key={idx}
                                className="border rounded-md p-2 bg-gray-50"
                            >
                                {item.label && (
                                    <strong className="block mb-2">
                                        {item.label}:
                                    </strong>
                                )}

                                <RenderValue data={item.value} />
                            </div>
                        ))}
                    </div>
                )
            }]}>
        </Collapse>
    );
};