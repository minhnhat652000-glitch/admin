import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'

import React, { useEffect, useState } from 'react';
import { LogoutOutlined, MenuOutlined } from '@ant-design/icons';
import { Layout, Menu, theme, type MenuProps, Avatar, Breadcrumb, Dropdown, Typography, Space, Select, Button, Modal, Image, Drawer } from 'antd';
import BreadcrumbOptionOne from '../components/BreadcrumbOptionOne';
import type { TabName, User } from '../card/card';
import Logo from '../assets/logo.png'
import Logo1 from '../assets/logo1.svg'
import Background from '../assets/background.png'
import { itemsSideBar } from '../components/MenuItem';
import BackToTop from '../components/BackToTop';
import { useStore } from '../services/store';
import AvatarImage from '../components/AvatarImage';

const { Header, Content, Footer, Sider } = Layout;

const MENU_PATHS: { [key: string]: string } = {
    '/dashboard': '/dashboard',
    '/tenantlist': '/tenantlist',
    '/create-tenant': '/create-tenant',
    '/list-data': '/list-data',
    '/create-data': '/create-data',
    '/list-agent': '/list-agent',
    '/create-agent': '/create-agent',
    '/list-industry': '/list-industry',
    '/create-industry': '/create-industry',
    '/list-user': '/list-user',
    '/create-user': '/create-user',
    '/create-knowledgehub': '/create-knowledgehub',
    '/list-knowledgehub': '/list-knowledgehub',
    '/create-brandbook': '/create-brandbook',
    '/list-brandbook': '/list-brandbook',
    '/package': '/package'
};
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

const UserDropup = ({ last_name, email }: User) => {
    const { authenticated, user, updateUser } = useStore()

    return (
        <Dropdown
            placement="top"
            trigger={["hover"]}
            menu={{ items: itemsMenu }}
        >
            <div className="flex items-center gap-3 cursor-pointer">
                <AvatarImage name={user?.last_name} />

                <div className="leading-tight text-white xl:text-black ">
                    <div className="font-bold">{user?.last_name}</div>
                    <div className="text-xs opacity-60">
                        {user?.email}
                    </div>
                </div>
            </div>
        </Dropdown>
    );
};

const TabLink = [
    { link: '/create-tenant', title: 'Create Tenant' },
    { link: '/list-data', title: 'List Data' },
    { link: '/create-data', title: 'Create Data' },
]

