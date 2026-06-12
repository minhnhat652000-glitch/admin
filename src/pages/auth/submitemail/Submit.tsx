import { notification } from 'antd';
import { MailOutlined } from '@ant-design/icons';
import FormField from '../../../components/FormField';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import { Link } from 'react-router-dom';
import { useState } from 'react';
// import { ForgotPassword } from '../../../api/auth'; // đổi đúng path API

export default function SubmitEmailResetPassword() {
    const [loading, setLoading] = useState(false);

    const submitReset = async (values: any, form: any) => {
        // try {
        //     setLoading(true);

        //     await ForgotPassword({ email: values.email });

        //     notification.success({
        //         message: 'Gửi email thành công',
        //         description: 'Vui lòng kiểm tra email để đặt lại mật khẩu.',
        //     });

        //     form.reset();
        // } catch (err: any) {
        //     notification.error({
        //         message: 'Gửi email thất bại',
        //         description: err?.response?.data?.message || 'Vui lòng thử lại',
        //     });
        // } finally {
        //     setLoading(false);
        // }
    };

    return (
        <div className="bg-white px-6 py-8 rounded-2xl shadow-lg border max-w-md mx-auto">
            {/* Title */}
            <h1 className="text-black text-[28px] font-bold text-center mb-2">
                Quên mật khẩu
            </h1>

            <p className="text-center text-gray-500 mb-6 text-sm">
                Nhập email đã đăng ký, chúng tôi sẽ gửi link đặt lại mật khẩu cho bạn.
            </p>

            {/* Form */}
            <FinalFormWrapper
                labelButton="Gửi"
                loading={loading}
                classNameButton="w-auto px-8 mt-[1rem] flex py-3 mx-auto bg-blue-600 font-semibold text-white rounded-lg hover:bg-blue-700"
                onSubmit={(values, form) => submitReset(values, form)}
            >
                <div className="relative">
                    <MailOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <FormField
                        name="email"
                        placeholder="you@company.com"
                        component="input"
                        type="email"
                        className="pl-10 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                        validate={(value) => {
                            if (!value) return 'Vui lòng nhập email';
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (!emailRegex.test(value)) {
                                return 'Email không đúng định dạng';
                            }
                        }}
                    />
                </div>
            </FinalFormWrapper>

            {/* Back to login */}
            <div className="text-center mt-6">
                <Link
                    to="/signin"
                    className="text-blue-600 hover:underline text-sm"
                >
                    ← Quay lại đăng nhập
                </Link>
            </div>
        </div>
    );
}
