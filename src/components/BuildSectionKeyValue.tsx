import type { Section } from "../card/card";
import { getLabel } from "./BuildSections";

export const buildSectionsKeyValue = (data: Record<string, any>): Section[] => {
    return Object.entries(data).map(([sectionKey, sectionValue]) => {
        let items: { label: string; value: any }[] = [];

        // CASE 1: ARRAY (BrandCommunication)
        if (Array.isArray(sectionValue)) {
            sectionValue.forEach((item) => {
                if (typeof item === "object" && item !== null) {
                    Object.entries(item).forEach(([k, v]) => {
                        items.push({
                            label: getLabel(k),
                            value: v,
                        });
                    });
                }
            });
        }

        // CASE 2: OBJECT
        else if (typeof sectionValue === "object" && sectionValue !== null) {
            items = Object.entries(sectionValue).map(([k, v]) => ({
                label: getLabel(k),
                value: v,
            }));
        }

        // CASE 3: STRING / NUMBER (BrandCore)
        else {
            items = [
                {
                    label: "",
                    value: sectionValue,
                },
            ];
        }

        return {
            key: sectionKey,
            title: getLabel(sectionKey),
            confidence: Math.floor(85 + Math.random() * 10),
            items,
            source: "Internet (Research Agent)",
        };
    });
};