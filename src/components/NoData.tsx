import { Image } from "antd";
import Nodata from "../assets/no_data.png"
import { useTranslation } from "react-i18next";

export default function NoData({ title, label, className }: any) {
    const { t } = useTranslation()
    return (
        <div className={`flex text-center justify-center flex-col ${className}`}>
            <div className="mx-auto">
                <img src={Nodata} width={100} height={100} alt="" />
            </div>
            <div>
                <p className="text-[18px] font-bold text-gray-400 opacity-80">{t(title)}</p>
                <span className="text-[16px] font-bold text-gray-400 opacity-50">{t(label)}</span>
            </div>
        </div>
    )
}
