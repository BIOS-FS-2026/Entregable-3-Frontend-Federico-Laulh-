export interface Plataforma {
  id: number;
  nombre: string;
}

export interface Serie {
  id: number;
  titulo: string;
  genero: string;
  temporadas: number;
  anio: number;
  plataformaId: number;
  plataforma?: Plataforma;
}

export interface ListaSeries {
  datos: Serie[];
  paginacion: {
    total: number;
    page: number;
    limit: number;
    totalPaginas: number;
  };
}
