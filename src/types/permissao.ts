export type Role = 'admin' | 'financeiro' | 'sindico';

export interface Permissao {
    role: Role;
    podeCriarCondominio: boolean;
    podeEditarCondominio: boolean;
    podeDeletarCondominio: boolean;
    podeCriarDespesa: boolean;
    podeEditarDespesa: boolean;
    podeQuitarDespesa: boolean;
    podeCancelarDespesa: boolean;
    podeVerTodosCondominios: boolean;
    podeVerRelatorios: boolean;
}

export const permissoes: Record<Role, Permissao> = {
    admin: {
        role: 'admin',
        podeCriarCondominio: true,
        podeEditarCondominio: true,
        podeDeletarCondominio: true,
        podeCriarDespesa: true,
        podeEditarDespesa: true,
        podeQuitarDespesa: true,
        podeCancelarDespesa: true,
        podeVerTodosCondominios: true,
        podeVerRelatorios: true,
    },
    financeiro: {
        role: 'financeiro',
        podeCriarCondominio: false,
        podeEditarCondominio: false,
        podeDeletarCondominio: false,
        podeCriarDespesa: true,
        podeEditarDespesa: true,
        podeQuitarDespesa: true,
        podeCancelarDespesa: false,
        podeVerTodosCondominios: true,
        podeVerRelatorios: true,
    },
    sindico: {
        role: 'sindico',
        podeCriarCondominio: false,
        podeEditarCondominio: false,
        podeDeletarCondominio: false,
        podeCriarDespesa: true,
        podeEditarDespesa: false,
        podeQuitarDespesa: false,
        podeCancelarDespesa: false,
        podeVerTodosCondominios: false, // Só vê seu próprio condomínio
        podeVerRelatorios: true,
    },
};

