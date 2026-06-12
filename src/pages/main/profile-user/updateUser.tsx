import { UploadOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Col, Form, Input, notification, Row, Upload } from "antd";
import BreadcrumbData from "../../../components/Breadcrum";
import FinalFormWrapper from "../../../components/FinalFormWrapper";
import FormField from "../../../components/FormField";
import { useStore } from "../../../services/store";
import { useEffect, useState } from "react";
import { DetailUser, UpdateUser } from "../../../api/brand";
import type { User } from "../../../card/card";
import { useParams } from "react-router-dom";
import AvatarImage from "../../../components/AvatarImage";

const UserProfileUpdate = () => {
    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Thông tin cá nhân', href: '/profile' }, { title: 'Cập nhật thông tin' }]
    const [profileUser, setProfileUser] = useState<User>({})
    const userID = useParams()
    useEffect(() => {
        const fetchDetailUser = async () => {
            const formData = new FormData()
            formData.append('user_id', String(userID.id))
            try {
                const res = await DetailUser(formData);
                setProfileUser(res.data)
                console.log('RES:', res);
            } catch (err: any) {
                notification.error({
                    message: 'Thất bại',
                    description: err?.response?.data?.message || 'Có lỗi xảy ra',
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            }
        };

        fetchDetailUser();
    }, []);

    const handleFinish = async (values: any, form: any) => {
        console.log(values);
        const formData = new FormData()
        formData.append('user_id', String(userID.id))
        formData.append('last_name', values.last_name)
        formData.append('first_name', values.first_name)
        formData.append('email', values.email)
        formData.append('phone', values.phone)
        formData.append('password', values.password === undefined ? '' : values.password)
        formData.append('confirmpassword', values.confirmpassword === undefined ? '' : values.confirmpassword)
        formData.append('is_activated', 'true')
        try {
            const res = await UpdateUser(formData);
            notification.success({
                message: <span className='text-[18px] text-white font-bold'>Lưu thành công</span>,
                description: '',
                style: {
                    backgroundColor: 'green',
                    border: '1px solid green',
                },
            });
        } catch (err: any) {
            console.log(err)
            notification.error({
                message: 'Thất bại',
                description: err?.response?.data?.message || 'Có lỗi xảy ra',
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
        }
    };

    return (
        <div>
            <div>
                <BreadcrumbData title="Cập nhật thông tin" item={itemBC} />
            </div>
            <div className="min-h-screen  p-4 md:p-8">
                <Card
                    className="max-w-4xl mx-auto rounded-2xl shadow-sm"
                    title={
                        <div className="text-lg font-semibold">
                            Thông tin cá nhân
                        </div>
                    }
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {/* LEFT: AVATAR */}
                        <div className="flex flex-col items-center gap-4">
                            <AvatarImage name={profileUser?.last_name} size={120} />
                            <Upload
                                showUploadList={false}
                                beforeUpload={() => false}
                            >
                                <Button icon={<UploadOutlined />}>
                                    Đổi ảnh đại diện
                                </Button>
                            </Upload>
                        </div>

                        {/* RIGHT: FORM */}
                        <div className="md:col-span-2">
                            <FinalFormWrapper
                                initialValues={profileUser}
                                // loading={loading}
                                labelButton={<div className="flex items-center gap-2"><span>Lưu</span></div>}
                                classNameButton='flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 shadow-lg hover:shadow-xl hover:opacity-90 active:scale-95 transition-all mx-auto'
                                onSubmit={(values, form) => handleFinish(values, form)}
                            >
                                <Row gutter={[32, 8]} >
                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="email"
                                            label="Email"
                                            placeholder='you@company.com'
                                            classNameLabel='opacity-30 text-[14px]'
                                            component="input"
                                            type="text"
                                            disabled={true}
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (!value) return "Vui lòng nhập email";
                                                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                                                if (!emailRegex.test(value)) {
                                                    return 'Email không đúng định dạng';
                                                }
                                            }}
                                        />
                                    </Col>
                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="first_name"
                                            label="Họ "
                                            placeholder='Họ '
                                            classNameLabel='opacity-70 text-[14px]'
                                            component="input"
                                            type="text"
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (!value) return "Vui lòng nhập họ ";
                                            }}
                                        />
                                    </Col>

                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="last_name"
                                            label="Tên "
                                            placeholder='Tên '
                                            classNameLabel='opacity-70 text-[14px]'
                                            component="input"
                                            type="text"
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (!value) return "Vui lòng nhập tên";
                                            }}
                                        />
                                    </Col>

                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="phone"
                                            label="Số điện thoại"
                                            placeholder='Số điện thoại'
                                            classNameLabel='opacity-70 text-[14px]'
                                            component="input"
                                            type="text"
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (value) {
                                                    if (!/^\d+$/.test(value)) {
                                                        return 'Số điện thoại chỉ được chứa chữ số';
                                                    }
                                                    if (value.length < 10) {
                                                        return 'Số điện thoại phải có ít nhất 10 chữ số';
                                                    }
                                                }
                                            }}
                                        />
                                    </Col>
                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="password"
                                            label="Mật khẩu"
                                            classNameLabel='opacity-30 text-[14px]'
                                            component="password"
                                            placeholder='Nhập mật khẩu'
                                            type="password"
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (value) {
                                                    const passwordRegex =
                                                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

                                                    if (!passwordRegex.test(value)) {
                                                        return 'Mật khẩu phải ≥ 8 ký tự, gồm chữ thường, chữ hoa và số';
                                                    }
                                                }
                                            }}
                                        />
                                    </Col>
                                    <Col xs={24} md={12} xl={24}>
                                        <FormField
                                            name="confirmpassword"
                                            label="Xác nhận lại mật khẩu"
                                            classNameLabel='opacity-30 text-[14px]'
                                            component="password"
                                            placeholder='Nhập lại mật khẩu'
                                            type="password"
                                            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2"
                                            validate={(value) => {
                                                if (value) {
                                                    const passwordRegex =
                                                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

                                                    if (!passwordRegex.test(value)) {
                                                        return 'Mật khẩu phải ≥ 8 ký tự, gồm chữ thường, chữ hoa và số';
                                                    }
                                                }
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </FinalFormWrapper>
                        </div>
                    </div>
                </Card>
            </div>
        </div>

    );
};

export default UserProfileUpdate;