export function filterProgramsByUrl(
    programs: any[],
    urlParams: URLSearchParams
) {
    const urlLevel = urlParams.get("nivel");
    const urlModality = urlParams.get("modalidad");
    const urlSchool = urlParams.get("facultad");

    if (!urlLevel && !urlModality && !urlSchool) {
        return programs;
    }

    return programs.filter((program) => {
        const matchLevel = urlLevel ? program.level_training === urlLevel : true;
        const matchModality = urlModality ? program.modality === urlModality : true;
        const matchSchool = urlSchool ? program.school === urlSchool : true;
        return matchLevel && matchModality && matchSchool;
    });
}
