import { Breadcrumb, Button, } from "antd"
import type { Breadcrumbs } from "../card/card";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
export default function BreadcrumbData({ label, title, type, item, pathname, pathname2, checkButton, labelType1, labelType2 }: Breadcrumbs) {
    const {t} = useTranslation()
    const navigate = useNavigate()

    function handleChangeLink(pathname: string) {
        navigate(pathname)
    }
    return (
        <>
            <div className='bg-white border-t-[1px] px-4 md:px-6 py-4 block sm:flex items-center justify-between gap-5 md:gap-3 h-full leading-normal'>
                <div className="mb-3 sm:mb-0">
                    <span className='block text-[18px] md:text-[20px] font-bold text-title leading-tight'>{t(title as string)}</span>
                    {label && <p className='text-[10px] md:text-[12px] opacity-50'>{t(label)}</p>}
                </div>
                {checkButton == true &&
                    <div className="block xl:inline-flex items-center rounded-xl mb-3 sm:mb-0">
                        {/* Button PRIMARY */}
                        <Button
                            type="text"
                            icon={<PlusOutlined />}
                            className={`${type == 1 ? '!font-semibold !text-[#8b5cf6] !bg-[#F3F6FA] !border-t-[3px] !border-[#8b5cf6] !border-2' : '!text-gray-500 !border-b !border-gray-200 '} !flex items-center gap-2 !border-0 !rounded-t-md !rounded-b-none px-2 xs:!px-4 text-[12px] lg:text-[16px] w-fit sm:w-full`}
                            onClick={(e: any) => handleChangeLink(pathname as string)}
                        >
                            {labelType1}
                        </Button>
                        {/* Button SECONDARY */}
                        <Button
                            type="text"
                            icon={<UploadOutlined />}
                            className={`${type == 2 ? '!font-semibold !text-[#8b5cf6] !bg-[#F3F6FA] !border-t-[3px] !border-[#8b5cf6] !border-2' : '!text-gray-500 !border-b-2 !border-gray-200 '} !flex items-center gap-2 !border-0 !rounded-t-md !rounded-b-none px-2 xs:!px-4 text-[12px] lg:text-[16px]`}
                            onClick={(e: any) => handleChangeLink(pathname2 as string)}
                        >
                            {labelType2}
                        </Button>

                    </div>
                }
                <Breadcrumb
                    separator=">"
                    items={item}
                />
            </div>
        </>

    )
}
