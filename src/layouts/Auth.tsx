import { Outlet } from 'react-router-dom'
import logo1 from '../assets/logo1.svg'

export function Auth() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
                {/* LEFT PANEL */}
                <div className="bg-blue-600 text-white p-4 md:p-8 rounded-2xl shadow-lg h-fit w-full my-auto">
                    <div className='flex gap-3 items-center justify-center md:justify-start'>
                        <img src={logo1} alt="" className='w-24 md:w-40' />
                    </div>


                    <h2 className="text-xl font-semibold my-3 ">
                        Quản trị & vận hành hệ thống thông tin
                    </h2>

                    <p className="opacity-90 leading-relaxed mb-6 ">
                        Nền tảng giúp doanh nghiệp quản lý, cập nhật và kiểm soát dữ liệu tập trung, đảm bảo tính chính xác, bảo mật và đồng bộ trong toàn hệ thống.
                    </p>

                    <ul className="space-y-3 text-sm ">
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                            Quản lý người dùng
                        </li>

                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                            Cập nhật, lưu trữ và kiểm soát dữ liệu tập trung
                        </li>

                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                            Báo cáo tổng quan & thống kê trực quan
                        </li>
                    </ul>
                </div>
                {/* RIGHT PANEL */}
                <div>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default function LayoutAuth() {
    return (
        <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg h-fit w-full my-auto">
            <div className='flex gap-3 items-center'>
                <div
                    className="bg-white/10 rounded-xl w-16 h-16 flex items-center justify-center shadow-lg">
                    <span
                        className=" text-white font-bold text-3xl">
                        B
                    </span>
                </div>
                <div className="text-3xl font-bold">
                    BrandOS
                </div>
            </div>


            <h2 className="text-xl font-semibold my-3">
                Quản trị & phát triển thương hiệu
            </h2>

            <p className="opacity-90 leading-relaxed mb-6">
                Nền tảng giúp doanh nghiệp xây dựng thương hiệu bền vững, tối ưu hoá hoạt động truyền thông
                và đo lường hiệu quả bằng công nghệ.
            </p>

            <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                    AI Copilot gợi ý nội dung thương hiệu
                </li>

                <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                    Quản trị tài nguyên thương hiệu và approval
                </li>

                <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-300 "></span>
                    Báo cáo KPI & Dashboard trực quan
                </li>
            </ul>

            <p className="mt-6 text-sm opacity-70">
                Đã hỗ trợ hơn 50+ thương hiệu SME tại VN
            </p>
        </div>

    )
}
