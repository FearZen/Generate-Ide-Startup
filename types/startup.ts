export interface StartupIdea {
  name: string;
  idea: string;    // Ringkasan singkat (misal: "Pengiriman snack berbasis AI")
  pitch: string;   // Deskripsi pemasaran yang lebih panjang
  score: number;
  comment: string;
  category: string;
}

export interface GeneratorElements {
  technology: string;
  industry: string;
  targetUser: string;
  twist: string;
}
