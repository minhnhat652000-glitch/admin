import { Modal, Upload } from "antd";
import { ThunderboltFilled, InboxOutlined } from "@ant-design/icons";
import FinalFormWrapper from "../components/FinalFormWrapper";
import FormField from "../components/FormField";
import { useEffect, useState } from "react";

const { Dragger } = Upload;


interface Props {
    open: boolean;
    onClose: () => void;
}

export default function QuickAuditModal({ open, onClose }: Props) {

    const [files, setFiles] = useState<any[]>([]);

    const handleSubmit = (values: any) => {
        console.log("Quick Audit values:", values);
        onClose();
    };

    const handleUploadChange = (info: any) => {
        setFiles((prev) => {
            const map = new Map();

            [...prev, ...info].forEach((f) => {
                map.set(f.uid, f);
            });

            return Array.from(map.values());
        });
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={520}
        >
            {/* Header */}
            {/* <div className="flex items-center gap-2 mb-6">
                <ThunderboltFilled className="text-orange-500 text-xl" />
                <h2 className="text-xl font-bold">
                    Đánh giá nhanh (Quick Action)
                </h2>
            </div> */}

            <FinalFormWrapper
                onSubmit={handleSubmit}
                labelButton="Tiến hành Đánh giá"
                classNameButton="h-12
                    rounded-xl
                    bg-[length:200%_200%]
                    bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500
                    font-semibold text-[16px] justify-center block mx-auto
                    transition-all duration-500 ease-out
                    hover:bg-[position:100%_0]
                    hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]
                    hover:brightness-110
                    active:scale-95">
                {/* 1. Upload */}
                <div className="mb-6">
                    <p className="font-semibold mb-2 text-[#475569] uppercase">UPLOAD TÀI LIỆU</p>

                    <Dragger
                        multiple
                        accept=".pdf,.docx,.xlsx,.pptx,image/*"
                        beforeUpload={() => false}
                        fileList={files}
                        onChange={(info) => {
                            handleUploadChange(info.fileList)
                            console.log(info)
                        }}
                        showUploadList={false}
                        className=" mb-4"
                    >
                        <p className="ant-upload-drag-icon flex flex-col items-center justify-center">
                            <InboxOutlined className="!text-orange-400" />
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Drag & drop DOCX, PDF, XLSX, PPTX</p>
                    </Dragger>
                </div>

                {/* 2. Select */}
                <FormField
                    name="category"
                    label="CHỌN DANH MỤC PHÂN TÍCH"
                    component="select"
                    className="w-full mb-4"
                    classNameLabel="text-[#475569] uppercase"
                    options={[
                        { value: "strategy", label: "Chiến lược (Strategy)" },
                        { value: "kv", label: "Key visual (KV)" },
                        { value: "planning", label: "Kế hoạch (Planning)" },
                        { value: "content", label: "Thực thi (Content/Brief)" }
                    ]}
                />

                {/* 3. Textarea */}
                <FormField
                    name="request"
                    label="YÊU CẦU CỤ THỂ"
                    component="textarea"
                    placeholder="Ví dụ: Đánh giá tone mood của bài viết, kiểm tra lỗi logic..."
                    className="w-full "
                    row={3}
                    classNameLabel="text-[#475569] uppercase"
                />
            </FinalFormWrapper>
        </Modal>
    );
}
