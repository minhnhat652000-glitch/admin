import { ArrowUpOutlined } from "@ant-design/icons";
import { FloatButton } from "antd";

export default function BackToTop() {
  return (
    <FloatButton.BackTop
      visibilityHeight={300}
      icon={<ArrowUpOutlined />}
      className="!right-6 !bottom-6"
      style={{
        backgroundColor: "#8b5cf6",
        color: "#fff",
      }}
    />
  );
}