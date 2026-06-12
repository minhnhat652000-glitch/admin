import { resetWarned } from 'antd/es/_util/warning';
import type { Cards } from '../card/card'
import api from './api'
import { redirect } from 'react-router-dom';

//Auth
// export const Login = async (): Promise<Card[]> => {
//   const res = await api.get("/brands");
//   return res.data;
// };

export const Login = async (data: any) => {
  const res = await api.post("/user/login", data);
  return res.data;
};
export const Register = async (data: any) => {
  const res = await api.post("/user/register", data);
  return res.data;
};

//User
export const getMe = async () => {
  try {
    const res = await api.get("/user/me")
    return res.data
  } catch (error: any) {
    console.log(error)
    if (error.status === 401) {
      console.log("Unauthorized - 401")
      localStorage.removeItem('token');
      localStorage.removeItem('user')
      window.location.href = "/signin"
      localStorage.setItem('language', 'vi');
      localStorage.removeItem('systemConfig')
      // updateUser!({});
    }

    throw error
  }
}

export const DetailUser = async (data: any) => {
  const res = await api.post("/user/detail-user", data)
  return res.data
}

export const UpdateUser = async (data: any) => {
  const res = await api.post("/user/update-user", data)
  return res.data
}

export const getListUser = async (data: any) => {
  const res = await api.post("/user/list-user", data)
  return res.data
}

export const DeleteUser = async (data: any) => {
  const res = await api.post("/user/delete-user", data)
  return res.data
}

//Tenant
export const ListTenant = async (data: any) => {
  const res = await api.post("/tenant/get-list-tenant", data)
  return res.data
}

//Này là select
export const getListTenant = async () => {
  const res = await api.get("/tenant/list-tenant")
  return res.data
}

export const DeleteTenant = async (data: any) => {
  const res = await api.post("/tenant/delete-tenant", data)
  return res.data
}

export const DetailTenant = async (data: any) => {
  const res = await api.post("/tenant/detail-tenant", data)
  return res.data
}

export const CreateTenant = async (data: any) => {
  const res = await api.post("/tenant/create-tenant-admin", data)
  return res.data
}

export const UpdateTenant = async (data: any) => {
  const res = await api.post("/tenant/update-tenant", data)
  return res.data
}

// Competitor
export const ListCompetitor = async (data: any) => {
  const res = await api.post("/tenant/get-list-competitor-brands", data)
  return res.data
}

export const CreateCompetitor = async (data: any) => {
  const res = await api.post("/tenant/create-competitor-brand", data)
  return res.data
}

export const UpdateCompetitor = async (data: any) => {
  const res = await api.post("/tenant/update-competitor-brand", data)
  return res.data
}

export const DetailCompetitor = async (data: any) => {
  const res = await api.post("/tenant/detail-competitor-brand", data)
  return res.data
}

export const DeleteCompetitor = async (data: any) => {
  const res = await api.post("/tenant/delete-competitor-brand", data)
  return res.data
}

export const FindCompetitor = async (data: any) => {
  const res = await api.post("/agent/find-competitor-brand", data)
  return res.data
}

//Industry
//Này là list 
export const ListIndustry = async (data: any) => {
  const res = await api.post("/profession/get-profession", data)
  return res.data
}

//Này là select
export const getListIndustry = async () => {
  const res = await api.get("/profession/list-profession")
  return res.data
}

export const DeleteIndustry = async (data: any) => {
  const res = await api.post("/profession/delete-profession", data)
  return res.data
}

export const DetailIndustry = async (data: any) => {
  const res = await api.post("/profession/detail-profession", data)
  return res.data
}

export const CreateIndustry = async (data: any) => {
  const res = await api.post("/profession/create-profession-admin", data)
  return res.data
}

export const UpdateIndustry = async (data: any) => {
  const res = await api.post("/profession/update-profession", data)
  return res.data
}

//Promt
export const ListPrompt = async (data: any) => {
  const res = await api.post("/prompt/list-prompt", data)
  return res.data
}
export const getListPromt = async () => {
  const res = await api.get("/prompt/list-prompt")
  return res.data
}

export const DeletePromt = async (data: any) => {
  const res = await api.post("/prompt/delete-prompt", data)
  return res.data
}

export const getListCodePromt = async () => {
  const res = await api.get("/prompt/list-code-prompt")
  return res.data
}

export const getListGroupPromt = async () => {
  const res = await api.get("/prompt/list-group")
  return res.data
}

export const getListLLMAI = async () =>{
  const res = await api.get("/prompt/list-llm")
  return res.data
}

export const getListModelsAI = async () =>{
  const res = await api.get("/prompt/list-models")
  return res.data
}

export const DetailPromt = async (data: any) => {
  const res = await api.post("/prompt/detail-prompt", data)
  return res.data
}

export const CreatePromt = async (data: any) => {
  const res = await api.post("/prompt/create-prompt-admin", data)
  return res.data
}

export const UpdatePromt = async (data: any) => {
  const res = await api.post("/prompt/update-prompt", data)
  return res.data
}

export const SelecGroup = async () => {
  const res = await api.get('/prompt/list-group')
  return res.data
}


// Dashboard 
export const getListDashboard = async (data: any) => {
  const res = await api.post("/dashboard/list-dashboard", data)
  return res.data
}

export const DeleteDashboard = async (data: any) => {
  const res = await api.post("/dashboard/delete-dashboard", data)
  return res.data
}

export const CreateDashboard = async (data: any) => {
  const res = await api.post("/dashboard/create-dashboard-admin", data)
  return res.data
}

export const DetailDashboard = async (data: any) => {
  const res = await api.post("/dashboard/detail-dashboard", data)
  return res.data
}

export const UpdateDashboard = async (data: any) => {
  const res = await api.post("/dashboard/update-dashboard", data)
  return res.data
}



export const getDashboardAdmin = async (data: any) => {
  const res = await api.post("/dashboard/get-dashboard", data)
  return res.data
}

// Knowledge Hub

export const getListKnowledge = async (data: any) => {
  const res = await api.post("/knowledge/list-knowledge", data)
  return res.data
}

export const DeleteKnowledge = async (data: any) => {
  const res = await api.post("/knowledge/delete-knowledge", data)
  return res.data
}

export const CreateKnowledge = async (data: any) => {
  const res = await api.post("/knowledge/create-knowledge-admin", data)
  return res.data
}

export const DetailKnowledge = async (data: any) => {
  const res = await api.post("/knowledge/detail-knowledge", data)
  return res.data
}

export const UpdateKnowledge = async (data: any) => {
  const res = await api.post("/knowledge/update-knowledge", data)
  return res.data
}

export const SortPrompt = async (data: any) => {
  const res = await api.post("/prompt/sort-prompt", data)
  return res.data
}

// Package 

export const ListPackage = async (data: any) => {
  const res = await api.post("/payment/list-payment_tier", data)
  return res.data
}

export const SelecPackage = async () => {
  const res = await api.get('/payment/list-select-payment_tier')
  return res.data
}

export const DetailPackage = async (data: any) => {
  const res = await api.post("/payment/detail-payment_tier", data)
  return res.data
}

export const DeletePackage = async (data: any) => {
  const res = await api.post("/payment/delete-payment_tier", data)
  return res.data
}

export const CreatePackage = async (data: any) => {
  const res = await api.post("/payment/create-payment_tier-admin", data)
  return res.data
}

export const UpdatePackage = async (data: any) => {
  const res = await api.post("/payment/update-payment_tier", data)
  return res.data
}

// Role 

