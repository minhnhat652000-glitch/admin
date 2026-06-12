import { Badge, Button, Dropdown, type MenuProps, Modal, Select, Tabs, type TabsProps } from "antd"
import { Layout } from 'antd';
import { LogoutOutlined, SaveFilled, ThunderboltFilled, BellOutlined, MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import type { Breadcrumbs, User } from "../card/card";
import AvatarImage from "./AvatarImage";
import { useStore } from "../services/store";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import QuickAuditModal from "../components/QuickauditModal";
import Language from "./Language";
import { useTranslation } from "react-i18next";
const notifications: any[] = [
    {
        id: 1,
        type: 'alert',
        title: 'Your Elite author Graphic Optimization',
        content: 'reward is ready!',
        highlight: 'reward',
        time: 'JUST 30 SEC AGO',
    },
    {
        id: 2,
        type: 'message',
        title: 'Angela Bernier',
        content: "Answered to your comment on the cash flow forecast's graph.",
        time: '48 MIN AGO',
    },
    {
        id: 3,
        type: 'message',
        title: 'You have received',
        content: '20 new messages in the conversation',
        highlight: '20',
        time: '1 HOUR AGO',
    },
    {
        id: 3,
        type: 'message',
        title: 'You have received',
        content: '20 new messages in the conversation',
        highlight: '20',
        time: '1 HOUR AGO',
    },
    {
        id: 3,
        type: 'message',
        title: 'You have received',
        content: '20 new messages in the conversation',
        highlight: '20',
        time: '1 HOUR AGO',
    },
    {
        id: 3,
        type: 'message',
        title: 'You have received',
        content: '20 new messages in the conversation',
        highlight: '20',
        time: '1 HOUR AGO',
    },

];
const { Header } = Layout;
function logOut() {
    Modal.confirm({
        title: 'Xác nhận đăng xuất',
        content: 'Bạn có chắc chắn muốn đăng xuất không?',
        okText: 'Đăng xuất',
        cancelText: 'Hủy',
        okType: 'danger',
        onOk() {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('systemConfig');
            window.location.href = '/signin';
        },
    });

}
const itemsMenu: MenuProps['items'] = [
    {
        key: '1',
        label: <Link to={'/profile'} className='text-black'>Thông tin cá nhân</Link>,
    },
    {
        type: 'divider',
    },
    {
        key: '4',
        label: 'Đăng xuất',
        icon: <LogoutOutlined />,
        danger: true,
        onClick: logOut
    },
];
const renderItem = (item: any) => (
    <div
        key={item.id}
        className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer"
    >
        {/* Icon / Avatar */}
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            {item.type === 'alert' ? '⚙️' : '💬'}
        </div>

        {/* Content */}
        <div className="flex-1 text-sm text-gray-700">
            <div className="font-semibold">{item.title}</div>
            <div className="text-gray-500">
                {item.content.split(' ').map((word: any, i: any) =>
                    word === item.highlight ? (
                        <span key={i} className="text-blue-600 font-semibold">
                            {' '}{word}
                        </span>
                    ) : (
                        ' ' + word
                    )
                )}
            </div>
            <div className="text-xs text-gray-400 mt-1">{item.time}</div>
        </div>

        {/* Checkbox */}
        <input type="checkbox" className="mt-2" />
    </div>
);
const tabItems: TabsProps['items'] = [
    {
        key: 'all',
        label: 'All (4)',
        children: (<div className="max-h-[360px] overflow-y-auto">
            {notifications.map(renderItem)}
        </div>),
    },
    {
        key: 'messages',
        label: 'Messages',
        children: (
            <div className="max-h-[360px] overflow-y-auto">
                {notifications
                    .filter((n) => n.type === 'message')
                    .map(renderItem)}
            </div>
        )

    },
    {
        key: 'alerts',
        label: 'Alerts',
        children: (
            <div className="max-h-[360px] overflow-y-auto">
                {notifications
                    .filter((n) => n.type === 'alert')
                    .map(renderItem)}
            </div>
        ),
    },
];
const dropdownContent = (
    <div className="w-[380px] bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-700 text-white px-4 py-3 flex items-center justify-between">
            <span className="font-semibold text-lg">Notifications</span>
            <span className="bg-white text-indigo-700 text-sm font-semibold px-2 py-0.5 rounded-md">
                4 New
            </span>
        </div>

        {/* Tabs */}
        <div className="px-2">
            <Tabs items={tabItems} />
        </div>
    </div>
);
const UserDropup = ({ last_name, email }: User) => {
    return (
        <div className="flex gap-6 items-center">
            {/* <Dropdown trigger={['click']} popupRender={() => dropdownContent} placement="bottomRight">
                <Badge
                    count={9}
                    size="small"
                    className="hover:bg-blue-200 rounded-full p-1 cursor-pointer"
                    offset={[-2, 4]}
                    style={{
                        backgroundColor: "#ff4d4f",
                        boxShadow: "0 0 0 2px white",
                        fontSize: 10,
                        borderRadius: "50%",
                        width: '10px'
                    }}
                >
                    <BellOutlined className="text-xl text-gray-500" />
                </Badge>
            </Dropdown> */}

            <Dropdown
                placement="bottom"
                trigger={["hover"]}
                menu={{ items: itemsMenu }}
            >
                <div className="flex items-center gap-3 cursor-pointer">

                    <AvatarImage name={last_name} />

                    <div className="leading-tight text-black ">
                        <div className="font-bold">{last_name}</div>
                        <div className="text-xs opacity-60">
                            {email}
                        </div>
                    </div>
                </div>
            </Dropdown>
        </div>

    );
};
export default function BreadcrumbOptionOne({ label, title, type, collapsed, onCollapsedChange }: Breadcrumbs) {
    const { t } = useTranslation();
    const { authenticated, user, updateUser } = useStore()
    const [openQuickAudit, setOpenQuickAudit] = useState(false);
    const [collapseds, setCollapseds] = useState(collapsed);
    useEffect(() => {
        setCollapseds(collapsed);
    }, [collapsed]);
    return (
        <>
            <Header style={{ padding: 0, background: '#fff', height: 'auto', paddingBlock: '12px', position: 'sticky', top: '0', zIndex: '99' }} >
                <div className='mx-5 flex items-center justify-between gap-2 h-full leading-normal'>
                    <Button className="hidden xl:block "
                        type="text"
                        icon={collapseds ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => onCollapsedChange!(!collapseds)}
                        style={{
                            fontSize: '16px',
                            width: 42,
                            height: 32,
                        }}
                    />
                    <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between w-full'>
                        {/* <div className="text-center md:text-left">
                            <span className='block text-[20px] md:text-[24px] font-bold text-blue-500 leading-tight'>{title}</span>
                            {label && <p className='text-[13px] md:text-[14px] opacity-50'>{label}</p>}
                        </div> */}
                        {type == 1 &&
                            <div className='ml-6 md:ml-8 xl:ml-0 flex gap-2'>
                                {/* <Select
                                    defaultValue="1"
                                    className="w-full md:w-[250px]"
                                    style={{ width: 250 }}
                                    onChange={handleChange}
                                    options={[
                                        { value: '1', label: 'v1.2 - Current (Edited)' },
                                        { value: '2', label: 'v1.3 - Brand (Done)' },
                                        { value: '3', label: 'v1.4 - End (End)' },
                                        // { value: 'disabled', label: 'Disabled', disabled: true },
                                    ]}
                                />
                                <Button type="primary" className='w-fit !py-5 text-[14px] md:text-[16px]'><SaveFilled /> Save Version</Button> */}
                                {/* <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#FB923C] text-white font-bold shadow-lg hover:opacity-90 transition-all active:scale-95"
                                    onClick={() => setOpenQuickAudit(true)} >
                                    <ThunderboltFilled className="text-sm" />
                                    <span className="whitespace-nowrap">Quick Actions</span>
                                </button> */}
                            </div>
                        }
                        {type == 2 &&
                        <></>
                            // <div className="ml-6 md:ml-8 xl:ml-0 flex gap-2">
                            //     <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#FB923C] text-white font-bold shadow-lg hover:opacity-90 transition-all active:scale-95" onClick={() => setOpenQuickAudit(true)}>
                            //         <ThunderboltFilled className="text-sm" />
                            //         <span className="whitespace-nowrap">Quick Actions</span>
                            //     </button>
                            // </div>
                        }
                        {type == 3 && <>
                            <div className="flex justify-between items-center w-full">
                                <div className="hidden xl:block text-center md:text-left">
                                    <span className='block text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-400 bg-clip-text text-transparent leading-tight'>{t(title as string)}</span>
                                    {label && <p className='text-[13px] md:text-[14px] opacity-50'>{t(label)}</p>}
                                </div>
                                {/* <button className="ml-6 md:ml-8 xl:ml-0 flex items-center justify-center gap-2 px-4 xl:px-6 py-2 rounded-full bg-gradient-to-r from-[#F43F5E] to-[#FB923C] text-white font-bold shadow-lg hover:opacity-90 transition-all active:scale-95 h-10" onClick={() => setOpenQuickAudit(true)}>
                                    <ThunderboltFilled className="text-lg" />
                                    <span className="whitespace-nowrap text-[14px] xl:text-[16px]">Quick Action</span>
                                </button> */}
                            </div>
                        </>
                        }
                    </div>
                    <div className="mx-1">
                        <Language />
                    </div>
                    <div className="hidden xl:block">
                        <UserDropup last_name={user?.last_name} email={user?.email} />
                    </div>
                </div>
            </Header>
            <QuickAuditModal
                open={openQuickAudit}
                onClose={() => setOpenQuickAudit(false)}
            />

        </>

    )
}
