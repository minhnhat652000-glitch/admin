'use client';

import {
    Card,
    Button,
    Spin,
    notification,
    Switch,
} from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { DetailIndustry, UpdateIndustry } from '../../../api/brand';
import BreadcrumbData from '../../../components/Breadcrum';
import { Field } from 'react-final-form';



export default function EditIndustryPage() {
    const router = useNavigate();
    const profession_id = useParams()


    const [initialValues, setInitialValues] = useState<any>();


    useEffect(() => {
        const fetchIndustry = async () => {
            console.log('industry', profession_id)
            const formData = new FormData()
            formData.append('profession_id', String(profession_id.id))
            try {
                const res = await DetailIndustry(formData);
                console.log(res)
                setInitialValues(res.data)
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

        fetchIndustry();
    }, []);

    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdateIndustry')
        id?.click()
    }

    const handleSubmit = async (values: any) => {
        const formData = new FormData()
        formData.append('name', values.name)
        formData.append('status', values.status)
        formData.append('profession_id', String(profession_id.id))
        console.log('data', values)
        try {
            const res = await UpdateIndustry(formData);
            notification.success({
                message: 'Thành công',
            });
            router('/list-industry')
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

    if (!initialValues) {
        return (
            <div className="flex justify-center p-10">
                <Spin />
            </div>
        );
    }

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Lĩnh vực', href: '/list-industry' }, { title: 'Chỉnh Sửa Lĩnh vực' }]

    return (
        <div>
            <div>
                <BreadcrumbData title='Lĩnh vực' item={itemBC} />
            </div>
            <div className="p-6 min-h-[76vh]">
                <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/list-industry')}
                >
                    Quay lại danh sách
                </Button>

                <Card
                    className="rounded-2xl shadow-sm"
                    title={
                        <>
                            Chỉnh sửa lĩnh vực:{" "}
                            <span className="font-bold text-blue-600">
                                {initialValues.name}
                            </span>
                        </>
                    }
                >
                    <FinalFormWrapper
                        onSubmit={handleSubmit}
                        initialValues={initialValues}
                        labelButton="Lưu thay đổi"
                        idButton='submitUpdateIndustry'
                        classNameButton="px-8 py-3 block ms-auto bg-blue-600 text-white rounded-lg hidden"
                    >
                        {/* NAME */}
                        <FormField
                            name="name"
                            label="Tên Lĩnh vực"
                            component="input"
                            validate={(v) => (!v ? 'Bắt buộc nhập tên lĩnh vực' : undefined)}
                            className='w-full mb-3'
                        />

                        <div className='mb-4'>
                            <Field name="status" type="checkbox">
                                {({ input }) => (
                                    <div className="flex items-center gap-3">
                                        <span>Trạng thái</span>
                                        <Switch
                                            checked={input.value}
                                            onChange={input.onChange}
                                            checkedChildren="Hoạt động"
                                            unCheckedChildren="Ngưng hoạt động"
                                        />
                                    </div>
                                )}
                            </Field>
                        </div>
                        <div className='flex justify-end items-center gap-4'>
                            <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-industry')}>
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
