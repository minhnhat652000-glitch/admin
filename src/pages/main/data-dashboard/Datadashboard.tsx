'use client';

import React from "react";
import { DatePicker, notification } from "antd";
import dayjs from "dayjs";
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BreadcrumbData from "../../../components/Breadcrum";
import { useTranslation } from "react-i18next";
import { DetailDashboard, getListTenant, ListTenant, UpdateDashboard } from "../../../api/brand";
import { Field } from "react-final-form";

export default function Datadashboard() {

    const { t } = useTranslation()
    interface AlertItem {
        title: string;
        content: string;
    }

    const [alerts, setAlerts] = useState<AlertItem[]>([
        { title: "", content: "" },
    ]);
    const [syncing, setSyncing] = useState(false);
    const [listTenant, setListTenant] = useState<any[]>([])
    const [dataDashboard, setDataDashboard] = useState<any>()
    const [loading, setLoading] = useState<boolean>(false)
    const dashboard = useParams()
    const router = useNavigate();
    const addAlert = () => {
        setAlerts([...alerts, { title: "", content: "" }]);
    };

    const removeAlert = (index: number) => {
        setAlerts(alerts.filter((_, i) => i !== index));
    };

    const updateAlert = (
        index: number,
        field: "title" | "content",
        value: string
    ) => {
        const newAlerts = [...alerts];
        newAlerts[index][field] = value;
        setAlerts(newAlerts);
    };

    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdateData')
        id?.click()
    }

    const onSubmit = async (values: any) => {

        const payload = {
            ...values,
            dashboard_id: dashboard.id,
            brand_reaction_index: Number(values.brand_reaction_index),
            awareness: Number(values.awareness),
            brand_audience_scale: Number(values.brand_audience_scale),
            brand_engagement_index: Number(values.brand_engagement_index),
            brand_health_index: Number(values.brand_health_index),
            brand_organic_reach_index: Number(values.brand_organic_reach_index),
            brand_sentiment_score: Number(values.brand_sentiment_score),
            brand_share_of_voice: Number(values.brand_share_of_voice),
            brand_value: Number(values.brand_value),
            consideration: Number(values.consideration),
            internal_brand: Number(values.internal_brand),
            love: Number(values.love),
            nps: Number(values.nps),
            owned_media: Number(values.owned_media),
            pay_premium: Number(values.pay_premium),
            usage: Number(values.usage),
            strategic_alerts: alerts,
        };
        try {
            setLoading(true)
            const res = await UpdateDashboard(payload);
            notification.success({
                message: 'Cập nhật dữ liệu thành công',
            });
            router('/list-data')
        } catch (err: any) {
            console.log(err)
            setLoading(false)
            notification.error({
                message: 'Thất bại',
                description: err?.response?.data?.message,
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
            console.log("SAVE LOCAL:", payload);
        } finally {
            setLoading(false);
        };
    }

    const validateForm = (values: any) => {
        const errors: any = {};

        if (values.name === undefined || values.name === null || values.name === "") {
            errors.name = "Vui lòng nhập tên cho bản chỉ số";
        }

        if (values.date === undefined || values.date === null || values.date === "") {
            errors.date = "Vui lòng chọn tháng";
        }
        if (values.brand_value === undefined || values.brand_value === null || values.brand_value === "") {
            errors.brand_value = "Vui lòng nhập Brand Value";
        }

        if (values.brand_health_index === undefined || values.brand_health_index === null || values.brand_health_index === "") {
            errors.brand_health_index = "Vui lòng nhập Brand Health Index";
        }

        if (values.internal_brand === undefined || values.internal_brand === null || values.internal_brand === "") {
            errors.internal_brand = "Vui lòng nhập Internal Brand";
        }

        if (values.awareness === undefined || values.awareness === null || values.awareness === "") {
            errors.awareness = "Không được để trống Awareness";
        }

        if (values.consideration === undefined || values.consideration === null || values.consideration === "") {
            errors.consideration = "Không được để trống Consideration";
        }

        if (values.usage === undefined || values.usage === null || values.usage === "") {
            errors.usage = "Không được để trống Usage";
        }

        if (values.nps === undefined || values.nps === null || values.nps === "") {
            errors.nps = "Không được để trống NPS";
        }

        if (values.love === undefined || values.love === null || values.love === "") {
            errors.love = "Không được để trống Love";
        }

        if (values.pay_premium === undefined || values.pay_premium === null || values.pay_premium === "") {
            errors.pay_premium = "Vui lòng nhập Pay Premium";
        } else if (values.pay_premium < 0 || values.pay_premium > 100) {
            errors.pay_premium = "Giá trị phải từ 0 đến 100";
        }

        if (values.brand_sentiment_score === undefined || values.brand_sentiment_score === null || values.brand_sentiment_score === "") {
            errors.brand_sentiment_score = "Vui lòng nhập Sentiment Score";
        }

        if (values.brand_audience_scale === undefined || values.brand_audience_scale === null || values.brand_audience_scale === "") {
            errors.brand_audience_scale = "Vui lòng nhập Audience Scale";
        }
        if (values.brand_share_of_voice === undefined || values.brand_share_of_voice === null || values.brand_share_of_voice === "") {
            errors.brand_share_of_voice = "Vui lòng nhập Share Of Voice";
        }
        if (values.owned_media === undefined || values.owned_media === null || values.owned_media === "") {
            errors.owned_media = "Vui lòng nhập Owned Media Follows";
        }
        if (values.brand_reaction_index === undefined || values.brand_reaction_index === null || values.brand_reaction_index === "") {
            errors.brand_reaction_index = "Vui lòng nhập Reaction Index";
        }
        if (values.brand_organic_reach_index === undefined || values.brand_organic_reach_index === null || values.brand_organic_reach_index === "") {
            errors.brand_organic_reach_index = "Vui lòng nhập Organic Reach Index";
        }
        if (values.brand_engagement_index === undefined || values.brand_engagement_index === null || values.brand_engagement_index === "") {
            errors.brand_engagement_index = "Vui lòng nhập Engagement Index";
        }
        return errors;
    };

    useEffect(() => {
        const getListTenants = async () => {
            try {
                const res = await getListTenant()
                const option = res.data.map((item: any) => {
                    return {
                        value: item.id,
                        label: item.name,
                    }
                })
                setListTenant(option)
                console.log("Res", res)
            } catch (err: any) {
            }
        }
        const getDetailDashboard = async () => {
            try {
                const formData = new FormData()
                formData.append('dashboard_id', String(dashboard.id))
                const res = await DetailDashboard(formData)
                if (res) {
                    getListTenants()
                }
                setAlerts(res?.data?.strategic_alerts);
                setDataDashboard(res.data)
                // setListTenant(option)
                console.log("Res", res)
            } catch (err: any) {
            }
        }

        getDetailDashboard()
    }, [])



    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Danh sách chỉ số thương hiệu', href: '/list-data' }, { title: 'Chỉ Số Thương Hiệu' }]


    return (
        <div className="bg-gray-50 min-h-screen">
            <div>
                <BreadcrumbData type={1} title="Chỉ Số Thương hiệu" item={itemBC} />
            </div>
            {/* ===== HEADER ===== */}
            <div className="p-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                    {/* ===== TAB ===== */}
                    <div className="border-b px-6">
                        <button className="py-4 px-2 text-blue-600 font-medium border-b-2 border-blue-600">
                            Manual Data Input
                        </button>
                    </div>

                    {/* ===== CARD CONTENT ===== */}
                    <div className="p-6">
                        <div className="flex justify-end items-center gap-3 mt-3 sm:mt-0">
                            {/* ⬅️ Quay về danh sách */}
                            <Link
                                to="/list-data"
                                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
                            >
                                ← Quay về danh sách
                            </Link>

                            {/* ☁️ Đồng bộ */}
                            <button
                                type="button"
                                // onClick={handleSyncDashboard}
                                disabled={syncing}
                                className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 disabled:opacity-60"
                            >
                                ☁️ {syncing ? "Đang đồng bộ..." : "Đồng bộ Dashboard"}
                            </button>
                        </div>
                    </div>

                    <div>
                        <div className="p-4">
                            <FinalFormWrapper
                                loading={loading}
                                onSubmit={onSubmit}
                                validate={validateForm}
                                labelButton="Lưu dữ liệu"
                                idButton='submitUpdateData'
                                initialValues={dataDashboard}
                                classNameButton="justify-center flex text-center mx-auto hidden"
                            >
                                <div className="mb-4">
                                    <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                        Thông tin cơ bản
                                    </h2>
                                    <div className="mb-4">
                                        <FormField
                                            name="name"
                                            label="Tên chỉ số"
                                            component="input"
                                            placeholder="Nhập tên chỉ số (Ví dụ: NPS, Brand Awareness...)"
                                            className="w-full"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Tháng báo cáo
                                            </label>
                                            <Field name="date">
                                                {({ input, meta }) => (
                                                    <>
                                                        <DatePicker
                                                            picker="month"
                                                            format="YYYY-MM"
                                                            value={input.value ? dayjs(input.value) : null}
                                                            className={`w-full ${meta.error && meta.touched ? "border-red-500" : ""}`}
                                                            onChange={(_, dateString) => input.onChange(dateString)}
                                                            disabledDate={(current) =>
                                                                current && current > dayjs().endOf("day")
                                                            }
                                                        />

                                                        {meta.error && meta.touched && (
                                                            <div className="text-red-500 text-sm mt-1">
                                                                {meta.error}
                                                            </div>
                                                        )}
                                                    </>
                                                )}
                                            </Field>
                                        </div>
                                        <FormField
                                            name="tenant_id"
                                            label="Tenant"
                                            component="select"
                                            instance={dataDashboard?.tenant_id ? dataDashboard.tenant_id : listTenant[0]?.value}
                                            className="w-full border rounded-lg p-2"
                                            options={listTenant}
                                        />
                                    </div>
                                </div>
                                {/* ================= SECTION 1 ================= */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                                        <h2 className="text-lg font-semibold">
                                            1. BRAND PERFORMANCE
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <FormField
                                            name="brand_value"
                                            label="BRAND VALUE ($M)"
                                            component="input"
                                            type="number"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_health_index"
                                            label="BRAND HEALTH INDEX (1-100)"
                                            component="input"
                                            type="number"
                                            className="w-full"
                                        />

                                        {/* <FormField
                                            name="brand_manurity"
                                            label="BRAND MATURITY SCORE (1-100)"
                                            component="input"
                                            type="number"
                                            className="w-full"
                                        /> */}

                                        <FormField
                                            name="internal_brand"
                                            label="INTERNAL BRAND (1-100)"
                                            component="input"
                                            type="number"
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                        <h2 className="text-lg font-semibold">
                                            2. CHI TIẾT SỨC KHỎE THƯƠNG HIỆU
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <FormField
                                            name="awareness"
                                            label="AWARENESS (NHẬN BIẾT)"
                                            component="input"
                                            placeholder="72%"
                                            type="number"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="consideration"
                                            label="CONSIDERATION (CÂN NHẮC)"
                                            component="input"
                                            type="number"
                                            placeholder="58%"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="usage"
                                            label="USAGE (SỬ DỤNG)"
                                            component="input"
                                            type="number"
                                            placeholder="42%"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="nps"
                                            label="GIỚI THIỆU THƯƠNG HIỆU (ĐIỂM NPS)"
                                            component="input"
                                            type="number"
                                            placeholder="+42"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="love"
                                            label="LOVE (YÊU THÍCH)"
                                            component="input"
                                            type="number"
                                            placeholder="45%"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="pay_premium"
                                            label="PAY PREMIUM (TRẢ GIÁ CAO HƠN)"
                                            component="input"
                                            type="number"
                                            placeholder="0 - 100"
                                            validate={(value) =>
                                                value < 0 || value > 100
                                                    ? "Giá trị phải từ 0 đến 100"
                                                    : undefined
                                            }
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                                <div className="mt-10">
                                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                                        3. BRAND SOCIAL DETAIL
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <FormField
                                            name="owned_media"
                                            label="OWNED MEDIA FOLLOWS (K/M)"
                                            component="input"
                                            type="number"
                                            placeholder="145K"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_share_of_voice"
                                            label="SHARE OF VOICE (%)"
                                            component="input"
                                            type="number"
                                            placeholder="12.5%"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_sentiment_score"
                                            label="SENTIMENT SCORE (0-100)"
                                            component="input"
                                            type="number"
                                            placeholder="72"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_reaction_index"
                                            label="REACTION INDEX (0-100)"
                                            component="input"
                                            type="number"
                                            placeholder="78"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_audience_scale"
                                            label="AUDIENCE SCALE (K/M)"
                                            component="input"
                                            type="number"
                                            placeholder="1.2M"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_engagement_index"
                                            label="ENGAGEMENT INDEX (0-100)"
                                            component="input"
                                            type="number"
                                            placeholder="81"
                                            className="w-full"
                                        />

                                        <FormField
                                            name="brand_organic_reach_index"
                                            label="ORGANIC REACH INDEX (0-100)"
                                            component="input"
                                            type="number"
                                            placeholder="32"
                                            className="md:col-span-1 w-full"
                                        />
                                    </div>
                                </div>
                                {/* ================= SECTION 4 ================= */}
                                <div className="mt-12">
                                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                                        4. STRATEGIC ALERTS (AI)
                                    </h2>

                                    <div className="flex flex-col gap-6">
                                        {alerts.map((alert, index) => (
                                            <div
                                                key={index}
                                                className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 relative"
                                            >
                                                {/* Remove */}
                                                {alerts.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAlert(index)}
                                                        className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-lg"
                                                    >
                                                        ✕
                                                    </button>
                                                )}

                                                {/* Title */}
                                                <div className="mb-4">
                                                    <label className="font-medium block mb-1">
                                                        TIÊU ĐỀ CẢNH BÁO
                                                    </label>
                                                    <input
                                                        value={alert.title}
                                                        onChange={(e) =>
                                                            updateAlert(index, "title", e.target.value)
                                                        }
                                                        placeholder="Ví dụ: Gap Detection – Giá bán"
                                                        className="w-full border rounded-lg p-2"
                                                    />
                                                </div>

                                                {/* Content */}
                                                <div>
                                                    <label className="font-medium block mb-1">
                                                        NỘI DUNG CẢNH BÁO
                                                    </label>
                                                    <textarea
                                                        value={alert.content}
                                                        onChange={(e) =>
                                                            updateAlert(index, "content", e.target.value)
                                                        }
                                                        placeholder="Ví dụ: Đối thủ A vừa tung gói cước thấp hơn 10%..."
                                                        className="w-full border rounded-lg p-2"
                                                        rows={4}
                                                    />
                                                </div>
                                            </div>
                                        ))}

                                        {/* Add */}
                                        <div>
                                            <button
                                                type="button"
                                                onClick={addAlert}
                                                className="inline-flex items-center gap-1 text-orange-600 font-medium"
                                            >
                                                <span className="text-xl">＋</span> Thêm cảnh báo
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex justify-end items-center gap-4'>
                                    <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-data')}>
                                        Đóng
                                    </button>
                                    <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black' onClick={handleSubmitCallId}>
                                        Lưu
                                    </button>
                                </div>
                            </FinalFormWrapper>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
