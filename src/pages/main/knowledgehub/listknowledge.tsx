'use client';

import { Tag, Space, type TableProps, Flex, Tooltip, Input, notification, Modal, Collapse, Select, Spin } from "antd";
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
import { DeleteKnowledge, getListIndustry, getListKnowledge } from "../../../api/brand"
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import Delete from "../../../assets/Icon-Delete.gif"
import dayjs from "dayjs";
import { debounce } from "lodash";



export default function KnowledgeListPage() {
  const [listKnowledge, setListKnowledge] = useState<any[]>([])
  const [spinner, setSpinner] = useState<boolean>(false)
  const [selectedKnowledge, setSelectedKnowledge] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingRemove, setLodingRemove] = useState(false)
  const [activeKey, setActiveKey] = useState<string | undefined>();

  const [loading, setLoading] = useState(false)
  const [selectIndustry, setSelectIndustry] = useState<any[]>()

  const [keyword, setKeyword] = useState("");
  const [select, setSelect] = useState("");
  const ListKnowledge = async () => {


    let formData = new FormData()
    formData.append('search', keyword)
    formData.append('profession_id', String(select))
    try {
      setSpinner(false)
      const res = await getListKnowledge(formData)
      setListKnowledge(res.data)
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
      setSpinner(true)
    } finally {
      setSpinner(false)
    }
  }

  useEffect(() => {
    ListKnowledge()
  }, [keyword, select])
  useEffect(() => {
    const selectListIndustry = async () => {
      try {
        setLoading(false)
        const res = await getListIndustry()

        let list = res.data.map((item: any) => {
          return {
            value: item.id,
            label: item.name
          }
        })
        list.unshift({ value: "", label: 'Tất cả' })
        setSelectIndustry(list)
      } catch (err: any) {
        setLoading(true)
      } finally {
        setLoading(false)
      }
    }
    selectListIndustry()
  }, [])

  const groupedData = useMemo(() => {
    return listKnowledge.reduce((acc: any, item: any) => {
      if (!acc[item.profession_name]) {
        acc[item.profession_name] = [];
      }
      acc[item.profession_name].push(item);
      console.log('acc', acc)
      return acc;
    }, {});
  }, [listKnowledge]);

  useEffect(() => {
    const first = Object.keys(groupedData)[0];
    if (first) {
      setActiveKey(first);
    }
  }, [groupedData]);

  const columns: TableProps<TableItem>['columns'] = useMemo(() => [
    {
      title: 'Tên tài liệu',
      dataIndex: 'file_name',
      key: 'file_name',
      render: (text, record) => (
        <Link to={`/list-knowledgehub/${record.id}/update`}>
          {text}
        </Link>
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) =>
        dayjs(value).format('DD/MM/YYYY'),
    },
    {
      title: 'Trạng thái',
      key: 'tags',
      dataIndex: 'status',
      render: (_, { status }) => (
        <Flex gap="small" align="center" wrap>
          <Tag color={status ? 'green' : 'red'} >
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
          <Tooltip placement="top" color={'cyan'} title={'Chỉnh sửa'}>
            <Link to={`/list-knowledgehub/${record.id}/update`} className="text-black hover:text-white hover:bg-cyan-200 rounded p-2">
              <EditOutlined style={{ cursor: 'pointer' }} />
            </Link>
          </Tooltip>
          <Tooltip placement="top" color={'cyan'} title={'Xóa'}>
            <button onClick={() => showModal(record)}><DeleteOutlined /></button>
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

  const collapseItems = useMemo(() => {
    return Object.keys(groupedData).map((groupKey, index) => ({
      key: groupKey,
      classNames: {
        header: bgColors[index % bgColors.length],
        body: "bg-white",
      },
      label: (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full">
          <span className="font-semibold text-base capitalize">
            Nhóm: {groupKey}
          </span>
          <span className="text-sm text-gray-500">
            {groupedData[groupKey].length} dữ liệu
          </span>
        </div>
      ),
      children: (
        <TableFiled
          columns={columns}
          data={groupedData[groupKey]}
          pagination={false}
        />
      ),
    }));
  }, [groupedData, columns]);

  const showModal = (item: any) => {
    setSelectedKnowledge(item)
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      setLodingRemove(true)
      const formData = new FormData
      formData.append('knowledge_id', selectedKnowledge.id)
      const res = await DeleteKnowledge(formData)
      notification.success({
        message: <span className="text-white font-bold">Xóa thành công</span>,
        description: '',
        style: {
          backgroundColor: 'green',
          border: '1px solid green',
          color: 'white'
        },
      });
      ListKnowledge()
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

  const handleChange = debounce((e: any) => {
    setKeyword(e.target.value);
  }, 800);

  const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Knowledge Hub' }]

  return (

    <div>
      <div>
        <BreadcrumbData title="Knowledge Hub" item={itemBC} />
      </div>
      <div className="p-6 min-h-[76vh]">
        <div className="bg-white/90 pb-5 shadow-md rounded-2xl">
          <div>
            <div className="p-6 rounded-xl ">
              <div className="block xl:flex items-start justify-between mb-4">
                <div className="mb-3 xl:mb-0">
                  <h2 className="text-[18px] sm:text-2xl font-semibold text-blue-600">
                    Danh sách Knowledge Hub
                  </h2>
                </div>

                <div className="block sm:flex gap-4 items-center">
                  <div>
                    {/* Search */}
                    <Input onChange={(e) => handleChange(e)}
                      prefix={<SearchOutlined className="text-gray-400" />}
                      placeholder="Tìm kiếm Knowledge Hub"
                      className="w-full md:!w-[260px]"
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
                      options={selectIndustry}
                      className="!w-[260px] h-[31px]"
                    />
                  </div>

                  <Link to={'/create-knowledgehub'}
                    className="py-2 px-4 mt-3 sm:mt-0 w-fit flex gap-1 items-center bg-[#8b5cf6] text-white hover:text-white rounded-lg"

                  >
                    <PlusOutlined />
                    Tạo dữ liệu mới
                  </Link>
                </div>
              </div>
              <hr className="mt-3 mb-6" />
            </div>
          </div>
          {listKnowledge.length > 0 && !spinner && (
            <div className="px-6">
              <Collapse
                accordion
                items={collapseItems}
                activeKey={activeKey}
                onChange={(key) => setActiveKey(key as any)}
                expandIconPlacement="end"
                ghost={false}
              />
            </div>
          )}

          {!spinner && listKnowledge.length === 0 && (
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
              <p className="text-[14px]">{selectedKnowledge?.profession_name}</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
