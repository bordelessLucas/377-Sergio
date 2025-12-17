export interface Condominio {
    id: string;
    nome: string;
    endereco?: string;
    cidade?: string;
    estado?: string;
    cep?: string;
    createdAt: Date;
    updatedAt: Date;
    createdBy: string; // uid do usuário que criou
}

