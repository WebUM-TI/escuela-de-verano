import keyword_extractor from "keyword-extractor";

export function generateProgramMeta(
    programName: string,
    presentation: string,
    bannerImage: string | null,
    slug: string,
    baseUrl: string
) {
    const keywords = keyword_extractor.extract(presentation || "", {
        language: "spanish",
        remove_digits: true,
        return_changed_case: true,
        remove_duplicates: false,
    });

    return {
        title: `${programName} - Universidad de Manizales`,
        description: presentation ? presentation.slice(0, 160) + "..." : "",
        keywords: `${[programName, "Universidad de Manizales", ...keywords].join(", ")}`,
        image:
            bannerImage || `${baseUrl}/images/banner-section/institutional/banner.webp`,
        url: `${baseUrl}/${slug}`,
    };
}
