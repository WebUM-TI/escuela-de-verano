export const FILTER_CONFIG = [
    {
        field: "level_training",
        title: "Nivel de Formación",
        options: [
            { label: "Pregrados", slug: "pregrados" },
            { label: "Especializaciones", slug: "especializaciones" },
            { label: "Maestrías", slug: "maestrias" },
            { label: "Doctorados", slug: "doctorados" },
            { label: "Técnico", slug: "tecnico" },
            { label: "Tecnología", slug: "tecnologia" },
        ],
        openDefault: true,
        buttonDefault: "Todos",
    },
    {
        field: "modality",
        title: "Modalidad",
        options: [
            { label: "Presencial", slug: "presencial" },
            { label: "Virtual", slug: "virtual" },
            { label: "A Distancia", slug: "a-distancia" },
        ],
        openDefault: false,
        buttonDefault: "Todos",
    },
    {
        field: "school",
        title: "Facultad",
        options: [
            {
                label: "Ciencias Contables, Económicas y Administrativas",
                slug: "ciencias-contables-economicas-y-administrativas",
            },
            { label: "Ciencias de la Salud", slug: "ciencias-de-la-salud" },
            { label: "Ciencias e Ingeniería", slug: "ciencias-e-ingenieria" },
            {
                label: "Ciencias Sociales y Humanas",
                slug: "ciencias-sociales-y-humanas",
            },
            { label: "Ciencias Jurídicas", slug: "ciencias-juridicas" },
        ],
        openDefault: false,
        buttonDefault: "Todos",
    },
];

export const LEVEL_TRAINING_ORDER = [
    "pregrados",
    "especializaciones",
    "maestrias",
    "doctorados",
    "tecnico",
    "tecnologia",
];
