import { Button } from "antd";
import { UploadOutlined, PlusOutlined, LeftOutlined } from '@ant-design/icons';
import type { Breadcrumbs } from "../card/card";
import { Link, useNavigate } from "react-router-dom";

export default function BreadcrumbTab({ label, type, pathname, pathname2, link }: Breadcrumbs) {
    const navigate = useNavigate()
    function handleChangeLink(pathname: string) {
        navigate(pathname)
    }
    return (
        <div className="flex justify-between items-center mb-6 bg-white/90 px-4 py-2 shadow-md mt-[-16px] border border-t-1 mr-[-16px] ml-[-16px]">
            <div className="inline-flex items-center rounded-xl ">
                {/* Button PRIMARY */}
                <Button
                    type="text"
                    icon={<PlusOutlined />}
                    className={`${type == 1 ? '!font-semibold !text-[#8b5cf6] !bg-[#F3F6FA] !border-t-[3px] !border-[#8b5cf6]' : '!text-gray-500 !border-none '} !flex items-center gap-2 !rounded-t-md !rounded-b-none !px-4`}
                    onClick={(e : any) => handleChangeLink(pathname as string)}
                >
                    {label}
                </Button>
                {/* Button SECONDARY */}
                <Button
                    type="text"
                    icon={<UploadOutlined />}
                    className={`${type == 2 ? '!font-semibold !text-[#8b5cf6] !bg-[#F3F6FA] !border-t-[3px] !border-[#8b5cf6]' : '!text-gray-500 !border-none'} !flex items-center gap-2 !rounded-t-md !rounded-b-none !px-4`}
                    onClick={(e: any) => handleChangeLink(pathname2 as string)}
                >
                </Button>

            </div>
        </div>
    )
}
