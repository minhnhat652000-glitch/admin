import { notification } from 'antd';
import FormField from '../../../components/FormField';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
// import { ResetPassword } from '../../../api/auth'; // đổi đúng path API

export default function ResetPassword() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get('token');

    const submitResetPassword = async (values: any, form: any) => {
        // 1️⃣ Check token
        if (!token) {
            notification.error({
                message: 'Link không hợp lệ',
                description: 'Vui lòng kiểm tra lại email reset mật khẩu',
            });
            return;
        }

        // 2️⃣ Check password match (CÁCH 1)
        if (values.password !== values.confirm_password) {
            notification.error({
                message: 'Mật khẩu không khớp',
                description: 'Vui lòng nhập lại mật khẩu xác nhận',
            });
            return;
        }

        try {
            setLoading(true);

            // await ResetPassword({
            //     token,
            //     password: values.password,
            // });

            notification.success({
                message: 'Đặt lại mật khẩu thành công',
                description: 'Bạn có thể đăng nhập với mật khẩu mới',
            });

            form.reset();
            navigate('/signin');
        } catch (err: any) {
            notification.error({
                message: 'Đặt lại mật khẩu thất bại',
                description: err?.response?.data?.message || 'Vui lòng thử lại',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white px-6 py-8 rounded-2xl shadow-lg border max-w-md mx-auto">
            {/* Title */}
            <h1 className="text-black text-[28px] font-bold text-center mb-2">
                Đặt lại mật khẩu
            </h1>

            <p className="text-center text-gray-500 mb-6 text-sm">
                Nhập mật khẩu mới cho tài khoản của bạn
            </p>

            {/* Form */}
            <FinalFormWrapper
                labelButton="Cập nhật mật khẩu"
                loading={loading}
                classNameButton="w-auto px-8 mt-[1rem] flex py-3 mx-auto bg-blue-600 font-semibold text-white rounded-lg hover:bg-blue-700"
                onSubmit={(values, form) => submitResetPassword(values, form)}
            >
                <FormField
                    name="password"
                    label="Mật khẩu mới"
                    component="password"
                    type="password"
                    placeholder="Nhập mật khẩu mới"
                    className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                    validate={(value) => {
                        if (!value) return 'Vui lòng nhập mật khẩu';

                        const passwordRegex =
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

                        if (!passwordRegex.test(value)) {
                            return 'Mật khẩu ≥ 8 ký tự, gồm chữ hoa, chữ thường và số';
                        }
                    }}
                />

                <FormField
                    name="confirm_password"
                    label="Xác nhận mật khẩu"
                    component="password"
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                    validate={(value) => {
                        if (!value) return 'Vui lòng xác nhận mật khẩu';
                    }}
                />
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
