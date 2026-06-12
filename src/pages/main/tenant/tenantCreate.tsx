'use client';

import { Card, Button, Switch, message, notification } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Field } from 'react-final-form';
import { useNavigate } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { CreateTenant, getListIndustry, SelecPackage } from '../../../api/brand';
import BreadcrumbData from '../../../components/Breadcrum';
import { useEffect, useState } from 'react';

export default function CreateTenantPage() {
    const router = useNavigate();
    const [listIndustry, setListIndustry] = useState<any[]>([])
    const [listPackage, setListPackage] = useState<any[]>([])
    const [date, setDate] = useState<any>()
    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdateTenant')
        id?.click()
    }
    function choiceDate(date: any){
        setDate(dayjs(date).format('YYYY-MM-DD'))
    }

    useEffect(() => {
        const ListIndustry = async () => {
            try {
                const res = await getListIndustry()
                const options = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.id
                }));
                console.log('option', options)
                setListIndustry(options)
                console.log("Res", res)
            } catch (err: any) {
                console.log(err)
                notification.error({
                    message: 'Thất bại',
                    description: err?.response?.data?.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            }
        }
        const fetchPackage = async () => {
                try {
                    const res = await SelecPackage();
        
                    const options = res.data.map((item: any) => ({
                        label: item.name,
                        value: item.id,
                    }));
        
                    console.log("res1", res)
        
                    setListPackage(options);
                } catch (err: any) {
                    console.log(err);
        
                    notification.error({
                        message: "Thất bại",
                        description: err?.response?.data?.message,
                    });
                }
            };

        ListIndustry()
        fetchPackage()

    }, [])

    const handleSubmit = async (values: any) => {
        const formData = new FormData()
        formData.append('name', values.name)
        formData.append('businesses_code', values.businesses_code)
        formData.append('domain', values.domain)
        formData.append('password', 'Htech@123')
        formData.append('profession_id', values.profession_id)
        formData.append('payment_tier_id', values.payment_tier_id)
        formData.append('expires_date', date)
        formData.append('email', values.email)
        formData.append('status', String(values.status))
        try {
            const res = await CreateTenant(formData);
            notification.success({
                message: 'Thành công',
            });
            router('/tenantlist')
        } catch (err: any) {
            console.log(err)
            if (err.status_code === 500) {
                notification.error({
                    message: 'Thất bại',
                    description: err?.response?.data?.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            } else {
                notification.error({
                    message: 'Thất bại',
                    description: err?.response?.data?.message,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            }
        }
    };

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List Tenant", href: '/list-tenant' }, { title: 'Create Tenant' }]

    return (
        <div>
            <div>
                <BreadcrumbData title={'Tenant'} item={itemBC} />
            </div>
            <div className="p-6">
                {/* Back */}
                <Button
                    className='mb-2 -mt-2'
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/tenantlist')}
                >
                    Quay lại danh sách
                </Button>

                <Card title="Tạo Tenant mới" className="rounded-2xl shadow-sm">
                    <FinalFormWrapper
                        onSubmit={handleSubmit}
                        classNameButton="hidden"
                        idButton='submitUpdateTenant'
                        initialValues={{
                            status: true,
                        }}
                    >
                        <div className='mb-4'>
                            <FormField
                                name="name"
                                component='input'
                                label="Tên Tenant"
                                placeholder="Nhập tên Tenant"
                                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                className='w-full '
                            />
                        </div>

                        <div className='mb-4'>
                            <FormField
                                name="businesses_code"
                                component='input'
                                label="Mã doanh nghiệp"
                                placeholder="Nhập mã doanh nghiệp"
                                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                className='w-full '
                            />
                        </div>


                        <div className='mb-4'>
                            <FormField
                                name="profession_id"
                                label="Lĩnh vực"
                                component="select"
                                instance={listIndustry[0]?.value}
                                className="w-full border rounded-lg p-2"
                                options={listIndustry}
                            />
                        </div>

                        <div className='mb-4'>
                            <FormField
                                name="payment_tier_id"
                                label="Gói đăng ký"
                                component="select"
                                instance={listPackage[0]?.value}
                                className="w-full border rounded-lg p-2"
                                options={listPackage}
                            />
                        </div>

                        <div className='mb-4'>
                            <FormField
                                name="email"
                                label="Email"
                                component='input'
                                placeholder="Nhập email"
                                validate={(value) => {
                                    if (!value) return "Vui lòng nhập email";
                                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                                    if (!emailRegex.test(value)) {
                                        return 'Email không đúng định dạng';
                                    }
                                }}
                                className='w-full '
                            />
                        </div>

                        <div className='mb-4'>
                            <FormField
                                name="domain"
                                label="Url"
                                component='input'
                                placeholder="Nhập url"
                                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                className='w-full'
                            />
                        </div>

                        <div className='mb-4'>
                            <label className="block text-sm font-medium mb-2">
                                Ngày hết hạn
                            </label>
                            <DatePicker
                                format="DD/MM/YYYY"
                                name="expires_date"
                                className="w-full"
                                onChange={(value) => choiceDate(value)}
                                // Vô hiệu hóa các ngày nhỏ hơn ngày hiện tại
                                disabledDate={(current) => {
                                    return current && current < dayjs().startOf('day');
                                }}
                            />
                        </div>

                        <div className='mb-4'>
                            <Field name="status" type="checkbox">
                                {({ input }) => (
                                    <div className="flex items-center gap-3">
                                        <span>Trạng thái</span>
                                        <Switch
                                            checked={input.value}
                                            onChange={input.onChange}
                                            checkedChildren="Hoạt động"
                                            unCheckedChildren="Khoá"
                                        />
                                    </div>
                                )}
                            </Field>
                        </div>
                        <div className='flex justify-end items-center gap-4'>
                            <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/tenantlist')}>
                                Đóng
                            </button>
                            <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black' onClick={handleSubmitCallId}>
                                Lưu
                            </button>
                        </div>
                    </FinalFormWrapper>
                </Card>
            </div>
        </div>

    );
}
