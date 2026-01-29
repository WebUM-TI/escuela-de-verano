import { generateSlug } from "@utils/slugify";
import {
    MODALITY_MAPPINGS,
    modalityMap,
    schoolMap,
} from "@utils/programMappings";

export function normalizeProgram(program: any, source: "new" | "old") {
    return {
        ...program,
        level_training:
            MODALITY_MAPPINGS[program.level_training] ||
            generateSlug(program.level_training),
        modality:
            modalityMap[program.modality] || generateSlug(program.modality || ""),
        school: schoolMap[program.school] || generateSlug(program.school || ""),
        source,
        url:
            source === "new"
                ? `${program.slug}`
                : `https://umanizales.edu.co/oferta-academica/${program.slug}`,
        image:
            source === "new"
                ? `/images/banner-section/${program.slug}/banner.webp`
                : program.image,
    };
}
