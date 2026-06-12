'use client';

import { Tag, Space, type TableProps, Flex, Tooltip, Input, notification, Modal, Select } from "antd";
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
import { useTranslation } from "react-i18next";
import { getListUser, DeleteUser } from "../../../api/brand"
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import Delete from "../../../assets/Icon-Delete.gif"
import dayjs from "dayjs";
import { debounce } from "lodash";



export default function AdminListPage() {
  const { t } = useTranslation()
  const [listUser, setListUser] = useState<any[]>([])
  const [spinner, setSpinner] = useState<boolean>(false)
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingRemove, setLodingRemove] = useState(false)
  const [selectStatus, setSelectStatus] = useState<any[]>()
  const [keyword, setKeyword] = useState("");
  const [select, setSelect] = useState("");


  const ListUser = async () => {
    let formData = new FormData()
    formData.append('search', keyword)
    formData.append('status', String(select))
    try {
      setSpinner(false)
      const res = await getListUser(formData)
      setListUser(res.data)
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
    ListUser()
  }, [keyword, select])


  useEffect(() => {
    const selectGroup = async () => {
      try {

        let list = [
          {value: "", label: 'Tất cả'},
          {value: "true", label: 'Đang hoạt động'},
          {value: "false", label: 'Dừng hoạt động'}
        ]
        setSelectStatus(list)
      } catch (err: any) {
      } 
    }
    selectGroup()
  }, [])

  const columns: TableProps<TableItem>['columns'] = [
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'name',
      render: (text, record) => (
        <Link to={`/list-user/${record.id}/update`}>
          {text}
        </Link>
      ),
    },
    {
      title: 'Họ và tên',
      dataIndex: 'first_name',
      key: 'username',
      render: (firstName, record) =>
        `${record.last_name} ${firstName}`,
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Trạng thái',
      key: 'is_activated',
      dataIndex: 'is_activated',
      render: (_, { is_activated }) => (
        <Flex gap="small" align="center" wrap>
          <Tag color={is_activated ? 'green' : 'red'} >
            {is_activated ? 'Đang hoạt động' : 'Dừng hoạt động'}
          </Tag>
        </Flex>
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
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip placement="top" color={'cyan'} title={'Chỉnh sửa'}>
            <Link to={`/list-user/${record.id}/update`} className="text-black hover:text-white hover:bg-cyan-200 rounded p-2">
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
    setSelectedUser(item)
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      setLodingRemove(true)

      const formData = new FormData
      formData.append('user_id', selectedUser.id)
      const res = await DeleteUser(formData)
      notification.success({
        message: <span className="text-white font-bold">Xóa thành công</span>,
        description: '',
        style: {
          backgroundColor: 'green',
          border: '1px solid green',
          color: 'white'
        },
      });
      ListUser()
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

  const handleChange = debounce((e: any) => {
    setKeyword(e.target.value);
  }, 800);

  const handleSelect = debounce((e: any) => {
    setSelect(e)
  }, 100);


  const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'User' }]

  return (

    <div>
      <div>
        <BreadcrumbData title={'User'} item={itemBC} />
      </div>
      <div className="p-6 min-h-[76vh]">
        <div className="bg-white/90 pb-5 shadow-md rounded-2xl">
          <div>
            <div className="p-6 rounded-xl ">
              <div className="block xl:flex items-start justify-between mb-4">
                <div className="mb-3 xl:mb-0">
                  <h2 className="text-[18px] sm:text-2xl font-semibold text-blue-600">
                    Danh sách người dùng
                  </h2>
                </div>

                <div className="block sm:flex gap-4 items-center">
                  <div>
                    {/* Search */}
                    <Input onChange={(e) => handleChange(e)}
                      prefix={<SearchOutlined className="text-gray-400" />}
                      placeholder="Tìm kiếm tài khoản quản trị"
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
                      options={selectStatus}
                      className="!w-[260px] h-[31px]"
                    />
                  </div>

                  <Link to={'/create-user'}
                    className="py-2 px-4 mt-3 sm:mt-0 w-fit flex gap-1 items-center bg-[#8b5cf6] text-white hover:text-white rounded-lg"

                  >
                    <PlusOutlined />
                    Tạo tài khoản mới
                  </Link>
                </div>
              </div>
              <hr className="mt-3 mb-6" />
            </div>
          </div>
          {listUser.length > 0 && spinner == false &&
            <div>
              <TableFiled columns={columns} pageSize={10} data={listUser} />
            </div>
          }
          {!spinner && listUser.length == 0 &&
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
              <p className="text-[14px]">{[selectedUser?.last_name, selectedUser?.first_name].filter(Boolean).join(' ')}</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
