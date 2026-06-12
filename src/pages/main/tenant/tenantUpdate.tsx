"use client";

import {
    Card,
    Button,
    Spin,
    notification,
    Switch,
    Space,
    Tag,
    Tooltip,
    Modal,
    Image,
} from "antd";
import {
    ArrowLeftOutlined,
    DeleteOutlined,
    EditOutlined,
    PlusOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DatePicker } from "antd";
import { Field } from "react-final-form";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import FinalFormWrapper from "../../../components/FinalFormWrapper";
import FormField from "../../../components/FormField";
import BreadcrumbData from "../../../components/Breadcrum";
import TableFiled from "../../../components/Table";
import NoData from "../../../components/NoData";
import LoadingTable from "../../../components/LoadingTable";
import type { FormApi } from "final-form";
import DeleteGif from "../../../assets/Icon-Delete.gif";
import NoImage from "../../../assets/NoImage.svg"

import {
    DetailTenant,
    getListIndustry,
    ListCompetitor,
    UpdateTenant,
    CreateCompetitor,
    UpdateCompetitor,
    DeleteCompetitor,
    FindCompetitor,
    SelecPackage,
} from "../../../api/brand";

export default function EditTenantPage() {
    const router = useNavigate();
    const tenant_id = useParams();

    type OptionType = {
        label: string;
        value: string | number;
    };

    const [listIndustry, setListIndustry] = useState<OptionType[]>([]);
    interface InitialValuesType {
        name: string;
        businesses_code: string;
    }

    const [initialValues, setInitialValues] = useState<InitialValuesType | null>(null);
    const [activeTab, setActiveTab] = useState("tenant");
    const [loading, setLoading] = useState(false);
    const [listTenantCompetitor, setListTenantCompetitor] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [openModalDelete, setOpenModalDelete] = useState(false);
    const [selectedCompetitor, setSelectedCompetitor] = useState<CompetitorItem | null>(null);
    const [loadingRemove, setLoadingRemove] = useState(false);
    const [listPackage, setListPackage] = useState<OptionType[]>([])


    interface Industry {
        id: number;
        name: string;
    }

    interface IndustryResponse {
        data: Industry[];
    }

    interface Package {
        id: number;
        name: string;
    }

    interface PackageResponse {
        data: Package[];
    }

    interface TenantFormValues {
        businesses_code: string;
        domain: string;
        email: string;
        profession_id: string;
        payment_tier_id: string;
        expires_date: string;
        name: string;
        status: string;
    }

    interface CompetitorItem {
        id: number;
        name: string;
        code: string;
        color: string;
        thumbnail: string;
        status: boolean;
        created_at: string;
        link_img: string;
        is_brand: boolean;
    }

    const [editingItem, setEditingItem] = useState<CompetitorItem | null>(null);

    const fetchIndustry = async () => {
        try {
            const res: IndustryResponse = await getListIndustry();

            const options = res.data.map((item: Industry) => ({
                label: item.name,
                value: item.id,
            }));

            setListIndustry(options);
        } catch (err: any) {
            console.log(err);

            notification.error({
                message: "Thất bại",
                description: err?.response?.data?.message,
            });
        }
    };

    const fetchPackage = async () => {
        try {
            const res: PackageResponse = await SelecPackage();

            const options = res.data.map((item: Package) => ({
                label: item.name,
                value: item.id,
            }));

            console.log("res1", res)

            setListPackage(options);
        } catch (err: any) {
            console.log(err);

            notification.error({
                message: "Thất bại",
                description: err?.response?.data?.message,
            });
        }
    };

    const fetchTenant = async () => {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("tenant_id", String(tenant_id.id));

            const res = await DetailTenant(formData);

            setInitialValues(res.data);

            const businesscode = res.data?.businesses_code;

            console.log("businesscode", businesscode)

            if (businesscode) {
                fetchCompetitors(businesscode);
            }

        } catch (err: any) {
            console.log(err);

            notification.error({
                message: "Thất bại",
                description: err?.response?.data?.message,
            });
        } finally {
            setLoading(false);
        }
    };

    const fetchCompetitors = async (businesscode: string) => {
        try {
            const formData = new FormData();

            formData.append("businesses_code", businesscode);

            const res = await ListCompetitor(formData);

            setListTenantCompetitor(res.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    // const handleAISearch = async () => {
    //     try {
    //         const formData = new FormData();

    //         formData.append("tenant_id", String(tenant_id.id))
    //         const res = await FindCompetitor(formData)
    //     }
    //     catch (error) {
    //         console.log(error);
    //     }
    // }

    useEffect(() => {
        fetchIndustry();
        fetchPackage()
        fetchTenant();
    }, []);

    const handleSubmitTenant = async (values: TenantFormValues) => {
        try {
            const formData = new FormData();

            formData.append("tenant_id", String(tenant_id.id));

            formData.append("businesses_code", values.businesses_code);

            formData.append("domain", values.domain);

            formData.append("email", values.email);

            formData.append(
                "profession_id",
                String(
                    values.profession_id ??
                    listIndustry?.[0]?.value
                )
            );

            formData.append(
                "payment_tier_id",
                String(
                    values.payment_tier_id ??
                    listPackage?.[0]?.value
                )
            );

            formData.append("expires_date", values.expires_date);

            formData.append("name", values.name);

            formData.append("status", values.status);

            await UpdateTenant(formData);

            notification.success({
                message: "Cập nhật tenant thành công",
            });

            router("/tenantlist");
            console.log("values", values)
        } catch (err) {
            const error = err as AxiosError<any>;

            notification.error({
                message: "Thất bại",
                description: error.response?.data?.message,
            });
        }
    };

    const competitorInitialValues = {
        competitor_name: editingItem?.name || "",
        competitor_code: editingItem?.code || "",
        competitor_color: editingItem?.color || "",
        thumbnail: editingItem?.link_img || "",
        status: editingItem?.status || "",
        is_brand: editingItem?.is_brand || "",
    };

    interface CompetitorFormValues {
        competitor_name: string;
        competitor_code: string;
        competitor_color: string;
        thumbnail: File | string | null;
        status: boolean;
        is_brand: boolean;
    }

    const handleSubmitCompetitor = async (
        values: CompetitorFormValues,
        form: FormApi<any>
    ) => {
        try {
            const payload = new FormData();

            payload.append("tenant_id", String(tenant_id.id));

            payload.append(
                "tenant_code",
                initialValues?.businesses_code || ""
            );

            payload.append("name", values.competitor_name);

            payload.append("code", values.competitor_code);

            payload.append("color", values.competitor_color);

            payload.append("status", values.status ? "1" : "0");
            payload.append("is_brand", values.is_brand ? "1" : "0");



            if (values.thumbnail instanceof File) {
                payload.append("image", values.thumbnail);
            }


            if (values.thumbnail === NoImage) {
                const response = await fetch(NoImage);

                const blob = await response.blob();

                const file = new File(
                    [blob],
                    "no-image.svg",
                    {
                        type: blob.type,
                    }
                );

                payload.append("image", file);
            }

            if (editingItem) {
                payload.append(
                    "competitor_brand_id",
                    String(editingItem.id)
                );

                await UpdateCompetitor(payload);

                notification.success({
                    message: "Cập nhật đối thủ thành công",
                });
            } else {
                await CreateCompetitor(payload);

                notification.success({
                    message: "Tạo đối thủ thành công",
                });
            }

            await fetchCompetitors( initialValues?.businesses_code || "");

            form.restart();

            setEditingItem(null);

            setOpenModal(false);
        } catch (error) {
            console.log(error);

            notification.error({
                message: "Có lỗi xảy ra",
            });
        }
    };

    const handleDeleteCompetitor = async () => {
        try {
            if (!selectedCompetitor) return;

            setLoadingRemove(true);

            const formData = new FormData();

            formData.append(
                "competitor_brand_id",
                String(selectedCompetitor.id)
            );

            await DeleteCompetitor(formData);

            await fetchCompetitors( initialValues?.businesses_code || "");

            setOpenModalDelete(false);

            setSelectedCompetitor(null);

            notification.success({
                message: "Xóa thành công",
            });
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingRemove(false);
        }
    };



    const columns = [
        {
            title: "Tên đối thủ",
            dataIndex: "name",
            render: (name: string, record: any) => (
                <span
                    className="cursor-pointer hover:underline hover:text-blue-500"
                    onClick={() => {
                        setEditingItem(record);
                        setOpenModal(true);
                    }}
                >
                    {name}
                </span>
            ),

        },
        {
            title: "Thumbnail",
            dataIndex: "link_img",
            render: (link_img: string) => (
                <img
                    src={link_img || NoImage}
                    alt="thumbnail"
                    className="w-28 h-28 rounded object-cover border"
                />
            ),
        },
        {
            title: "Thương hiệu chính",
            dataIndex: "is_brand",
            align: "center",
            render: (is_brand: boolean) => (
                <Tag color={is_brand ? "green" : "red"}>
                    {is_brand ? "Thương hiệu chính" : "Đối thủ"}
                </Tag>
            ),
        },
        {
            title: "Action",
            render: (_: unknown, record: CompetitorItem) => (
                <Space>
                    <Tooltip title="Chỉnh sửa">
                        <button
                            onClick={() => {
                                setEditingItem(record);
                                setOpenModal(true);
                            }}
                            className="p-2 hover:bg-cyan-200 rounded"
                        >
                            <EditOutlined />
                        </button>
                    </Tooltip>

                    <Tooltip title="Xóa">
                        <button
                            onClick={() => {
                                setSelectedCompetitor(record);

                                setOpenModalDelete(true);
                            }}
                        >
                            <DeleteOutlined />
                        </button>
                    </Tooltip>
                </Space>
            ),
        },
    ];

    if (loading || !initialValues) {
        return (
            <div className="flex justify-center p-10">
                <Spin />
            </div>
        );
    }

    const itemBC = [
        {
            title: "Dashboard",
            href: "/dashboard",
        },
        {
            title: "List Tenant",
            href: "/tenantlist",
        },
        {
            title: "Update Tenant",
        },
    ];

    return (
        <div>
            <BreadcrumbData title={"Tenant"} item={itemBC} />

            <div className="p-6">
                <Button
                    className="mb-2 -mt-2"
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router("/tenantlist")}
                >
                    Quay lại danh sách
                </Button>

                <Card
                    className="rounded-2xl shadow-sm"
                    title={
                        <>
                            Chỉnh sửa Tenant:{" "}
                            <span className="font-bold text-blue-600">
                                {initialValues.name}
                            </span>
                        </>
                    }
                >
                    {/* TABS */}
                    <div className="flex border-b mb-6">
                        <button
                            onClick={() => setActiveTab("tenant")}
                            className={`px-4 py-2 font-medium ${activeTab === "tenant"
                                ? "border-b-2 border-blue-600 text-blue-600"
                                : "text-gray-500"
                                }`}
                        >
                            Thông tin Tenant
                        </button>

                        <button
                            onClick={() => setActiveTab("competitor")}
                            className={`px-4 py-2 font-medium ${activeTab === "competitor"
                                ? "border-b-2 border-blue-600 text-blue-600"
                                : "text-gray-500"
                                }`}
                        >
                            Đối thủ cạnh tranh
                        </button>
                    </div>

                    {activeTab === "tenant" && (
                        <FinalFormWrapper
                            onSubmit={handleSubmitTenant}
                            initialValues={initialValues}
                            labelButton="Lưu thay đổi"
                            classNameButton="hidden"
                            idButton="submitUpdateTenant"
                        >
                            <FormField
                                name="name"
                                label="Tên Tenant"
                                component="input"
                                className="w-full mb-3"
                            />

                            <FormField
                                name="businesses_code"
                                label="Mã doanh nghiệp"
                                component="input"
                                className="w-full mb-3"
                            />

                            <div className="mb-4">
                                <FormField
                                    name="profession_id"
                                    label="Lĩnh vực"
                                    component="select"
                                    className="w-full border rounded-lg p-2"
                                    options={listIndustry}
                                />
                            </div>

                            <div className="mb-4">
                                <FormField
                                    name="payment_tier_id"
                                    label="Gói đăng ký"
                                    component="select"
                                    className="w-full border rounded-lg p-2"
                                    options={listPackage}
                                />
                            </div>

                            <FormField
                                name="email"
                                label="Email"
                                component="input"
                                className="w-full mb-3"
                            />

                            <FormField
                                name="domain"
                                label="Url"
                                component="input"
                                className="w-full mb-3"
                            />

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">
                                    Ngày hết hạn
                                </label>

                                <Field name="expires_date">
                                    {({ input }) => (
                                        <DatePicker
                                            value={input.value ? dayjs(input.value) : null}
                                            format="DD/MM/YYYY"
                                            className="w-full"
                                            onChange={(date) => {
                                                input.onChange(
                                                    date ? dayjs(date).format("YYYY-MM-DD") : "",
                                                );
                                            }}
                                        />
                                    )}
                                </Field>
                            </div>

                            <div className="mb-4">
                                <Field name="status" type="checkbox">
                                    {({ input }) => (
                                        <div className="flex items-center gap-3">
                                            <span>Trạng thái</span>

                                            <Switch checked={input.value} onChange={input.onChange} />
                                        </div>
                                    )}
                                </Field>
                            </div>

                            <div className="flex justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={() => router("/tenantlist")}
                                    className="px-4 py-3 bg-gray-300 rounded-lg"
                                >
                                    Đóng
                                </button>

                                <button
                                    type="submit"
                                    className="px-4 py-3 bg-blue-600 text-white rounded-lg"
                                >
                                    Lưu
                                </button>
                            </div>
                        </FinalFormWrapper>
                    )}

                    {activeTab === "competitor" && (
                        <div>
                            <div className="flex justify-end items-center gap-4 mb-4">
                                {/* <div>
                                    <button
                                        onClick={handleAISearch}
                                        className="flex ms-auto items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
                                    >
                                        <PlusOutlined />
                                        AI tìm kiếm
                                    </button>
                                </div> */}
                                <div className="">
                                    <button
                                        onClick={() => setOpenModal(true)}
                                        className="flex ms-auto items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg"
                                    >
                                        <PlusOutlined />
                                        Thêm đối thủ
                                    </button>
                                </div>
                            </div>

                            <hr className="mb-4" />

                            {listTenantCompetitor.length > 0 ? (
                                <TableFiled
                                    columns={columns}
                                    data={listTenantCompetitor}
                                    pageSize={10}
                                />
                            ) : (
                                <NoData title="Không có đối thủ" className="py-10" />
                            )}
                        </div>
                    )}
                </Card>
            </div>

            <Modal
                title={editingItem ? "Chỉnh sửa đối thủ" : "Thêm đối thủ"}
                open={openModal}
                footer={null}
                onCancel={() => {
                    setOpenModal(false);
                    setEditingItem(null);
                }}
            >
                <FinalFormWrapper
                    key={editingItem?.id || "create"}
                    onSubmit={handleSubmitCompetitor}
                    initialValues={competitorInitialValues}
                    labelButton={editingItem ? "Cập nhật" : "Lưu đối thủ"}
                    classNameButton="ms-auto"
                >
                    <div className="space-y-4">
                        <FormField
                            name="competitor_name"
                            label="Tên đối thủ"
                            component="input"
                            className="w-full"
                        />

                        <FormField
                            name="competitor_code"
                            label="Mã đối thủ"
                            component="input"
                            className="w-full"
                        />

                        <Field name="thumbnail">
                            {({ input }) => {
                                const previewUrl =
                                    typeof input.value === "string"
                                        ? input.value
                                        : input.value
                                            ? URL.createObjectURL(input.value)
                                            : "";

                                return (
                                    <div>
                                        <label className="block mb-2 font-medium">
                                            Thumbnail
                                        </label>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];

                                                if (file) {
                                                    input.onChange(file);
                                                }
                                            }}
                                        />

                                        <div className="relative mt-3 w-fit">
                                            <img
                                                src={previewUrl || NoImage}
                                                alt="preview"
                                                className="w-24 h-24 object-cover rounded border"
                                            />

                                            {input.value && (
                                                <button
                                                    type="button"
                                                    onClick={() => input.onChange(NoImage)}
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            }}
                        </Field>

                        <FormField
                            name="competitor_color"
                            label="Màu sắc"
                            component="color"
                        />

                        <Field name="status" type="checkbox">
                            {({ input }) => (
                                <div className="flex items-center gap-3">
                                    <span>Trạng thái</span>

                                    <Switch checked={input.value} onChange={input.onChange} />
                                </div>
                            )}
                        </Field>

                        <Field name="is_brand" type="checkbox">
                            {({ input }) => (
                                <div className="flex items-center gap-3">
                                    <span>Thương hiệu chính</span>

                                    <Switch checked={input.value} onChange={input.onChange} />
                                </div>
                            )}
                        </Field>
                    </div>
                </FinalFormWrapper>
            </Modal>

            <Modal
                title={null}
                open={openModalDelete}
                onCancel={() => {
                    setOpenModalDelete(false);
                    setSelectedCompetitor(null);
                }}
                footer={
                    <div className="flex justify-center gap-3">
                        <button
                            onClick={() => {
                                setOpenModalDelete(false);

                                setSelectedCompetitor(null);
                            }}
                            className="px-4 py-2 border rounded-lg"
                        >
                            Đóng
                        </button>

                        <button
                            disabled={loadingRemove}
                            onClick={handleDeleteCompetitor}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                        >
                            Đồng ý
                        </button>
                    </div>
                }
            >
                <div className="flex flex-col items-center gap-6 py-6">
                    <img src={DeleteGif} alt="delete" className="w-[100px]" />

                    <div className="text-center">
                        <p className="text-lg font-semibold">Bạn chắc chắn muốn xóa?</p>

                        <p className="text-gray-500">{selectedCompetitor?.name}</p>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
