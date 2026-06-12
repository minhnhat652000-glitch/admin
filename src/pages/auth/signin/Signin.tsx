// import LogoGoogle from '../../../public/asset/logo_google.png'
// import LayoutAuth from '../../../components/LayoutAuth';
import { Image, notification } from 'antd';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { Link, redirect, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Login } from '../../../api/brand';
import { useStore } from '../../../services/store';
export default function Signin() {
    const navigati = useNavigate()
    const { updateUser } = useStore()
    const [loading, setLoading] = useState(false);
    const submit = async (data: any) => {
        const formData = new FormData();
        formData.append('email', data.email);
        formData.append('password', data.password);
        try {
            setLoading(true);
            const res = await Login(formData);
            if (res.access_token) {
                localStorage.setItem('token', JSON.stringify(res.access_token))
            }
            notification.success({
                title: <span className='text-green-500 font-bold'>Đăng nhập thành công</span>,
                description: <span className='text-black font-semibold'>Chào mừng bạn quay lại</span>,
                placement: 'topRight',
            });
            updateUser!(res.data)
            navigati('/dashboard')
        } catch (err: any) {
            console.log(err)
            if (err.status === 401) {
                notification.error({
                    message: 'Đăng nhập thất bại',
                    description: 'Bạn nhập sai tài khoản hoặc mật khẩu, vui lòng thử lại!',
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            } else if (err.status === 403) {
                notification.error({
                    message: 'Đăng nhập thất bại',
                    description: err?.response.data.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            }
            else if (err.status === 500) {
                notification.error({
                    message: 'Thất bại',
                    description: err?.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            } else {
                notification.error({
                    message: 'Thất bại',
                    description: err?.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            }

        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="bg-white px-6 py-12 rounded-2xl shadow-lg border">
            {/* Tabs */}
            <div className="flex mb-6 w-full gap-4 items-center">
                <span className="flex-1 text-black  text-[24px] xs:text-[32px] font-bold" >Đăng nhập</span>
                {/* <span className="flex-1 text-gray-400 text-[14px] xs:text-[16px]">
                    Chưa có tài khoản? <Link className='text-blue-500 hover:underline' to={'/signup'}>Đăng ký</Link>
                </span> */}
            </div>
            {/* <div className="flex mb-6 w-full gap-4 text-center">
                <Link className="flex-1 bg-blue-600 px-4 py-2 text-white font-semibold rounded-xl" to={'/signin'} >Đăng nhập</Link>
                <Link className="flex-1 px-4 py-2 text-gray-600 font-semibold rounded-xl bg-slate-200" to={'/signup'}>
                    Đăng ký
                </Link>
            </div> */}

            <div>
                <FinalFormWrapper
                    labelButton='Đăng nhập'
                    loading={loading}
                    classNameButton='w-auto px-8 mt-[1rem] flex py-3 mx-auto bg-blue-600 font-semibold text-white rounded-lg hover:bg-blue-700'
                    onSubmit={(values) => submit(values)}
                >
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
                        name="agree"
                        className='text-[14px] mt-2'
                        labelCheckbox="Ghi nhớ đăng nhập"
                        component="checkbox"
                        forgetPassword={true}
                    />

                </FinalFormWrapper>
                {/* <div className="flex my-6 w-full gap-4 text-center">
                    <button className="flex-1 px-4 py-2 font-medium hover:bg-blue-500 hover:text-white rounded-xl border flex items-center text-[14px] gap-1"><Image src={''} alt='' width={16} /> Đăng nhập với Google</button>
                    <button className="flex-1 px-4 py-2 font-medium hover:bg-blue-500 hover:text-white rounded-xl border text-[14px]" >
                        SSO công ty
                    </button>
                </div>

                <p className="text-start text-sm text-gray-500 mt-2">
                    Bạn có thể dùng tài khoản công ty hoặc đăng ký nhanh bằng Google / SSO.
                </p> */}
            </div>
        </div>

    );
}