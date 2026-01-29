import { FILTER_CONFIG } from "@constants/filterConfig";

export const MODALITY_MAPPINGS = {
    Pregrado: "pregrados",
    Posgrado: "posgrados",
    Especialización: "especializaciones",
    Maestría: "maestrias",
    Doctorado: "doctorados",
    Técnico: "tecnico",
    Tecnología: "tecnologia",
};

function generateSlugMaps() {
    const modalityMap: Record<string, string> = {};
    const schoolMap: Record<string, string> = {};

    FILTER_CONFIG.forEach((filter) => {
        if (filter.field === "modality") {
            filter.options.forEach((opt) => {
                modalityMap[opt.label] = opt.slug;
            });
        }
        if (filter.field === "school") {
            filter.options.forEach((opt) => {
                schoolMap[opt.label] = opt.slug;
            });
        }
    });

    return { modalityMap, schoolMap };
}

export const { modalityMap, schoolMap } = generateSlugMaps();
