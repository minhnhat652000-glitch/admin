import { Navigate, type RouteObject } from "react-router-dom"
import { Main } from "./layouts/Main"
import { Auth } from "./layouts/Auth"

import Signin from "./pages/auth/signin/Signin"
import Signup from "./pages/auth/signup/Signup"
import SubmitEmail from "./pages/auth/submitemail/Submit"
import ResetPassword from "./pages/auth/forgotpassword/ResetPassword"
import RequireAuth from "./layouts/RequireAuth"
import NotFound from "./components/NoFound"
import PrivateRoute from "./layouts/RequireAuth"
import PublicRoute from "./layouts/RequireMain"
import Dashboard from "./pages/main/dashboard/Dashboard"
import { withPage } from "./hooks/withPage"
import TenantList from "./pages/main/tenant/tenantList"
import TenantCreate from "./pages/main/tenant/tenantCreate"
import TenantUpdate from "./pages/main/tenant/tenantUpdate"
import DashboardData from "./pages/main/data-dashboard/Listdata"
import DashboardDataCreate from "./pages/main/data-dashboard/CreateData"
import DashboardDataUpdate from "./pages/main/data-dashboard/Datadashboard"
import PromtList from "./pages/main/promt/promtList"
import PromtUpdate from "./pages/main/promt/promtUpdate"
import PromtCreate from "./pages/main/promt/promtCreate"
import IndustryList from "./pages/main/industry/industryList"
import IndustryUpdate from "./pages/main/industry/industryUpdate"
import IndustryCreate from "./pages/main/industry/industryCreate"
import UserList from "./pages/main/admin/Admin"
import UserUpdate from "./pages/main/admin/AdminUpdate"
import UserCreate from "./pages/main/admin/AdminCreate"
import KnowledgeList from "./pages/main/knowledgehub/listknowledge"
import KnowledgeUpdate from "./pages/main/knowledgehub/updateknowlegde"
import KnowledgeCreate from "./pages/main/knowledgehub/createknowledge"
import BrandBookList from "./pages/main/brandbook/listbrandbook"
import BrandBookUpdate from "./pages/main/brandbook/UpdateBrandBook"
import BrandBookCreate from "./pages/main/brandbook/CreateBrandBook"
import ProfileUser from "./pages/main/profile-user/profileUser"
import UpdateProfileUser from "./pages/main/profile-user/updateUser"
import PackageListPage from "./pages/main/package/listPackage"
import CreatePackagePage from "./pages/main/package/createPackage"
import UpdatePackagePage from "./pages/main/package/packageUpdate"
import RoleList from "./pages/main/role/roleList"
import RoleUpdate from "./pages/main/role/roleUpdate"
import RoleCreate from "./pages/main/role/roleCreate"



const routes: RouteObject[] = [
    {
        path: '/',
        element: <PrivateRoute />,
        children: [
            {
                path: '/',
                Component: Main,
                children: [
                    {
                        path: '/dashboard',
                        Component: withPage(Dashboard)
                    },
                    {
                        path: '/tenantlist',
                        Component: withPage(TenantList)
                    },
                    {
                        path: '/create-tenant',
                        Component: withPage(TenantCreate)
                    },
                    {
                        path: '/update-tenant/:id/update',
                        Component: withPage(TenantUpdate)
                    },
                    {
                        path: '/list-data',
                        Component: withPage(DashboardData)
                    },
                    {
                        path: '/list-data/:id/update',
                        Component: withPage(DashboardDataUpdate)
                    },
                    {
                        path: '/create-data',
                        Component: withPage(DashboardDataCreate)
                    },
                    {
                        path: '/create-agent',
                        Component: withPage(PromtCreate)
                    },
                    {
                        path: '/list-agent',
                        Component: withPage(PromtList)
                    },
                    {
                        path: '/list-agent/:id/update',
                        Component: withPage(PromtUpdate)
                    },
                    {
                        path: '/create-industry',
                        Component: withPage(IndustryCreate)
                    },
                    {
                        path: '/list-industry',
                        Component: withPage(IndustryList)
                    },
                    {
                        path: '/list-industry/:id/update',
                        Component: withPage(IndustryUpdate)
                    },
                    {
                        path: '/create-user',
                        Component: withPage(UserCreate)
                    },
                    {
                        path: '/list-user',
                        Component: withPage(UserList)
                    },
                    {
                        path: '/list-user/:id/update',
                        Component: withPage(UserUpdate)
                    },
                    {
                        path: '/create-knowledgehub',
                        Component: withPage(KnowledgeCreate)
                    },
                    {
                        path: '/list-knowledgehub',
                        Component: withPage(KnowledgeList)
                    },
                    {
                        path: '/list-knowledgehub/:id/update',
                        Component: withPage(KnowledgeUpdate)
                    },
                    {
                        path: '/create-brandbook',
                        Component: withPage(BrandBookCreate)
                    },
                    {
                        path: '/list-brandbook',
                        Component: withPage(BrandBookList)
                    },
                    {
                        path: '/list-brandbook/update',
                        Component: withPage(BrandBookUpdate)
                    },
                    {
                        path: '/profile',
                        Component: withPage(ProfileUser)
                    },
                    {
                        path: '/profile/:id/update',
                        Component: withPage(UpdateProfileUser)
                    },
                    {
                        path: '/package',
                        Component: withPage(PackageListPage)
                    },
                    {
                        path: '/create-package',
                        Component: withPage(CreatePackagePage)
                    },
                    {
                        path: '/update-package/:id/update',
                        Component: withPage(UpdatePackagePage)
                    },
                    {
                        path: '/role',
                        Component: withPage(RoleList)
                    },
                    {
                        path: '/create-role',
                        Component: withPage(RoleCreate)
                    },
                    {
                        path: '/update-role/:id/update',
                        Component: withPage(RoleUpdate)
                    },

                    //   { path: '*', Component: withPage(NotFound) }
                ]
            }
        ]

    },
    {
        path: '/',
        id: '1',
        element: <PublicRoute />,
        children: [
            {
                Component: Auth,
                children: [
                    { index: true, element: <Navigate to="/signin" replace /> },
                    {
                        path: '/signin', Component: Signin
                    },
                    {
                        path: '/signup', Component: Signup
                    },
                    {
                        path: '/submit-email', Component: SubmitEmail
                    },
                    {
                        path: '/reset-password', Component: ResetPassword
                    },
                    { path: '*', Component: NotFound }
                ]
            }
        ]

    }
]

export default routes

