// import LayoutAuth from '../../../components/LayoutAuth';
import { Input, message, notification } from 'antd';
import FormField from '../../../components/FormField';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Register } from '../../../api/brand';
export default function Signup() {
    const [loading, setLoading] = useState(false);
    const navigation = useNavigate()
    const submitRegister = async (values: any, form: any) => {
        if (values.agree == false) {
            notification.error({
                message: 'Bạn chưa đồng ý với điều khoản sử dụng và chính sách',
                description: 'Vui lòng kiểm tra lại',
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
            return
        }
        let formData = new FormData()
        formData.append('email', values.email);
        formData.append('last_name', values.last_name);
        formData.append('password', values.password);
        formData.append('company', values.company);
        formData.append('vaitro', values.vaitro);

        try {
            setLoading(true); 
            const res = await Register(formData); 
            notification.success({
                message: <span className='text-[18px] text-white font-bold'>Đăng ký thành công</span>,
                description: '',
                style: {
                    backgroundColor: 'green',
                    border: '1px solid green',
                },
            });
            navigation('/signin')
            form.reset()
            console.log("RES:", res);
        } catch (err: any) {
            notification.error({
                message: 'Đăng ký thất bại',
                description: err?.response?.data?.message,
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
        } finally {
            setLoading(false); //tắt loading
        }
    }

    return (
        <div className="bg-white px-6 py-8 rounded-2xl shadow-lg border">
            {/* Tabs */}
            <span className="flex-1 text-black text-[32px] font-bold flex justify-center mb-8" >Đăng ký</span>
            <div className="flex mb-6 w-full gap-4 text-center">
                <Link className="flex-1 px-4 py-2 text-gray-600 rounded-xl bg-slate-200" to={'/signin'} >Đăng nhập</Link>
                <Link className="flex-1 bg-blue-600 px-4 py-2 text-white  font-medium rounded-xl" to={'/signup'}>
                    Đăng ký
                </Link>
            </div>

            {/* Form */}

            <div>
                <FinalFormWrapper
                    labelButton='Tạo tài khoản'
                    loading={loading}
                    initialValues={{ agree: false }}
                    classNameButton='flex mx-auto'
                    onSubmit={(values, form) => submitRegister(values, form)}
                >
                    <FormField
                        name="last_name"
                        classNameLabel='opacity-30 text-[14px]'
                        label="Họ & tên"
                        placeholder='Nguyễn Văn A'
                        component="input"
                        type="text"
                        className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                        validate={(value) => {
                            if (!value) return "Vui lòng nhập họ và tên";
                            if (value.length < 3) return "Tối thiểu 3 ký tự";
                        }}
                    />
                    <FormField
                        name="company"
                        label="Tên công ty"
                        classNameLabel='opacity-30 text-[14px]'
                        placeholder='Công ty TNHH...'
                        component="input"
                        type="text"

                        className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                        validate={(value) => {
                            if (!value) return "Vui lòng nhập công ty";
                        }}
                    />
                    <FormField
                        name="email"
                        label="Email"
                        placeholder='you@company.com'
                        classNameLabel='opacity-30 text-[14px]'
                        component="input"
                        type="text"

                        className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                        validate={(value) => {
                            if (!value) return "Vui lòng nhập email";
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (!emailRegex.test(value)) {
                                return 'Email không đúng định dạng';
                            }
                        }}
                    />
                    <FormField
                        name="password"
                        label="Mật khẩu"
                        classNameLabel='opacity-30 text-[14px]'
                        component="password"
                        placeholder='Nhập mật khẩu'
                        type="password"
                        className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                        validate={(value) => {
                            if (!value) return 'Vui lòng nhập mật khẩu';

                            const passwordRegex =
                                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

                            if (!passwordRegex.test(value)) {
                                return 'Mật khẩu phải ≥ 8 ký tự, gồm chữ thường, chữ hoa và số';
                            }
                        }}
                    />

                    <FormField
                        name="vaitro"
                        classNameLabel='opacity-30 text-[14px]'
                        label="Vai trò"
                        className='py-3 ant-select-custom'
                        component="select"
                        instance="qt"
                        placeholder='Chọn vai trò'
                        options={[
                            { label: "Quản trị", value: "qt" },
                            // { label: "Nhân viên", value: "nv" },
                        ]}
                        validate={(value) => {
                            if (!value) return "Vui lòng nhập vai trò";
                        }}
                    />
                    <FormField
                        type='checkbox'
                        name="agree"
                        className='text-[14px] mt-2'
                        labelCheckbox="Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật."
                        component="checkbox"
                    />

                </FinalFormWrapper>
            </div>
        </div>
    );
}