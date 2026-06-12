'use client';

import { Card, Button, Switch, notification, Tree } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Field } from 'react-final-form';
import { useNavigate, useParams } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { DetailPackage, UpdatePackage } from '../../../api/brand';
import BreadcrumbData from '../../../components/Breadcrum';
import { useEffect, useState } from 'react';

export default function UpdatePackagePage() {
    interface InitialValuesType {
        name: string;
        businesses_code: string;
    }


    const router = useNavigate();
    const [activeTab, setActiveTab] = useState("info");
    const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
    const [permission, setPermissions] = useState<any[]>([]);
    const [initialValues, setInitialValues] = useState<InitialValuesType>();
    const payment_id = useParams()

    console.log("payment_id", payment_id)

    const extractCheckedKeys = (
        nodes: any[],
        parentPath = ""
    ): string[] => {

        let result: string[] = [];

        nodes.forEach((node) => {

            const currentPath =
                parentPath
                    ? `${parentPath}.${node.category}`
                    : node.category;
            if (!node.children) {

                result.push(currentPath);

                return;
            }

            if (
                Array.isArray(node.children) &&
                node.children.length === 0
            ) {

                result.push(currentPath);

                return;
            }

            if (
                typeof node.children[0] ===
                "string"
            ) {

                node.children.forEach(
                    (child: string) => {

                        result.push(
                            `${currentPath}.${child}`
                        );
                    }
                );

                return;
            }

            result = result.concat(
                extractCheckedKeys(
                    node.children,
                    currentPath
                )
            );
        });

        return result;
    };

    useEffect(() => {

        const fetchPackage = async () => {

            try {

                const formData = new FormData();

                formData.append(
                    "payment_tier_id",
                    String(payment_id.idi)
                );

                const res =
                    await DetailPackage(formData);

                setInitialValues(res.data);

                const checked =
                    extractCheckedKeys(
                        res.data.permission
                    );

                setCheckedKeys(checked);

                setPermissions(res.data.permission ?? []);

            } catch (err: any) {

                notification.error({
                    message: "Thất bại",
                    description:
                        err?.response?.data?.message,
                });
            }
        };

        fetchPackage();

    }, []);


    function handleSubmitCallId() {
        const id = document.getElementById('submitUpdatePackage')
        id?.click()
    }

    const treeData = [
        {
            title: "Nghiên cứu & Chuẩn đoán",
            key: "research",
            children: [
                {
                    title: "Phân tích 4C",
                    key: "research.4canalysis",
                    children: [
                        {
                            title: "Company",
                            key: "research.4canalysis.company",
                            children: [
                                {
                                    title: "Nền tảng thương hiệu",
                                    key: "research.4canalysis.company.brand_platform",
                                },
                                {
                                    title: "Định vị thương hiệu",
                                    key: "research.4canalysis.company.brand_positioning",
                                },
                                {
                                    title: "Truyền tải thương hiệu",
                                    key: "research.4canalysis.company.brand_transmission",
                                },
                                {
                                    title: "Nhận diện thương hiệu",
                                    key: "research.4canalysis.company.brand_identity",
                                },
                                {
                                    title: "Truyền thông thương hiệu",
                                    key: "research.4canalysis.company.brand_communication",
                                },
                                {
                                    title: "Marketing 4P's & Trải nghiệm khách hàng",
                                    key: "research.4canalysis.company.marketing_4Ps_customer_experience",
                                },
                                {
                                    title: "Tình hình & Kết quả kinh doanh",
                                    key: "research.4canalysis.company.business_situation_results",
                                },
                                {
                                    title: "Tổ chức & Văn hóa Doanh nghiệp",
                                    key: "research.4canalysis.company.organization_corporate_culture",
                                },
                            ],
                        },
                        {
                            title: "Customer",
                            key: "research.4canalysis.customer",
                            children: [
                                {
                                    title: "Khái quát thị trường khách hàng",
                                    key: "research.4canalysis.customer.overview_of_the_customer_market"
                                },
                                {
                                    title: "Phân khúc Chiến lược & Personal",
                                    key: "research.4canalysis.customer.strategic_personal_segment"
                                },
                                {
                                    title: "Hành trình Khách hàng & Điểm chạm (Journey Map)",
                                    key: "research.4canalysis.customer.journey_map"
                                },
                            ],
                        },
                        {
                            title: "Competitor",
                            key: "research.4canalysis.competitor",
                            children: [
                                {
                                    title: "Phân nhóm Đối thủ cạnh tranh",
                                    key: "research.4canalysis.competitor.competitor_grouping",
                                },
                                {
                                    title: " Điểm Sức khỏe thương hiệu",
                                    key: "research.4canalysis.competitor.brand_health_score",
                                },
                                {
                                    title: "Hành trình Khách hàng & Điểm chạm (Journey Map)",
                                    key: "research.4canalysis.competitor.journey_map",
                                },
                                {
                                    title: "Bản đồ định vị cạnh tranh",
                                    key: "research.4canalysis.competitor.competitive_positioning_map",
                                },
                            ],
                        },
                        {
                            title: "Context",
                            key: "research.4canalysis.context",
                            children: [
                                {
                                    title: "Key Takeaways & Tổng kết",
                                    key: "research.4canalysis.context.key_takeaways_summary"
                                },
                                {
                                    title: "Phân tích Vĩ mô (PESTLE Summary)",
                                    key: "research.4canalysis.context.PESTLE_summary",
                                },
                                {
                                    title: "Cấu trúc Ngành & Khoảng trống (Category Landscape)",
                                    key: "research.4canalysis.context.industry_structure_category_landscape",
                                },
                                {
                                    title: "Xu hướng Ngành (Trend Radar)",
                                    key: "research.4canalysis.context.industry_trends",
                                },
                                {
                                    title: "Kênh & Hệ sinh thái (Ecosystem)",
                                    key: "research.4canalysis.context.channels_and_ecosystems",
                                },
                            ],
                        },
                    ],
                },
                {
                    title: "Mức độ trưởng thành",
                    key: "research.level_of_maturity",
                    children: [
                        {
                            title: "Tóm tắt điều hành",
                            key: "research.level_of_maturity.executive_summary",
                        },
                        {
                            title: "Kết quả tổng thể",
                            key: "research.level_of_maturity.overall_results",
                        },
                        {
                            title: "Đánh giá chi tiết 07 Trụ cột Năng lực",
                            key: "research.level_of_maturity.detailed_assessment_of_the_7_pillars_of_competency",
                        },
                        {
                            title: "Kết luận định vị",
                            key: "research.level_of_maturity.positioning_conclusion",
                        },
                        {
                            title: "Điểm mạnh & Nút thắt",
                            key: "research.level_of_maturity.strengths_bottlenecks",
                        },
                        {
                            title: "Ưu tiên & Roadmap hành động",
                            key: "research.level_of_maturity.priorities_action_roadmap",
                        },
                    ],
                },
            ],
        },
        {
            title: "Brand Hub",
            key: "brand_hub",
            children: [
                {
                    title: "Cốt lõi thương hiệu",
                    key: "brand_hub.brand_core",
                },
                {
                    title: "Định vị thương hiệu",
                    key: "brand_hub.brand_positioning",
                },
                {
                    title: "Truyền thông thương hiệu",
                    key: "brand_hub.brand_communication1",
                },
            ],
        },
        {
            title: "Trung tâm chiến lược",
            key: "strategic_center",
        },
    ];

    const transformLeafChildren = (
        nodes: any[],
        level = 0
    ): any[] => {

        return nodes.map((node) => {

            if (!node.children) {

                return {
                    category: node.category,
                    children: [],
                };
            }

            const allLeaf =
                node.children.every(
                    (child: any) =>
                        !child.children
                );

            if (allLeaf) {

                if (level < 2) {

                    return {
                        category: node.category,

                        children:
                            node.children.map(
                                (child: any) => ({
                                    category:
                                        child.category,
                                    children: [],
                                })
                            ),
                    };
                }

                return {
                    category: node.category,

                    children:
                        node.children.map(
                            (child: any) =>
                                child.category
                        ),
                };
            }

            return {
                category: node.category,

                children:
                    transformLeafChildren(
                        node.children,
                        level + 1
                    ),
            };
        });
    };

    const buildNestedPermissions = (
        keys: string[]
    ) => {

        const result: any[] = [];

        keys.forEach((key) => {

            const parts = key.split(".");

            let currentLevel = result;

            parts.forEach((part, index) => {

                const isLast =
                    index === parts.length - 1;

                let existing = currentLevel.find(
                    (item: any) =>
                        item.category === part
                );

                if (!existing) {

                    existing = {
                        category: part,
                    };

                    if (!isLast) {
                        existing.children = [];
                    }

                    currentLevel.push(existing);
                }

                if (!isLast) {

                    if (!existing.children) {
                        existing.children = [];
                    }

                    currentLevel =
                        existing.children;
                }
            });
        });

        return transformLeafChildren(result);
    };

    const getLeafKeys = (
        nodes: any[]
    ): string[] => {

        let keys: string[] = [];

        nodes.forEach((node) => {

            if (
                !node.children ||
                node.children.length === 0
            ) {

                keys.push(node.key);
            }
            else {

                keys = keys.concat(
                    getLeafKeys(
                        node.children
                    )
                );
            }
        });

        return keys;
    };

    const leafKeys = getLeafKeys(treeData);

    const handleCheck = (
        checked: any
    ) => {

        const checkedKeys =
            Array.isArray(checked)
                ? checked
                : checked.checked;

        setCheckedKeys(
            checkedKeys
        );

        const selectedLeafKeys =
            checkedKeys.filter(
                (key: string) =>
                    leafKeys.includes(key)
            );

        const permissions =
            buildNestedPermissions(
                selectedLeafKeys
            );

        setPermissions(permissions);

        console.log(
            "permissions",
            permissions
        );
    };

    const handleSubmit = async (values: any) => {
        console.log("permission khi submit:", permission);
        const payload = {
            payment_tier_id: String(payment_id.idi),
            name: values.name,
            description: values.description,
            // monthly_price: values.monthly_price,
            // annual_price: values.annual_price,
            status: values.status,
            permission,
        };

        try {
            const res = await UpdatePackage(payload);

            notification.success({
                message: 'Thành công',
            });

            router('/package');

        } catch (err: any) {
            console.log(err);

            notification.error({
                message: 'Thất bại',
                description: err?.response?.data?.message,
                style: {
                    backgroundColor: '#fee2e2',
                    border: '1px solid #fca5a5',
                },
            });
        }
    };

    const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List Package", href: '/package' }, { title: 'Update Package' }]

    return (
        <div>
            <div>
                <BreadcrumbData title={'Package'} item={itemBC} />
            </div>
            <div className="p-6">
                {/* Back */}
                <Button
                    className='mb-2 -mt-2'
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => router('/package')}
                >
                    Quay lại danh sách
                </Button>

                <Card title={
                    <>
                        Chỉnh sửa Package:{" "}
                        <span className="font-bold text-blue-600">
                            {initialValues?.name}
                        </span>
                    </>
                } className="rounded-2xl shadow-sm">
                    {/* TABS */}
                    <div className="flex border-b mb-6">
                        <button
                            onClick={() => setActiveTab("info")}
                            className={`px-4 py-2 font-medium ${activeTab === "info"
                                ? "border-b-2 border-blue-600 text-blue-600"
                                : "text-gray-500"
                                }`}
                        >
                            Thông tin Package
                        </button>

                        <button
                            onClick={() => setActiveTab("Delegationofauthority")}
                            className={`px-4 py-2 font-medium ${activeTab === "Delegationofauthority"
                                ? "border-b-2 border-blue-600 text-blue-600"
                                : "text-gray-500"
                                }`}
                        >
                            Phân quyền
                        </button>
                    </div>
                    <FinalFormWrapper
                        onSubmit={handleSubmit}
                        classNameButton="hidden"
                        initialValues={initialValues}
                        idButton='submitUpdatePackage'

                    >
                        {activeTab === "info" && (
                            <div>
                                <div className='mb-4'>
                                    <FormField
                                        name="name"
                                        component='input'
                                        label="Tên Gói"
                                        placeholder="Nhập tên Package"
                                        validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                        className='w-full '
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="description"
                                        component='input'
                                        label="Mô tả"
                                        placeholder="Nhập mô tả"
                                        validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                        className='w-full '
                                    />
                                </div>

                                {/* <div className='mb-4'>
                                    <FormField
                                        name="monthly_price"
                                        component='input'
                                        label="Giá tiền theo tháng"
                                        placeholder="Nhập giá tiền theo tháng"
                                        validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                        className='w-full '
                                    />
                                </div>

                                <div className='mb-4'>
                                    <FormField
                                        name="annual_price"
                                        component='input'
                                        label="Giá tiền theo năm"
                                        placeholder="Nhập giá tiền theo năm"
                                        validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                                        className='w-full '
                                    />
                                </div> */}

                                <div className='mb-4'>
                                    <Field name="status" type="checkbox">
                                        {({ input }) => (
                                            <div className="flex items-center gap-3">
                                                <span>Trạng thái</span>
                                                <Switch
                                                    checked={input.value}
                                                    onChange={input.onChange}
                                                    checkedChildren="Hoạt động"
                                                    unCheckedChildren="Khoá"
                                                />
                                            </div>
                                        )}
                                    </Field>
                                </div>
                            </div>

                        )}
                        {activeTab === "Delegationofauthority" && (
                            <div className="">
                                <h2 className="mb-4 text-lg font-semibold">
                                    Phân quyền
                                </h2>

                                <Tree
                                    checkable
                                    defaultExpandAll
                                    switcherIcon={null}
                                    checkedKeys={checkedKeys}
                                    onCheck={handleCheck}
                                    treeData={treeData}
                                />
                            </div>
                        )}
                    </FinalFormWrapper>

                    <div className='flex justify-end items-center gap-4'>
                        <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/tenantlist')}>
                            Đóng
                        </button>
                        <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black' onClick={handleSubmitCallId}>
                            Lưu
                        </button>
                    </div>
                </Card>
            </div>
        </div>

    );
}
