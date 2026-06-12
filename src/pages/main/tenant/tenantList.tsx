'use client';

import { Tag, Space, type TableProps, Flex, Tooltip, Input, notification, Modal, Select, Spin } from "antd";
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
import { getListTenant, DeleteTenant, getListIndustry, ListTenant } from "../../../api/brand"
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import Delete from "../../../assets/Icon-Delete.gif"
import dayjs from "dayjs";
import debounce from "lodash/debounce";

export default function TenantListPage() {
  const [listTenant, setListTenant] = useState<any[]>([])
  const [spinner, setSpinner] = useState<boolean>(false)
  const [selectedTenant, setSelectedTenant] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingRemove, setLodingRemove] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectIndustry, setSelectIndustry] = useState<any[]>()

  const [keyword, setKeyword] = useState("");
  const [select, setSelect] = useState("");
  const ListTenants = async () => {

    let formData = new FormData()
    formData.append('search', keyword)
    formData.append('profession_id', String(select))

    try {
      setSpinner(false)
      const res = await ListTenant(formData)
      setListTenant(res.data)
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
    ListTenants()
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

  const columns: TableProps<TableItem>['columns'] = [
    {
      title: 'Tenant',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Link to={`/update-tenant/${record.id}/update`}>
          {text}
        </Link>
      ),
    },
    {
      title: 'Domain',
      dataIndex: 'domain',
      key: 'domain',
    },
    {
      title: 'Lĩnh vực',
      dataIndex: 'profession_name',
      key: 'profession_name',
    },
    {
      title: 'Status',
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
      title: 'Create at',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) =>
        dayjs(value).format('DD/MM/YYYY'),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip placement="top" color={'cyan'} title={'Chỉnh sửa'}>
            <Link to={`/update-tenant/${record.id}/update`} className="text-black hover:text-white hover:bg-cyan-200 rounded p-2">
              <EditOutlined style={{ cursor: 'pointer' }} />
            </Link>
          </Tooltip>
          <Tooltip placement="top" color={'cyan'} title={'Xóa'}>
            <button onClick={() => showModal(record)}><DeleteOutlined /></button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  const showModal = (item: any) => {
    setSelectedTenant(item)
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      setLodingRemove(true)

      const formData = new FormData
      formData.append('tenant_id', selectedTenant.id)
      const res = await DeleteTenant(formData)
      notification.success({
        message: <span className="text-white font-bold">Xóa thành công</span>,
        description: '',
        style: {
          backgroundColor: 'green',
          border: '1px solid green',
          color: 'white'
        },
      });
      ListTenants()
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

  const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Tenant' }]

  return (

    <div>
      <div>
        <BreadcrumbData title="Tenant" item={itemBC} />
      </div>
      <div className="p-6 min-h-[76vh]">
        <div className="bg-white/90 pb-5 shadow-md rounded-2xl ">
          <div>
            <div className="p-6 rounded-xl ">
              <div className="block xl:flex items-start justify-between mb-4">
                <div className="mb-3 xl:mb-0">
                  <h2 className="text-[18px] sm:text-2xl font-semibold text-blue-600">
                    Danh sách tenant
                  </h2>
                </div>

                <div className="block sm:flex gap-4 items-center">
                  <div>
                    {/* Search */}
                    <Input onChange={(e) => handleChange(e)}
                      prefix={<SearchOutlined className="text-gray-400" />}
                      placeholder="Tìm kiếm tenant"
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
                      options={selectIndustry}
                      className="!w-[260px] h-[31px]"
                    />
                  </div>

                  <Link to={'/create-tenant'}
                    className="py-2 px-4 mt-3 sm:mt-0 w-fit flex gap-1 items-center bg-[#8b5cf6] text-white hover:text-white rounded-lg"

                  >
                    <PlusOutlined />
                    Tạo tenant mới
                  </Link>
                </div>
              </div>
              <hr className="mt-3 mb-6" />
            </div>
          </div>
          {listTenant.length > 0 && spinner == false &&
            <div>
              <TableFiled columns={columns} pageSize={10} data={listTenant} />
            </div>
          }
          {!spinner && listTenant.length == 0 &&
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
              <p className="text-[14px]">{selectedTenant?.name}</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
