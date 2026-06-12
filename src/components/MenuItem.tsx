import {  AppstoreAddOutlined, DesktopOutlined, HeartOutlined, ProductOutlined, UnorderedListOutlined,HomeOutlined, DatabaseOutlined, PieChartOutlined, UserOutlined, BookOutlined, BranchesOutlined, CreditCardOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import CustomBrandLabel from "./CustomBrandLabel";

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    children?: MenuItem[],
): MenuItem {
    return {
        key,
        icon,
        children,
        label,
    } as MenuItem;
}

export const itemsSideBar: MenuItem[] = [
    getItem(<CustomBrandLabel title='Dashboard' />, '/dashboard', <HomeOutlined />),
    getItem(<CustomBrandLabel title='Tenant' label='' />, 'subbrand', <DesktopOutlined />, [
        getItem(<CustomBrandLabel title='Tenant List' subMenu={false} />, '/tenantlist', <UnorderedListOutlined />),
    ]),

    getItem(<CustomBrandLabel title='Data' label='' />, 'sub1', <DatabaseOutlined />, [
        getItem(<CustomBrandLabel title='List Data' subMenu={false} />, '/list-data', <UnorderedListOutlined />),
    ]),

    getItem(<CustomBrandLabel title='Agent' label='' />, 'sub2', <PieChartOutlined />, [
        getItem(<CustomBrandLabel title='List Agent' subMenu={false} />, '/list-agent', <UnorderedListOutlined />),
    ]),

    getItem(<CustomBrandLabel title='Industry' label='' />, 'sub3', <ProductOutlined />, [
        getItem(<CustomBrandLabel title='List Industry' subMenu={false} />, '/list-industry', <UnorderedListOutlined />),
        // getItem(<CustomBrandLabel title='Create Industry' subMenu={false} />, '/create-industry', <AppstoreAddOutlined />),
    ]),

    getItem(<CustomBrandLabel title='User' label='' />, 'sub4', <UserOutlined />, [
        getItem(<CustomBrandLabel title='List User' subMenu={false} />, '/list-user', <UnorderedListOutlined />),
        // getItem(<CustomBrandLabel title='Create User' subMenu={false} />, '/create-user', <AppstoreAddOutlined />),
    ]),

    getItem(<CustomBrandLabel title='Knowledge Hub' label='' />, 'sub5', <BranchesOutlined />, [
        getItem(<CustomBrandLabel title='List Knowledge Hub' subMenu={false} />, '/list-knowledgehub', <UnorderedListOutlined />),
    ]),

    getItem(<CustomBrandLabel title='Package' label='' />, 'sub6', <CreditCardOutlined />, [
        getItem(<CustomBrandLabel title='List Package' subMenu={false} />, '/package', <UnorderedListOutlined />),
    ]),

    // getItem(<CustomBrandLabel title='Brand Book' label='' />, 'sub6', <BookOutlined />, [
    //     getItem(<CustomBrandLabel title='List Brand Book' subMenu={false} />, '/list-brandbook', <UnorderedListOutlined />),
    //     // getItem(<CustomBrandLabel title='Create Brand Book' subMenu={false} />, '/create-brandbook', <AppstoreAddOutlined />),
    // ]),
];