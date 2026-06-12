'use client';

import { Card, Button, Switch, message, notification, Tabs } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Field } from 'react-final-form';
import { useNavigate } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { CreatePromt, getListCodePromt, getListGroupPromt, getListIndustry, getListLLMAI, getListModelsAI } from '../../../api/brand';
import { useEffect, useState } from 'react';
import BreadcrumbData from '../../../components/Breadcrum';
import TabPane from 'antd/es/tabs/TabPane';




export default function CreatePromttPage() {
    const router = useNavigate();
    const [listCodePromt, setListCodePromt] = useState<any[]>([])
    const [listGroup, setListGroup] = useState<any[]>([])
    const [listLLMAI, setListLLMAI] = useState<any[]>([])
    const [listModelsAI, setListModelsAI] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const [selectedLLM, setSelectedLLM] = useState<number>()
    useEffect(() => {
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
                setListCodePromt(options1)
            } catch (err: any) { }
        }
        const fecthListGroup = async () => {
            try {
                const res = await getListGroupPromt()
                console.log('res2', res)
                const options2 = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.key
                }));
                setListGroup(options2)
            } catch (err: any) { }
        }
        fetchListModelsAI()
        fetchListLLMAI()
        fetchCodePromt()
        fecthListGroup()
    }, [])
    const filteredModels = listModelsAI.filter(
        item => item.llm_key === selectedLLM
    )
    useEffect(() => {
        if (listLLMAI.length) {
            setSelectedLLM(listLLMAI[0].value)
        }
    }, [listLLMAI])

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

    function handleSubmitCallId() {
        const id = document.getElementById('submitAddAgent')
        id?.click()
    }

    function onChangeModels(value: any) {
        setFlag(true)
    }


    const handleSubmit = async (values: any) => {
        const formData = new FormData()
        formData.append('name', values.name ? values.name : '')
        formData.append('code', values.code ? values.code : '')
        formData.append('profession_id', '1')
        formData.append('group', values.group_id ? values.group_id : '')
        formData.append('role', values.role ? values.role : '')
        formData.append('description', values.description ? values.description : '')
        formData.append('task', values.task ? values.task : '')
        formData.append('llm', values.llm ? values.llm : '')
        formData.append('model',flag ? values.model : selectedModel)
        formData.append('suggest', values.suggest ? values.suggest : '')
        formData.append('goal', values.goal ? values.goal : '')
        formData.append('required', values.required ? values.required : '')
        formData.append('json_schema', values.json_schema ? values.json_schema : '')
        formData.append('workflow', values.workflow ? values.workflow : '')
        formData.append('status', String(values.status))
        try {
            setLoading(true)
            const res = await CreatePromt(formData);
            notification.success({
                title: 'Thành công',
            });
            router('/list-agent')
        } catch (err: any) {
            setLoading(false)
            console.log(err)
            if (err.status_code === 500) {
                notification.error({
                    title: 'Thất bại',
                    description: err?.response?.data?.title,
                    style: {
                        backgroundColor: '#fee2e2',
                        border: '1px solid #fca5a5',
                    },
                });
            } else {
                notification.error({
                    title: 'Thất bại',
                    description: err?.response?.data?.title,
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

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List Agent", href: '/list-agent' }, { title: 'Create Agent' }]

    return (
        <div>
            <div>
                <BreadcrumbData title={'Agent'} item={itemBC} />
            </div>
            <div className="p-6">
                {/* Back */}
                <Button
                    type="link"
                    className='mb-2'
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/list-agent')}
                >
                    Quay lại danh sách
                </Button>

                <Card title="Tạo Agent" className="rounded-2xl shadow-sm">
                    <FinalFormWrapper
                        onSubmit={handleSubmit}
                        loading={loading}
                        labelButton="Lưu"
                        idButton='submitAddAgent'
                        classNameButton="bg-blue-600 text-white block ms-auto hidden"
                        initialValues={{
                            status: true,
                        }}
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
                                        className='w-full '
                                    />
                                </div>
                                <div className='mb-4'>
                                    <FormField
                                        name="group_id"
                                        label="Nhóm Agent"
                                        component="select"
                                        instance={listGroup[0]?.value}
                                        className="w-full border rounded-lg p-2"
                                        options={listGroup}
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="code"
                                        label="Code promt"
                                        component="select"
                                        instance={listCodePromt[0]?.value}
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
                                            instance={selectedLLM}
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
                                            instance={selectedModel}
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
                                            row={8}
                                            placeholder="Nhập chức vụ"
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
                                        className='w-full '
                                    />
                                </div>
                            </TabPane>
                        </Tabs>


                        {/* <div className='mb-4'>
                        <FormField
                            name="profession_id"
                            label="Lĩnh vực"
                            component="select"
                            className="w-full border rounded-lg p-2"
                            options={listIndustry}
                        />
                    </div> */}




                        <div className='mb-4'>
                            <Field name="status" type="checkbox">
                                {({ input }) => (
                                    <div className="flex items-center gap-3">
                                        <span>Trạng thái</span>
                                        <Switch
                                            defaultChecked={true}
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
