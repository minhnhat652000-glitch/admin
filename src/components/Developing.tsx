import { Button } from "antd";
import { ToolOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function UnderDevelopment() {
  const { t } = useTranslation()
  const navigate = useNavigate();

  return (
    <div className="h-[100vh] flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-md p-10 max-w-md text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <ToolOutlined className="text-3xl text-blue-600" />
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">
          {t("Feature_Under_Development")}
        </h1>

        <p className="text-gray-500 mb-6">
        {t("This_feature_is_not_available_yet_Please_check_back_later")} 🚀
        </p>

        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        >
          {t("Back")}
        </Button>
      </div>
    </div>
  );
}