// pages/Profile.tsx
import { Card, Avatar, Button, Descriptions, Tag } from 'antd'
import { UserOutlined, EditOutlined } from '@ant-design/icons'
import BreadcrumbData from '../../../components/Breadcrum'
import AvatarImage from '../../../components/AvatarImage'
import { useStore } from '../../../services/store'
import { Link } from 'react-router-dom'

export default function Profile() {
    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Thông tin cá nhân' }]
     const { user } = useStore()
    return (
        <div>
            <div>
                <BreadcrumbData title="Thông tin cá nhân" item={itemBC} />
            </div>
            <div className="p-4 md:p-6 max-w-5xl mx-auto min-h-[83vh]">

                {/* Header */}
                <Card className="mb-6">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                        <AvatarImage name={user?.last_name} size={96}/>

                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-xl font-semibold">{user?.last_name}</h2>
                            <p className="text-gray-500">{user?.email}</p>

                            <div className="mt-2 flex justify-center md:justify-start gap-2">
                                <Tag color="blue">{user?.role ? user?.role : 'Đang cập nhật' }</Tag>
                                {/* {mockUser.gender && (
                                    <Tag color="purple">
                                        {mockUser.gender === 'male' ? 'Nam' : 'Nữ'}
                                    </Tag>
                                )} */}
                            </div>
                        </div>

                        <Link to={`/profile/${user?.id}/update`}
                          
                            className="mt-4 md:mt-0 flex gap-2 bg-blue-200 py-1 px-3 rounded-lg font-semibold"
                                        
                        >
                           <EditOutlined /> Chỉnh sửa
                        </Link>
                    </div>
                </Card>

                {/* Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card title="Thông tin cá nhân">
                        <Descriptions column={1} size="small">
                            <Descriptions.Item label="Họ và tên">
                                {user?.last_name}
                            </Descriptions.Item>
                            {/* <Descriptions.Item label="Giới tính">
                                {mockUser.gender === 'male' ? 'Nam' : 'Nữ'}
                            </Descriptions.Item> */}
                            <Descriptions.Item label="Số điện thoại">
                                {user?.phone ? user?.phone : <span className='italic opacity-60 font-bold'>Đang cập nhật</span>}
                            </Descriptions.Item>
                        </Descriptions>
                    </Card>

                    <Card title="Thông tin tài khoản">
                        <Descriptions column={1} size="small">
                            <Descriptions.Item label="Email">
                                {user?.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Trạng thái">
                                <Tag color="green">Hoạt động</Tag>
                            </Descriptions.Item>
                        </Descriptions>
                    </Card>
                </div>
            </div>
        </div>
    )
}