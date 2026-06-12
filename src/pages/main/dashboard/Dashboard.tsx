"use client";
import {
  Card,
  DatePicker,
  Progress,
} from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  BranchesOutlined,
  CalendarOutlined,
  UserOutlined,
  TeamOutlined
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { Line, Pie } from "@ant-design/plots";
import { getDashboardAdmin } from "../../../api/brand"

/* ================= PAGE ================= */
export default function Dashboard() {
  const [dataDashboard, setDataDashboard] = useState<any>({});
  const [dataLine, setDataLine] = useState<any[]>([])
  const [dataPie, setDataPie] = useState<any[]>([])
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>();

  const [dataTotalAgent, setDataTotalAgent] = useState(0);
  const [totalAgent, setTotalAgent] = useState(0); // data từ API

  const [dataTotalDomain, setDataTotalDomain] = useState(0);
  const [totalDomain, setTotalDomain] = useState(0);

  const [dataGrowth, setDataGrowth] = useState(0)
  const [totalGrowth, setTotalGrowth] = useState(0)

  const [dataTotalTenant, setDataTotalTenant] = useState(0);
  const [totalTenant, setTotalTenant] = useState(0)

  const fectData = async () => {
    const result = dayjs().format('YYYY-MM')
    const formData = new FormData();
    formData.append('fr_date', result)
    formData.append('to_date', result)
    try {
      const res = await getDashboardAdmin(formData);
      setDataDashboard(res.data)
      setDataTotalAgent(res.data?.total_agent)
      setDataTotalTenant(res.data?.total_tenant)
      setDataTotalDomain(res.data?.total_profession)
      setDataGrowth(res.data?.monthly_growth)
      let dataLine = res.data.chart_tenant_by_month.map((item: any) => ({
        month: item.month,
        value: item.value
      }))
      setDataLine(dataLine)
      setDataPie(
        res.data.chart_tenant_by_profession.map((item: any) => ({
          type: item.type,
          value: item.value
        }))
      )
    } catch (err: any) {
      console.log("err", err)
    } finally {
    }
  }

  useEffect(() => {
    fectData()
  }, []);

  const lineConfig = {
    data: dataLine,
    xField: "month",
    yField: "value",
    smooth: true,
    point: { size: 4 },
    tooltip: {
      items: [
        (datum: any) => ({
          name: "Số lượng", // đổi chữ value ở đây
          value: datum.value,
        }),
      ],
    },
  };

  const pieConfig = {
    data: dataPie,
    angleField: "value",
    colorField: "type",
    radius: 0.9,
    tooltip: {
      items: [
        (datum: any) => ({
          name: "Số lượng", // đổi chữ value ở đây
          value: datum.value,
        }),
      ],
    },
  };

  useEffect(() => {
    if (typeof dataTotalAgent === "number") {
      let current = 0;

      const interval = setInterval(() => {
        current += 1;

        if (current >= dataTotalAgent) {
          current = dataTotalAgent;
          clearInterval(interval);
        }

        setTotalAgent(current);
      }, 20);

      return () => clearInterval(interval);
    }
  }, [dataTotalAgent]);
  useEffect(() => {
    if (typeof dataTotalDomain === "number") {
      let current = 0;

      const interval = setInterval(() => {
        current += 1;

        if (current >= dataTotalDomain) {
          current = dataTotalDomain;
          clearInterval(interval);
        }

        setTotalDomain(current);
      }, 20);

      return () => clearInterval(interval);
    }
  }, [dataTotalDomain]);
  useEffect(() => {
    if (typeof dataGrowth === "number") {
      let current = 0;

      const interval = setInterval(() => {
        current += Math.max(1, Math.ceil((dataGrowth - current) / 8));

        if (current >= dataGrowth) {
          current = dataGrowth;
          clearInterval(interval);
        }

        setTotalGrowth(current);
      }, 30);

      return () => clearInterval(interval);
    }
  }, [dataGrowth]);

  useEffect(() => {
    if (typeof dataTotalTenant === "number") {
      let current = 0;

      const interval = setInterval(() => {
        current += Math.max(1, Math.ceil((dataTotalTenant - current) / 8));

        if (current >= dataTotalTenant) {
          current = dataTotalTenant;
          clearInterval(interval);
        }

        setTotalTenant(current);
      }, 30);

      return () => clearInterval(interval);
    }
  }, [dataTotalTenant]);
  const changeTime = async (value: any) => {

    if (!value || value.every((v: any) => !v)) {
      const formData = new FormData();
      formData.append('fr_date', String(dayjs().format('YYYY-MM')))
      formData.append('to_date', String(dayjs().format('YYYY-MM')))
      try {
        const res = await getDashboardAdmin(formData);
        setDataDashboard(res.data)
        setDataTotalAgent(res.data?.total_agent)
        setDataTotalTenant(res.data?.total_tenant)
        setDataTotalDomain(res.data?.total_profession)
        setDataGrowth(res.data?.monthly_growth)
        let dataLine = res.data.chart_tenant_by_month.map((item: any) => ({
          month: item.month,
          value: item.value
        }))
        setDataLine(dataLine)
        setDataPie(
          res.data.chart_tenant_by_profession.map((item: any) => ({
            type: item.type,
            value: item.value
          }))
        )
      } catch (err: any) {
      }
      setDateRange(value);
      return
    }

    const startMonth = value?.[0]?.format("YYYY-MM");
    const endMonth = value?.[1]?.format("YYYY-MM");

    const formData = new FormData();
    formData.append('fr_date', startMonth)
    formData.append('to_date', endMonth)
    try {
      const res = await getDashboardAdmin(formData);
      setDataDashboard(res.data)

      setDataTotalAgent(res.data?.total_agent)
      setDataTotalTenant(res.data?.total_tenant)
      setDataTotalDomain(res.data?.total_profession)
      setDataGrowth(res.data?.monthly_growth)
      let dataLine = res.data.chart_tenant_by_month.map((item: any) => ({
        month: item.month,
        value: item.value
      }))
      setDataLine(dataLine)
      setDataPie(
        res.data.chart_tenant_by_profession.map((item: any) => ({
          type: item.type,
          value: item.value
        }))
      )
    } catch (err: any) {
    }
    setDateRange(value);
  }

  return (
    <div className="min-h-screen  p-6 space-y-2">
      {/* ================= HEADER ================= */}
      <div className="flex items-center flex-wrap sm:flex-nowrap justify-between gap-3 mb-4">
        {/* <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
          <Avatar className="bg-gradient-to-r from-indigo-500 to-pink-500">
            <SettingOutlined />
          </Avatar>
          <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-[#2563eb] to-[#ef4444] bg-clip-text text-transparent">
            Operation Hub
          </h1>
          <Tag color="green">Tasks & Execution</Tag>
        </div> */}

        <div className="w-full md:w-auto ms-auto xl:mb-0 order-1 sm:order-2">
          {/* <DashboardFilter /> */}
          <DashboardDateInfo date={dateRange} onChange={(e) => changeTime(e)} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 !mb-6">
        <SummaryCard
          title="Tổng Tenant"
          value={totalTenant}
          icon={<TeamOutlined />}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
        />

        {/* <SummaryCard
          title="Tổng Agent"
          value={totalAgent}
          valueColor="text-blue-600"
          icon={<UserOutlined />}
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
        /> */}

        <SummaryCard
          title="Lĩnh vực hoạt động"
          value={totalDomain}
          icon={<BranchesOutlined />}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
        />

        <SummaryCard
          title="Tăng trưởng tháng"
          value={`${totalGrowth}%`}
          valueColor={totalGrowth >= 0 ? "text-green-600" : "text-red-500"}
          icon={totalGrowth >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
          iconBg="bg-green-100"
          iconColor="text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT */}
        <Card className="rounded-2xl col-span-1">
          <h3 className="font-semibold mb-4">Tăng trưởng Tenant theo tháng</h3>
          <Line {...lineConfig} />
        </Card>
        <Card className="rounded-2xl col-span-1 ">
          <h3 className="font-semibold mb-4">Tenant theo Lĩnh vực</h3>
          <Pie {...pieConfig} />
        </Card>
        {/* <Card className="rounded-2xl col-span-1">
          <h3 className="font-semibold mb-4">Top Tenant theo số Agent</h3>
          <Column {...columnConfig} />
        </Card> */}

      </div>
    </div>
  );
}


interface SummaryCardProps {
  title: string;
  value: React.ReactNode;
  valueColor?: string;
  icon?: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  progress?: number;
}

function SummaryCard({
  title,
  value,
  valueColor = "text-gray-900",
  icon,
  iconBg = "",
  iconColor = "",
  progress,
}: SummaryCardProps) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <div className="flex items-center justify-between">
        {/* Left */}
        <div>
          <p className="text-sm font-medium bg-gradient-to-r from-[#2563eb] to-[#ef4444] bg-clip-text text-transparent">
            {title}
          </p>
          <p className={`mt-1 text-lg md:text-3xl font-bold ${valueColor}`}>{value}</p>
        </div>

        {/* Right */}
        {typeof progress === "number" ? (
          <Progress
            type="circle"
            percent={progress}
            width={48}
            strokeColor="#6366f1"
          />
        ) : (
          <div
            className={`w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-full ${iconBg} ${iconColor} text-xl`}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

interface DashboardDateInfoProps {
  date?: [Dayjs | null, Dayjs | null];
  label?: string;
  onChange?: (value: any) => void;
}
const { RangePicker } = DatePicker;
function DashboardDateInfo({
  date,
  label = "Dữ liệu ngày",
  onChange,
}: DashboardDateInfoProps) {
  return (
    <div className="flex items-center justify-end">
      <div
        className="flex items-center gap-2 px-5 py-2 rounded-full
                   bg-blue-50 text-blue-600 font-medium"
      >
        <CalendarOutlined className="text-lg" />
        <span>{label}:</span>

        <RangePicker
          picker="month"
          value={date ?? [dayjs(), dayjs()]}
          onChange={(value) => onChange?.(value)}
          format="MM-YYYY"
          size="small"
          style={{ width: 200 }}
          variant={"underlined"}
          className="!bg-transparent border-none shadow-none"
        />
      </div>
    </div>
  );
}
