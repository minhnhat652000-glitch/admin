"use client";
import { Tag, Space, type TableProps, Flex, Tooltip, Input, notification, Modal, Select, Spin } from "antd";
import {
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import TableFiled from "../../../components/Table";
import { DatePicker } from 'antd';
import type { TableItem } from "../../../card/card";
import { Link } from "react-router-dom";
import BreadcrumbData from "../../../components/Breadcrum";
import { useEffect, useState } from "react";
import { DeleteDashboard, getListDashboard, getListTenant } from "../../../api/brand";
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import Delete from "../../../assets/Icon-Delete.gif"
import dayjs, { Dayjs } from "dayjs";
import { debounce } from "lodash";
const { RangePicker } = DatePicker;


export default function DataList() {

    const [listDashboard, setListDashboard] = useState<any[]>([])
    const [spinner, setSpinner] = useState<boolean>(false)
    const [selectedDashboard, setSelectedDashboard] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loadingRemove, setLodingRemove] = useState(false)

    const [loading, setLoading] = useState(false)
    const [selectTenant, setSelectTenant] = useState<any[]>()

    const [keyword, setKeyword] = useState("");
    const [select, setSelect] = useState("");
    const [date, setDate] = useState<[Dayjs | null, Dayjs | null]>([null, null])

    const ListDashboard = async () => {

        let formData = new FormData()
        formData.append('search', keyword)
        formData.append('tenant_id', String(select))
        formData.append('fr_date' , date?.[0] ? date[0]?.format("YYYY-MM") : "")
        formData.append('to_date' , date?.[1] ? date[1]?.format("YYYY-MM") : "")
        try {
            setSpinner(false)
            const res = await getListDashboard(formData)
            setListDashboard(res.data)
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
            setSpinner(true)
        } finally {
            setSpinner(false)
        }
    }

    useEffect(() => {
        ListDashboard()
    }, [keyword, select,date])

    useEffect(() => {
        const selectListTenant = async () => {
            try {
                setLoading(false)
                const res = await getListTenant()

                let list = res.data.map((item: any) => {
                    return {
                        value: item.id,
                        label: item.name
                    }
                })
                list.unshift({ value: "", label: 'Tất cả' })
                setSelectTenant(list)
            } catch (err: any) {
                setLoading(true)
            } finally {
                setLoading(false)
            }
        }
        selectListTenant()
    }, [])

    const columns: TableProps<TableItem>['columns'] = [
        {
            title: 'Dữ liệu cập nhập',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Link
                    to={`/list-data/${record.id}/update`}
                    className="font-medium hover:text-blue-600 hover:underline"
                >
                    {text}
                </Link>
            ),
        },
        {
            title: 'Tenant',
            dataIndex: 'tenant_name',
            key: 'tenant_name',
        },
        {
            title: 'Ngày nhập dữ liệu',
            dataIndex: 'date',
            key: 'date',
            render: (value: string) =>
                dayjs(value).format('MM/YYYY'),
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Link to={`/list-data/${record.id}/update`} >
                        <Tooltip placement="top" color="cyan" title="Chỉnh sửa">
                            <button className="text-black hover:text-blue-800">
                                <EditOutlined />
                            </button>
                        </Tooltip>
                    </Link>
                    <Tooltip placement="top" color={'cyan'} title={'Xóa'}>
                        <button onClick={() => showModal(record)}><DeleteOutlined /></button>
                    </Tooltip>
                </Space>
            ),
        },
    ];

    const showModal = (item: any) => {
        setSelectedDashboard(item)
        setIsModalOpen(true);
    };

    const handleOk = async () => {
        try {
            setLodingRemove(true)

            const formData = new FormData
            formData.append('profession_id', selectedDashboard.id)
            const res = await DeleteDashboard(formData)
            notification.success({
                message: <span className="text-white font-bold">Xóa thành công</span>,
                description: '',
                style: {
                    backgroundColor: 'green',
                    border: '1px solid green',
                    color: 'white'
                },
            });
            ListDashboard()
        } catch (err: any) {
            notification.error({
                message: "Thất bại",
                description: err?.response?.data?.message,
            });
            console.log("DELETE ERROR:", err?.response);
        } finally {
            setIsModalOpen(false);
            setLodingRemove(false);
        }
    }

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleSelect = debounce((e: any) => {
        setSelect(e)
    }, 100);

    const handleTime = debounce((e: any) => {
        if (!e || e.every((v: any) => !v)) {
            setDate(e)
        }else{
            setDate(e)
        }
        
    }, 100);

    const handleChange = debounce((e: any) => {
        setKeyword(e.target.value);
    }, 800);

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Chỉ Số Thương Hiệu' }]
    return (
        <div>
            <div>
                <BreadcrumbData title="Chỉ Số Trưởng Thành Thương Hiệu" item={itemBC} />
            </div>
            <div className="p-6 min-h-[76vh]">
                <div className="bg-white/90 pb-5 shadow-md rounded-2xl">
                    <div>
                        <div className=" p-4 rounded-xl ">
                            {/* ===== HEADER ===== */}
                            <div className="flex flex-wrap items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-lg font-semibold text-blue-600">
                                        Danh sách Chỉ số thương hiệu
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Danh sách các thành phần cốt lõi của Chỉ số thương hiệu.
                                    </p>

                                </div>

                                <Link to={'/create-data'}
                                    className="py-2 px-4 flex gap-1 items-center bg-[#8b5cf6] text-white hover:text-white mt-4 md:mt-0 rounded-lg"

                                >
                                    <PlusOutlined />
                                    Cập nhập chỉ số mới
                                </Link>
                            </div>
                            <hr className="mt-3 mb-6" />
                            {/* ===== FILTER ===== */}
                            <div className="flex flex-wrap justify-end gap-3">
                                {/* Search */}
                                <Input onChange={(e) => handleChange(e)}
                                    prefix={<SearchOutlined className="text-gray-400" />}
                                    placeholder="Tìm kiếm..."
                                    className="w-full lg:!w-[260px]"
                                />

                                <Select
                                    showSearch
                                    value={select}
                                    placeholder="Nhập để tìm..."
                                    filterOption={false} // tắt filter local
                                    onChange={handleSelect}
                                    notFoundContent={loading ? <Spin size="small" /> : null}
                                    options={selectTenant}
                                    className="!w-full lg:!w-[260px] h-[31px]"
                                />
                                {/* Ngày tạo */}

                                <RangePicker
                                    picker="month"
                                    value={date}
                                    onChange={(value) => handleTime(value)}
                                    format="MM/YYYY"
                                    size="small"
                                    className="border shadow-none w-full lg:w-[260px]"
                                />
                            </div>
                        </div>
                    </div>
                    {listDashboard.length > 0 && spinner == false &&
                        <div>
                            <TableFiled columns={columns} pageSize={10} data={listDashboard} />
                        </div>
                    }
                    {!spinner && listDashboard.length == 0 &&
                        <>
                            <div>
                                <NoData title='Không có dữ liệu' className="py-10" />
                            </div>
                        </>
                    }
                    {spinner && (
                        <>
                            <LoadingTable />
                        </>
                    )}
                </div>
            </div>
            <Modal
                title=""
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onCancel={() => handleCancel()}
                footer={
                    <div className="mb-5" style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                        <button className="!px-4 !py-2 border-2 rounded-lg hover:bg-slate-100" onClick={handleCancel}>Đóng</button>
                        <button disabled={loadingRemove} onClick={handleOk} className={`bg-blue-600 rounded-lg text-white px-4 py-2 flex gap-2 items-center ${loadingRemove && 'opacity-50'}`}>
                            {loadingRemove && <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />}
                            Đồng ý
                        </button>
                    </div>
                }>
                <div>
                    <div className="flex flex-col justify-center items-center gap-8">
                        <div className="mt-10">
                            <img src={Delete} alt="" className="w-[120px] h-[120px] " />
                        </div>
                        <div className="mb-10 flex text-center justify-center flex-col">
                            <span className="text-[24px] font-bold">Bạn chắc chắn muốn xóa</span>
                            <p className="text-[14px]">{selectedDashboard?.name}</p>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}