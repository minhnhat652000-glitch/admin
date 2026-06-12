'use client';

import { Card, Typography, App, DatePicker, notification, Table, Button } from "antd";
import { FileTextOutlined, EyeOutlined, DeleteOutlined, FileWordOutlined, FileExcelOutlined, FilePptOutlined, FilePdfOutlined, FileImageOutlined, FileOutlined, InboxOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import FinalFormWrapper from "../../../components/FinalFormWrapper";
import FormField from "../../../components/FormField";
import { useEffect, useState } from "react";
import { DetailKnowledge, getListTenant, UpdateKnowledge } from "../../../api/brand";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import BreadcrumbData from "../../../components/Breadcrum";
import Dragger from "antd/es/upload/Dragger";
import { useNavigate, useParams } from "react-router-dom";

const { Text } = Typography;

export default function UpdateBrandBook() {
    const router = useNavigate();

    const knowledge = useParams()
    const [listTenant, setListTenant] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const [files, setFiles] = useState<any[]>([]);
    const [dataDetail, setDataDetail] = useState<any>()
    const navigate = useNavigate();
    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdateBrandbook')
        id?.click()
    }

    const handleSubmit = async (values: any) => {
        if (files.length == 0) {
            notification.error({
                message: 'Thất bại',
                description: 'Bạn chưa có tệp nào hết, bắt buộc phải có tệp',
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
            return
        }
        const formData = new FormData()
        files.forEach((file: any) => {
            if (file.path) {
                formData.append('file', '');

            } else {
                formData.append('file', file.originFileObj || file);

            }
        });
        formData.append('knowledge_id', String(knowledge.id))
        formData.append('tenant_id', values.tenant_id)
        formData.append('color', values.color)
        formData.append('font', values.font)
        setLoading(true)
        try {
            const res = await UpdateKnowledge(formData);
            notification.success({
                message: 'Cập nhật thành công',
            });
            if (res) {
                navigate('/list-brandbook')
            }
        } catch (err: any) {
            setLoading(false)
            notification.error({
                message: 'Thất bại',
                description: err?.response?.data?.message,
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
        } finally {
            setLoading(false);
        };
        console.log("Form values:", values);
    };

    const handleUploadChange = (info: any) => {

        const latestFile = info.slice(-1);
        setFiles(latestFile);
        // setFiles((prev) => {
        //     const map = new Map();

        //     [...prev, ...info].forEach((f) => {
        //         map.set(f.uid, f);
        //     });

        //     return Array.from(map.values());
        // });
    };
    const handleRemoveFile = (uid: any) => {
        notification.success({
            message: <span className="text-white font-bold">Đã xóa tệp {uid?.name} </span>,
            style: {
                backgroundColor: 'green',
            },
        });
        setFiles((prev) => prev.filter((file) => file.uid !== uid.uid));
    };

    useEffect(() => {

        const ListTenant = async () => {
            try {
                const res = await getListTenant()
                const options = res.data.map((item: any) => ({
                    label: item.name,
                    value: item.id
                }));
                setListTenant(options)
            } catch (err: any) {
                console.log(err)
            }
        }
        const detailBrandbook = async () => {
            const formData = new FormData()
            formData.append('knowledge_id', '1')
            try {
                const res = await DetailKnowledge(formData)
                setDataDetail(res.data)
                const option = [{
                    name: res.data.file_name,
                    path: res.data.file_path,
                    lastModifiedDate: res.data.created_at,
                    size: res.data.size
                }]
                setFiles(option)
                if (res) {
                    ListTenant()
                }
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
        detailBrandbook()
    }, [])

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List Brandbook", href: '/list-brandbook' }, { title: 'Update Brandbook' }]

    return (
        <div>
            <div>
                <BreadcrumbData title={'Brandbook'} item={itemBC} />
            </div>
            <div className="p-6">
                <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/list-brandbook')}
                >
                    {'Quay về trang danh sách'}
                </Button>
                <div className="bg-white shadow rounded-lg p-6">
                    <FinalFormWrapper
                        onSubmit={handleSubmit}
                        loading={loading}
                        labelButton="Lưu"
                        idButton='submitUpdateBrandbook'
                        initialValues={dataDetail}
                        classNameButton="bg-blue-600 text-white block ms-auto hidden"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                            <div className="col-span-2">
                                <FormField
                                    name="tenant_id"
                                    label="Tenant"
                                    component="select"
                                    instance={dataDetail?.tenant_id ? dataDetail.tenant_id : listTenant[0]?.value}
                                    className="w-full border rounded-lg p-2"
                                    options={listTenant}
                                />
                            </div>

                            <div className="col-span-1">
                                <FormField
                                    name="font"
                                    label="Font chữ"
                                    component="select"
                                    className="w-full border rounded-lg p-2"
                                    options={[
                                        { label: "Arial", value: "arial" },
                                        { label: "Times New Roman", value: "time_new_roman" },
                                        { label: "Boroto", value: "boroto" },
                                    ]}
                                />
                            </div>

                            <div className="col-span-1">
                                <FormField
                                    name="color"
                                    label="Màu sắc"
                                    component="color"
                                    className="w-full border rounded-lg p-2"
                                />
                            </div>


                        </div>

                        <div className="mb-6">
                            <div className="" style={{
                                border: 'none',
                                background: 'none',
                                padding: 0
                            }}>
                                <p className="mb-2 font-medium">Upload file</p>
                                <Dragger
                                    multiple={false}
                                    accept=".pdf,.docx,.xlsx,.pptx"
                                    beforeUpload={() => false}
                                    fileList={files}
                                    onChange={(info) => {
                                        handleUploadChange(info.fileList)
                                    }}
                                    showUploadList={false}

                                    className=" mb-4"
                                >
                                    <p className="ant-upload-drag-icon flex flex-col items-center justify-center">
                                        <InboxOutlined />
                                    </p>
                                    <p className="ant-upload-text ">Kéo & thả DOCX, PDF, XLSX, PPTX</p>
                                    <p className="ant-upload-hint !text-[12px] lg:!text-[14px]">
                                        Brandbook, Financial report, IMC plan
                                    </p>
                                </Dragger>
                            </div>
                        </div>

                        <div className="mb-4 space-y-4 bg-gray-50">
                            <FileItem files={files} onDelete={(e: any) => handleRemoveFile(e)} />
                        </div>

                        <div className='flex justify-end items-center gap-4'>
                            <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-brandbook')}>
                                Đóng
                            </button>
                            <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black' onClick={handleSubmitCallId}>
                                Lưu
                            </button>
                        </div>

                    </FinalFormWrapper>
                </div>
            </div>
        </div>

    )
}

function FileItem({ files, onDelete }: any) {
    const getFileType = (fileName: string) => {
        const ext = fileName.split(".").pop()?.toLowerCase();

        switch (ext) {
            case "doc":
            case "docx":
                return "word";
            case "xls":
            case "xlsx":
                return "excel";
            case "ppt":
            case "pptx":
                return "powerpoint";
            case "pdf":
                return "pdf";
            case "jpg":
            case "jpeg":
            case "png":
            case "webp":
                return "image";
            default:
                return "other";
        }
    };

    const renderFileIcon = (fileName: string) => {
        const type = getFileType(fileName);

        switch (type) {
            case "word":
                return <FileWordOutlined className="text-blue-600 text-lg" />;
            case "excel":
                return <FileExcelOutlined className="text-green-600 text-lg" />;
            case "powerpoint":
                return <FilePptOutlined className="text-orange-500 text-lg" />;
            case "pdf":
                return <FilePdfOutlined className="text-red-600 text-lg" />;
            case "image":
                return <FileImageOutlined className="text-purple-500 text-lg" />;
            default:
                return <FileOutlined className="text-gray-500 text-lg" />;
        }
    };

    const handleView = (files: any) => {
        console.log(files)
        if (files.path) {
            window.open(files.path, "_blank", "noopener,noreferrer");
        } else {
            const file = files.originFileObj;

            if (file) {
                const fileUrl = URL.createObjectURL(file);
                window.open(fileUrl, "_blank", "noopener,noreferrer");
            }
        }

    };

    const formatFileSize = (bytes?: number) => {
        if (!bytes) return '—';
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
        return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    };
    const columns: ColumnsType<any> = [
        {
            title: "Tài liệu",
            dataIndex: "name",
            key: "name",
            render: (text: string) => (
                <div className="flex items-center gap-3">
                    {renderFileIcon(text)}
                    <div>
                        <div className="font-medium">{text}</div>
                    </div>
                </div>
            ),
        },
        {
            title: "Kích thước",
            dataIndex: "size",
            key: "size",
            render: (value: number) => (<div>{formatFileSize(value)}</div>)
        },
        {
            title: "Ngày tệp được lưu",
            dataIndex: "lastModifiedDate",
            key: "lastModifiedDate",
            render: (value: string) =>
                dayjs(value).format('DD/MM/YYYY'),
        },
        {
            title: "Hành động",
            key: "action",
            width: 120,
            render: (_, record) => (
                <div className="flex items-center gap-4">
                    <EyeOutlined

                        onClick={() => handleView(record)}
                        className="text-gray-500 hover:text-blue-600 cursor-pointer text-lg"
                    />
                    <DeleteOutlined
                        onClick={() => onDelete(record)}
                        className="text-gray-400 hover:text-red-500 cursor-pointer text-lg"
                    />
                </div>
            ),
        },
    ];


    return (
        <Table
            columns={columns}
            dataSource={files}
            rowKey="name"
            pagination={{ pageSize: 5 }}
            className="rounded-xl"
        />
    );
}