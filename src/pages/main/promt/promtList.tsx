'use client';

import { Tag, Space, type TableProps, Flex, Tooltip, Input, Modal, notification, Button, Image, Table, Select, Spin } from "antd";
import {
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import TableFiled from '../../../components/Table';
import { useState, useEffect, useMemo } from 'react';
import type { TableItem } from "../../../card/card";
import { Link } from "react-router-dom";
import BreadcrumbData from "../../../components/Breadcrum";
import { getListPromt, DeletePromt, SortPrompt, ListPrompt, SelecGroup } from "../../../api/brand"
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import Delete from "../../../assets/Icon-Delete.gif"
import Background from "../../../assets/background.png"
import Workflow from "../../../assets/workflow.png"
import { Collapse } from "antd";
import Diagrams from "../../../assets/diarams.png"
import dayjs from "dayjs";
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
    closestCenter, DndContext, MouseSensor,
    TouchSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core";
import { debounce } from "lodash";

export default function PromttListPage() {
    const [listPromt, setListPromt] = useState<any[]>([])
    const [spinner, setSpinner] = useState<boolean>(false)
    const [selectedPromt, setSelectedPromt] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen1, setIsModalOpen1] = useState(false);
    const [loadingRemove, setLodingRemove] = useState(false)
    const [activeKey, setActiveKey] = useState<string | undefined>();
    const { Panel } = Collapse;

    const [loading, setLoading] = useState(false)
    const [selectSelectGroup, setSelectGroup] = useState<any[]>()
    const [keyword, setKeyword] = useState("");
    const [select, setSelect] = useState("");

    const ListPromt = async () => {
        let formData = new FormData()
        formData.append('search', keyword)
        formData.append('group', String(select))
        try {
            setSpinner(false)
            const res = await ListPrompt(formData)
            setListPromt(res.data)
            console.log("Res3", res)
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
        ListPromt()
    }, [keyword, select])

    useEffect(() => {
        const selectGroup = async () => {
            try {
                setLoading(false)
                const res = await SelecGroup()

                let list = res.data.map((item: any) => {
                    return {
                        value: item.key,
                        label: item.name
                    }
                })
                list.unshift({ value: "", label: 'Tất cả' })
                setSelectGroup(list)
            } catch (err: any) {
                setLoading(true)
            } finally {
                setLoading(false)
            }
        }
        selectGroup()
    }, [])

    const groupedData = useMemo(() => {
        return listPromt.reduce((acc: any, item: any) => {
            if (!acc[item.group]) {
                acc[item.group] = [];
            }
            acc[item.group].push(item);
            return acc;
        }, {});
    }, [listPromt]);

    const DragRow = (props: any) => {
        const { attributes, listeners, setNodeRef, transform, transition } =
            useSortable({
                id: props["data-row-key"],
            });

        const style = {
            ...props.style,
            transform: CSS.Transform.toString(transform),
            transition: 'none',
            cursor: "move",
        };

        return (
            <tr ref={setNodeRef}
                style={style}
                {...attributes}
                {...listeners}
                className="cursor-move select-none">
                {props.children}
            </tr>
        );
    };

    const onDragEnd = async (event: any) => {
        const { active, over } = event;

        if (!over || active.id === over.id) return;

        const allPayload: number[] = [];

        Object.keys(groupedData).forEach((groupKey) => {
            const oldIndex = groupedData[groupKey].findIndex((i: any) => i.id === active.id);
            const newIndex = groupedData[groupKey].findIndex((i: any) => i.id === over.id);

            if (oldIndex !== -1 && newIndex !== -1) {
                const newData = arrayMove(groupedData[groupKey], oldIndex, newIndex);

                const payload = newData.map((i: any) => i?.id);

                allPayload.push(...payload);
            } else {
                const payload = groupedData[groupKey].map((i: any) => i?.id);
                allPayload.push(...payload);
            }
        });
        const formData = {
            array_sort: allPayload
        };
        try {
            await SortPrompt(formData);
            ListPromt();
        } catch (err) { }
    };

    // useEffect(() => {
    //     const first = Object.keys(groupedData)[0];
    //     if (first) {
    //         setActiveKey(first);
    //     }
    // }, [groupedData]);

    const columns: TableProps<TableItem>['columns'] = useMemo(() => [
        {
            title: '',
            dataIndex: 'sort',
            width: 40,
            render: () => <span className="cursor-move">☰</span>
        },
        {
            title: 'Tên Agent',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Link className="w-full block" to={`/list-agent/${record.id}/update`}>
                    {text}
                </Link>
            ),
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
            render: (text) => (
                <div className="w-72">
                    <span>{text}</span>
                </div>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (_, { status }) => (
                <Flex gap="small" align="center" wrap>
                    <Tag color={status ? 'green' : 'red'}>
                        {status ? 'Đang hoạt động' : 'Dừng hoạt động'}
                    </Tag>
                </Flex>
            ),
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Tooltip placement="top" color="cyan" title="Chỉnh sửa">
                        <Link
                            to={`/list-agent/${record.id}/update`}
                            className="text-black hover:text-white hover:bg-cyan-200 rounded p-2"
                        >
                            <EditOutlined />
                        </Link>
                    </Tooltip>

                    <Tooltip placement="top" color="cyan" title="Xóa">
                        <button type="button" onMouseDown={(e) => e.stopPropagation()} onClick={() => showModal(record)}>
                            <DeleteOutlined />
                        </button>
                    </Tooltip>
                </Space>
            ),
        },
    ], []);

    const bgColors = [
        "bg-blue-50",
        "bg-purple-50",
        "bg-green-50",
        "bg-orange-50",
        "bg-pink-50",
    ];

    const handleChange = debounce((e: any) => {
        setKeyword(e.target.value);
    }, 800);

    const handleSelect = debounce((e: any) => {
        setSelect(e)
    }, 100);

    const collapseItems = useMemo(() => {
        return Object.keys(groupedData).map((groupKey, index) => ({
            key: groupKey,
            classNames: {
                header: bgColors[index % bgColors.length],
                body: "bg-white",
            },
            label: (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full">
                    <span className=" font-semibold text-base capitalize">
                        Nhóm: {groupKey}
                    </span>
                    <span className="text-sm text-gray-500">
                        {groupedData[groupKey].length} agent
                    </span>
                </div>
            ),
            children: (
                <>
                    <SortableContext
                        items={groupedData[groupKey]?.map((i: any) => i.id)}
                        strategy={verticalListSortingStrategy}>
                        <Table
                            className="!w-full"
                            rowKey="id"
                            scroll={{ x: "max-content" }}
                            columns={columns}
                            dataSource={groupedData[groupKey]}
                            // pagination={false}
                            components={{
                                body: {
                                    row: DragRow
                                }
                            }}
                        />
                    </SortableContext>
                </>
            ),
        }));
    }, [groupedData, columns]);
    const sensors = useSensors(
        useSensor(MouseSensor),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 200,
                tolerance: 5
            }
        })
    );
    const showModal = (item: any) => {
        setSelectedPromt(item)
        setIsModalOpen(true);
    };

    const showModal1 = (item: any) => {
        setIsModalOpen1(true)
    }

    const handleOk = async () => {
        try {
            setLodingRemove(true)

            const formData = new FormData
            formData.append('prompt_id', selectedPromt.id)
            const res = await DeletePromt(formData)
            notification.success({
                message: <span className="text-white font-bold">Xóa thành công</span>,
                description: '',
                style: {
                    backgroundColor: 'green',
                    border: '1px solid green',
                    color: 'white'
                },
            });
            ListPromt()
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

    const handleCancel1 = () => {
        setIsModalOpen1(false);
    };



    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Agent' }]

    return (

        <div>
            <div>
                <BreadcrumbData title="Agent" item={itemBC} />
            </div>
            <div className="p-6 min-h-[76vh]">
                <div className="bg-white/90 pb-5 shadow-md rounded-2xl">
                    <div>
                        <div className="p-6 rounded-xl ">
                            <div className="block xl:flex items-start justify-between mb-4">
                                <div className="mb-3 xl:mb-0">
                                    <h2 className="text-[18px] sm:text-2xl font-semibold text-blue-600">
                                        Danh sách Agent
                                    </h2>
                                </div>

                                <div className="block sm:flex gap-4 items-center">
                                    <div>
                                        {/* Search */}
                                        <Input onChange={(e) => handleChange(e)}
                                            prefix={<SearchOutlined className="text-gray-400" />}
                                            placeholder="Tìm kiếm agent"
                                            className="!w-[260px]"
                                        />
                                    </div>

                                    <div className="mt-3 sm:mt-0">
                                        <Select
                                            showSearch
                                            value={select}
                                            placeholder="Nhập để tìm..."
                                            filterOption={false} // tắt filter local
                                            onChange={handleSelect}
                                            notFoundContent={loading ? <Spin size="small" /> : null}
                                            options={selectSelectGroup}
                                            className="!w-[260px] h-[31px]"
                                        />
                                    </div>

                                    <Link to={'/create-agent'}
                                        className="py-2 px-4 mt-3 sm:mt-0 w-fit flex gap-1 items-center bg-[#8b5cf6] text-white hover:text-white rounded-lg"

                                    >
                                        <PlusOutlined />
                                        Tạo Agent mới
                                    </Link>
                                </div>
                            </div>
                            <hr className="mt-3 mb-6" />
                            <div className="flex justify-end">
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-3" onClick={() => showModal1(true)}>
                                    <img src={Diagrams} className="w-6" alt="" />
                                    Xem workflow
                                </button>
                            </div>
                        </div>
                    </div>
                    {listPromt.length > 0 && !spinner && (
                        <div className="px-6">
                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
                                <Collapse
                                    accordion
                                    items={collapseItems}
                                    activeKey={activeKey}
                                    defaultActiveKey={Object.keys(groupedData)[0]}
                                    onChange={(key) => setActiveKey(key as any)}
                                    expandIconPlacement="end"
                                    ghost={false}
                                />
                            </DndContext>
                        </div>
                    )}

                    {!spinner && listPromt.length === 0 && (
                        <div>
                            <NoData title="Không có dữ liệu" className="py-10" />
                        </div>
                    )}

                    {spinner && <LoadingTable />}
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
                            <p className="text-[14px]">{selectedPromt?.name}</p>
                        </div>
                    </div>
                </div>
            </Modal>
            <Modal
                title=""
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen1}
                onCancel={() => handleCancel1()}
                footer={null}>
                <div>
                    <div className="flex flex-col justify-center items-center gap-8">
                        <div className="mt-10">
                            <Image
                                src={Workflow}
                                alt="preview"
                                className="w-full"
                                preview={{
                                    mask: "Click để zoom"
                                }}
                            />
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