export function Main() {
    const navigate = useNavigate();
    const [openMenu, setOpenMenu] = useState(false);
    const { pathname } = useLocation();
    const [systemLogo, setSystemLogo] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem("systemConfig");
        if (!saved) return;

        const config = JSON.parse(saved);
        setSystemLogo(config.systemInfo?.logo || null);
    }, []);

    const [active, setActive] = useState(() => {
        return MENU_PATHS[pathname] || pathname
    })

    useEffect(() => {
        const key = Object.keys(MENU_PATHS).find(
            k => MENU_PATHS[k] === pathname
        );
        if (key) setActive(key);
    }, [pathname, active]);

    const handleMenuClick = (e: any) => {
        const key = e.key as string
        const path = MENU_PATHS[e.key];
        if (path) {
            setActive(key)
            navigate(path);
        } else {
            console.log(`Đường dẫn cho key '${e.key}' chưa được định nghĩa.`);
        }
    };
    const [collapsed, setCollapsed] = useState(false);

    const renderHeader = () => {
        //Type 1
        if (pathname.startsWith("/tenantlist")) {
            return pathname.startsWith("/tenantlist") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-tenant")) {
            return pathname.startsWith("/create-tenant") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/update-tenant")) {
            return pathname.startsWith("/update-tenant") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-data")) {
            return pathname.startsWith("/list-data") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-data")) {
            return pathname.startsWith("/create-data") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-agent")) {
            return pathname.startsWith("/list-agent") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-agent")) {
            return pathname.startsWith("/create-agent") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-industry")) {
            return pathname.startsWith("/list-industry") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-industry")) {
            return pathname.startsWith("/create-industry") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-user")) {
            return pathname.startsWith("/list-user") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-user")) {
            return pathname.startsWith("/create-user") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-knowledgehub")) {
            return pathname.startsWith("/list-knowledgehub") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-knowledgehub")) {
            return pathname.startsWith("/create-knowledgehub") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/list-brandbook")) {
            return pathname.startsWith("/list-brandbook") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/create-brandbook")) {
            return pathname.startsWith("/create-brandbook") && <BreadcrumbOptionOne title='Brand_Platform_4C_Input' collapsed={collapsed} onCollapsedChange={setCollapsed} label='AI_Input_Data_Management' type={1} />;
        } else if (pathname.startsWith("/profile")){
            return pathname.startsWith("/profile") && <BreadcrumbOptionOne label='' type={1} />;
        }  else if (pathname.startsWith("/package")){
            return pathname.startsWith("/package") && <BreadcrumbOptionOne label='' type={1} />;
        }
        //Type 2
        // const breadcrumb = TabLink.find(item => pathname.startsWith(item.link))
        // if (breadcrumb && pathname.startsWith(breadcrumb.link)) {

        //     return breadcrumb && pathname.startsWith(breadcrumb.link) && <BreadcrumbOptionOne collapsed={collapsed} onCollapsedChange={setCollapsed} pathname={active} title={breadcrumb.title} label={breadcrumb.label} type={2} />
        // }
        //Type 3
        if (pathname.startsWith("/dashboard")) {
            return pathname.startsWith("/dashboard") && <BreadcrumbOptionOne collapsed={collapsed} onCollapsedChange={setCollapsed} title={`${pathname === "/dashboard" && 'Dashboard'}`} label='Brand_Health_Operational_Performance_Monitoring' type={3} />
        }
        //Type 4
        // if (pathname.startsWith("/upload-brand-strategy")) {
        //     return pathname.startsWith("/upload-brand-strategy") && <BreadcrumbOptionOne pathname={pathname} title='Upload Brand Strategy' label='AI-Generated Strategy & Gap Analysis' type={4} />;
        // }
        if (pathname === "/setting/overview") return <BreadcrumbOptionOne type={3} collapsed={collapsed} onCollapsedChange={setCollapsed} title='Setting' label='System_Configuration_Management' />;
        return null;
    };
    // const breadcrumb = [{title: 'Dashboard', href: '/dashboard'},{}]
    return (
        <Layout>
            <div className='hidden xl:block'>
                <Sider
                    width={250}
                    trigger={null}
                    collapsible
                    collapsed={collapsed}
                    breakpoint="lg"
                    style={{
                        height: "100vh",
                        position: "sticky",
                        top: 0,
                    }}
                    className="app-sider"
                >
                    <div className="flex h-full flex-col">
                        <div className="px-6 py-6 shrink-0">
                            <Image
                                src={systemLogo || Logo1}
                                alt="System Logo"
                                preview={false}
                            />
                        </div>
                        <div className="flex-1 min-h-0 overflow-y-auto " style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}>
                            <Menu
                                mode="inline"
                                selectedKeys={[active]}
                                items={itemsSideBar}
                                onClick={handleMenuClick}
                                style={{
                                    background: "transparent",
                                    borderRight: 0,
                                }}
                            />
                        </div>
                        <div className="shrink-0 border-t border-white/30 p-4 block xl:hidden">
                            <UserDropup />
                        </div>
                    </div>
                </Sider>
            </div>
            <div className='block xl:hidden sticky h-fit z-[100] top-[2%] w-0 left-[2%]'>

                <Button
                    icon={<MenuOutlined className='text-xl' />}
                    className=""
                    type="text"
                    onClick={() => setOpenMenu(true)}
                />

                <Drawer
                    placement="left"
                    open={openMenu}
                    size={250}
                    styles={{
                        body: {
                            padding: 0,
                            background: "linear-gradient(180deg, #0A2A88, #0B3BCF)",
                        },
                        header: {
                            background: "linear-gradient(180deg, #0A2A88, #0A2A88)",
                            borderBottom: "none",
                            color: 'white'
                        },
                    }}

                    onClose={() => setOpenMenu(false)}
                >
                    <div className="flex h-full flex-col">
                        <div className="px-4 pt-0 pb-2 shrink-0">
                            <Image src={Logo} alt='' preview={false} />
                        </div>
                        <div className="flex-1 min-h-0 overflow-y-auto " style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}>
                            <Menu
                                mode="inline"
                                selectedKeys={[active]}
                                items={itemsSideBar}
                                onClick={(e) => {
                                    handleMenuClick(e);
                                    setOpenMenu(false); // click xong tự đóng
                                }}
                                style={{
                                    background: "transparent",
                                    borderRight: 0,
                                }}
                            />
                        </div>

                        <div className="shrink-0 border-t border-white/30 p-4 block xl:hidden">
                            <UserDropup />
                        </div>
                    </div>
                </Drawer>

            </div>

            <Layout className='' style={{
                backgroundImage: `url(${Background})`,
                backgroundSize: 'contain',
                backgroundPosition: 'bottom',
                backgroundRepeat: 'no-repeat',
            }}>
                {renderHeader()}

                <Content>
                    <div
                        style={{
                            padding: 0,
                            minHeight: 360,
                            // background: colorBgContainer,
                            // borderRadius: borderRadiusLG,
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>
                <Footer style={{ textAlign: 'end', background: 'white', paddingBlock: '10px' }}>
                    Mibrand ©{new Date().getFullYear()} created by Htech Solution
                </Footer>
            </Layout>
            <BackToTop />
        </Layout>
    );
}
