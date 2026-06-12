'use client';

import {
    Card,
    Button,
    Spin,
    notification,
    Switch,
    Tabs,
} from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { message } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { DetailPromt, getListCodePromt, getListGroupPromt, getListIndustry, getListLLMAI, getListModelsAI, UpdatePromt } from '../../../api/brand';
import { Field } from 'react-final-form';
import BreadcrumbData from '../../../components/Breadcrum';
import TabPane from 'antd/es/tabs/TabPane';


export default function EditPromtPage() {
    const router = useNavigate();
    const prompt_id = useParams()
    const [listCodePromt, setListCodePromt] = useState<any>()
    const [listGroup, setListGroup] = useState<any>()
    // const [listIndustry, setListIndustry] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const [initialValues, setInitialValues] = useState<any>(null);
    const [listLLMAI, setListLLMAI] = useState<any[]>([])
    const [listModelsAI, setListModelsAI] = useState<any[]>([])
    const [selectedLLM, setSelectedLLM] = useState<number>()
    useEffect(() => {
        const fetchDashboard = async () => {
            console.log('promt', prompt_id)
            const formData = new FormData()
            formData.append('prompt_id', String(prompt_id.id))
            try {
                const res = await DetailPromt(formData);
                console.log(res)
                setInitialValues(res.data)
                setSelectedLLM(res.data.llm)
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
        const fetchListModelsAI = async () => {
            try {
                const res = await getListModelsAI()
                const options = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.name,
                    llm_key: item.llm_key,
                }));
                setListModelsAI(options)
            } catch (err: any) { }
        }
        const fetchListLLMAI = async () => {
            try {
                const res = await getListLLMAI()
                const options = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.key
                }));
                setListLLMAI(options)
            } catch (err: any) { }
        }
        const fetchCodePromt = async () => {
            try {
                const res = await getListCodePromt()
                console.log('res1', res)
                const options1 = res.data.map((item: any) => ({
                    label: item,
                    value: item
                }));
                console.log('options1', options1)
                setListCodePromt(options1)
            } catch (err: any) {
            }
        }
        const fecthListGroup = async () => {
            try {
                const res = await getListGroupPromt()
                console.log('res2', res)
                const options2 = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.key
                }));
                console.log('option2', options2)
                setListGroup(options2)
            } catch (err: any) {
            }
        }
        fetchListModelsAI()
        fetchListLLMAI()
        fetchCodePromt()
        fecthListGroup()
        fetchDashboard();
    }, []);


    const filteredModels = listModelsAI.filter(
        item => item.llm_key === selectedLLM
    )
    // useEffect(() => {
    //     if (listLLMAI.length) {
    //         setSelectedLLM(listLLMAI[0].value)
    //     }
    // }, [listLLMAI])

    const [selectedModel, setSelectedModel] = useState()
    const [flag, setFlag] = useState<boolean>(false)
    useEffect(() => {
        if (filteredModels.length > 0) {
            setSelectedModel(filteredModels[0].value)
        }
    }, [filteredModels])

    function onChangeSelect(value: any) {
        setSelectedLLM(value)
        setFlag(false)
    }

    function onChangeModels(value: any) {
        setFlag(true)
    }

    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdateAgent')
        id?.click()
    }

    const handleSubmit = async (values: any) => {
        const formData = new FormData()
        formData.append('prompt_id', String(prompt_id.id))
        formData.append('name', values.name ? values.name : '')
        formData.append('code', values.code ? values.code : '')
        formData.append('profession_id', '1')
        formData.append('group', values.group_id ? values.group_id : '')
        formData.append('role', values.role ? values.role : '')
        formData.append('description', values.description ? values.description : '')
        formData.append('task', values.task ? values.task : '')
        formData.append('llm', values.llm ? values.llm : '')
        formData.append('model', flag ? values.model : selectedModel)
        formData.append('suggest', values.suggest ? values.suggest : '')
        formData.append('goal', values.goal ? values.goal : '')
        formData.append('required', values.required ? values.required : '')
        formData.append('json_schema', values.json_schema ? values.json_schema : '')
        formData.append('workflow', values.workflow ? values.workflow : '')
        formData.append('status', String(values.status))

        try {
            setLoading(true)
            const res = await UpdatePromt(formData);
            notification.success({
                message: 'Thành công',
            });
            router('/list-agent')
        } catch (err: any) {
            console.log(err)
            setLoading(false)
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
        } finally {
            setLoading(false)
        }

    };

    if (!initialValues) {
        return (
            <div className="flex justify-center p-10">
                <Spin />
            </div>
        );
    }

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List Agent", href: '/list-agent' }, { title: 'Update Agent' }]

    return (
        <div>
            <div>
                <BreadcrumbData title={'Agent'} item={itemBC} />
            </div>
            <div className="p-6">
                <Button
                    type="link"
                    className='mb-2'
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/list-agent')}
                >
                    Quay lại danh sách
                </Button>

                <Card
                    className="rounded-2xl shadow-sm"
                    title={`Chỉnh sửa: ${initialValues.name}`}
                >
                    <FinalFormWrapper
                        loading={loading}
                        onSubmit={handleSubmit}
                        initialValues={initialValues}
                        idButton='submitUpdateAgent'
                        labelButton="Lưu thay đổi"
                        classNameButton="px-8 py-3 block ms-auto bg-blue-600 text-white rounded-lg hidden"
                    >
                        <Tabs defaultActiveKey="1" centered className='[&_.ant-tabs-tab]:text-sm md:[&_.ant-tabs-tab]:text-lg'>
                            <TabPane tab="Thông tin Agent" key="1">
                                <div className='mb-4'>
                                    <FormField
                                        name="name"
                                        label="Tên Agent"
                                        component="input"
                                        placeholder="Nhập tên Agent"
                                        validate={(v) => (!v ? 'Bắt buộc nhập họ tên' : undefined)}
                                        className='w-full'
                                    />
                                </div>
                                <div className='mb-4'>
                                    <FormField
                                        name="group_id"
                                        label="Nhóm Agent"
                                        component="select"
                                        instance={initialValues?.group_id ? initialValues.group_id : listGroup[0]?.value}
                                        className="w-full border rounded-lg p-2"
                                        options={listGroup}
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="code"
                                        label="Code promt"
                                        component="select"
                                        instance={initialValues?.code ? initialValues.code : listCodePromt[0]?.value}
                                        className="w-full border rounded-lg p-2"
                                        options={listCodePromt}
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="description"
                                        label="Giới thiệu"
                                        component="textarea"
                                        row={8}
                                        placeholder="Nhập giới thiệu"
                                        className='w-full'
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="workflow"
                                        label="Mô tả luồng chi tiết"
                                        component="editor"
                                        placeholder="Nhập mô tả luồng chi tiết"
                                        className='w-full'
                                    />
                                </div>
                            </TabPane>
                            <TabPane tab="System Prompt" key="2">

                                <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                                    <div className='mb-4'>
                                        <FormField
                                            name="llm"
                                            label="LLM AI"
                                            component="select"
                                            // instance={selectedLLM}
                                            className="w-full border rounded-lg p-2"
                                            options={listLLMAI}
                                            onChangeData={(value) => onChangeSelect(value)}
                                        />
                                    </div>

                                    <div className='mb-4'>
                                        <FormField
                                            name="model"
                                            label="Models AI"
                                            component="select"
                                            // instance={selectedModel}
                                            className="w-full border rounded-lg p-2"
                                            options={filteredModels}
                                            onChangeData={(value) => onChangeModels(value)}
                                        />
                                    </div>
                                </div>

                                <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                                    <div className='mb-4 col-span-1'>
                                        <FormField
                                            name="role"
                                            label="Vai trò"
                                            component="textarea"
                                            placeholder="Nhập chức vụ"
                                            row={8}
                                            className='w-full'
                                        />
                                    </div>

                                    <div className='mb-4 col-span-1'>
                                        <FormField
                                            name="task"
                                            label="Nhiệm vụ"
                                            component="textarea"
                                            row={8}
                                            placeholder="Nhập nhiệm vụ"
                                            className='w-full'
                                        />
                                    </div>
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="suggest"
                                        label="Gợi ý phân tích"
                                        component="textarea"
                                        row={8}
                                        placeholder="Nhập gợi ý phân tích"
                                        className='w-full'
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="goal"
                                        label="Các bước thực hiện"
                                        component="textarea"
                                        row={8}
                                        placeholder="Nhập các bước thực hiện"
                                        className='w-full '
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="required"
                                        label="Ràng buộc"
                                        component="textarea"
                                        row={8}
                                        placeholder="Nhập ràng buộc"
                                        className='w-full '
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="json_schema"
                                        label="Cấu trúc đầu ra (Bắt buộc dạng JSON)"
                                        component="textarea"
                                        row={8}
                                        placeholder="Nhập cấu trúc"
                                        className='w-full'
                                    />
                                </div>
                            </TabPane>
                        </Tabs>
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
                            <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-agent')}>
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
