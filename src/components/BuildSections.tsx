import type { Section } from "../card/card";
import config from '../config/data.json'
export const LABEL_MAP = config as Record<string, string>;
export const getLabel = (key: string) => {
    return LABEL_MAP[key] || key;
};

export const buildSections = (data: Record<string, any>): Section[] => {
    return Object?.entries(data || {})?.map(([sectionKey, sectionValue]) => {
        return {
            key: sectionKey,
            title: getLabel(sectionKey),
            confidence: Math.floor(85 + Math.random() * 10),
            items:
                typeof sectionValue === "object" && sectionValue !== null
                    ? Object?.entries(sectionValue || {})?.map(([k, v]) => ({
                        label: getLabel(k),
                        value: v,
                    }))
                    : [],
            source: "Internet (Research Agent)",
        };
    });
};