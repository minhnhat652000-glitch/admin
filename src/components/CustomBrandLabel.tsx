import { useTranslation } from "react-i18next";
import type { TabName } from "../card/card";

export default function CustomBrandLabel({
  title,
  label,
  subMenu = true,
}: TabName) {
  const { t } = useTranslation();

  return (
    <div className="menu-custom-label">
      <div
        className={`menu-title leading-[1.5] ${
          subMenu ? "text-[16px] font-bold" : "text-[14px] font-semibold"
        }`}
      >
        {title && <>{t(title)}</>}
      </div>
      {label && (
        <div className="menu-subtitle leading-tight text-[10px] opacity-60">
          {t(label)}
        </div>
      )}
    </div>
  );
}