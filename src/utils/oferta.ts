import type { Carrera } from "@utils/oferta-tipos";

const API = `${import.meta.env.API_INTERNAL_URL}/api/nod`;
// const API2 = `${import.meta.env.API_URL}/portal/academic-offering/academic-program`;

export async function fetchCarreras() {
    const response = await fetch(API);
    // console.log(response)
    const carreras = (await response.json()) as Carrera[];
  
    // Función para obtener una carrera específica por su slug
    const getCarreraBySlug = (slug: string) => {
      return carreras.find((carrera) => 
        carrera.program.toLowerCase().replace(/\s+/g, '-').normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/,/g, "") === slug
      );
    };
  
    // Filtrado de carreras por nivel de formación y modality
    const pregradoPresencial = carreras.filter((carrera) =>
      carrera.education_level === "Universitario" && carrera.modality === "Presencial"
    );
    const pregradoVirtual = carreras.filter((carrera) =>
      carrera.education_level === "Universitario" && carrera.modality === "Virtual"
    );
    const especializacionPresencial = carreras.filter((carrera) =>
      carrera.education_level === "Especialización universitaria" && carrera.modality === "Presencial"
    );
    const especializacionVirtual = carreras.filter((carrera) =>
      carrera.education_level === "Especialización universitaria" && carrera.modality === "Virtual"
    );
    const maestriaPresencial = carreras.filter((carrera) =>
      carrera.education_level === "Maestría" && carrera.modality === "Presencial"
    );
    const maestriaVirtual = carreras.filter((carrera) =>
      carrera.education_level === "Maestría" && carrera.modality === "Virtual"
    );
    const maestriaDistancia = carreras.filter((carrera) =>
      carrera.education_level === "Maestría" && carrera.modality === "A distancia"
    );
    const doctoradoPresencial = carreras.filter((carrera) =>
      carrera.education_level === "Doctorado" && carrera.modality === "Presencial"
    );
    const doctoradoVirtual = carreras.filter((carrera) =>
      carrera.education_level === "Doctorado" && carrera.modality === "Virtual"
    );
  
    return {
      getCarreraBySlug, // Devolvemos la función para buscar carreras por su slug
      PregradoPresencial: pregradoPresencial,
      PregradoVirtual: pregradoVirtual,
      EspecializacionPresencial: especializacionPresencial,
      EspecializacionVirtual: especializacionVirtual,
      MaestriaPresencial: maestriaPresencial,
      MaestriaVirtual: maestriaVirtual,
      MaestriaDistancia: maestriaDistancia,
      DoctoradoPresencial: doctoradoPresencial,
      DoctoradoVirtual: doctoradoVirtual,
    };
  }
  