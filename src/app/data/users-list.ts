import { User } from "../interfaces/users/user.interface";

export const userList: User[] = [{
  
    nome: "Alex Santos",
    email: "alex.santos@example.com",
    senha: "SenhaForte123",
    idade: 24,
    endereco: {
        rua: "Rua das Flores",
        numero: 120,
        cidade: "Campina Grande",
        pais: "Brasil",
        estado: "PB"
    },
    telefone: "83999991111",
    ativo: true,
    funcao: "Desenvolvedor",
    dataCadastro: "2025-08-01T14:32:00Z",
    status: {
      online: true,
      verificacao: true,
      assinaturaAtiva: false,
      ultimoAcesso: "2025-11-12T22:10:00Z"
    }
  },
  {
    nome: "Mariana Lima",
    email: "mariana.lima@example.com",
    senha: "Mari2024!",
    idade: 29,
    endereco: {
        rua: "Avenida Central",
        numero: 55,
        cidade: "João Pessoa",
        pais: "Brasil",
        estado: "PB"
    },
    telefone: "83988882222",
    ativo: true,
    funcao: "admin",
    dataCadastro: "2024-07-01T09:15:00",
    status: {
      online: false,
      verificacao: true,
      assinaturaAtiva: true,
      ultimoAcesso: "2025-11-10T18:40:00"
    }
  },
  {
    nome: "Carlos Mendes",
    email: "carlos.mendes@example.com",
    senha: "Car123!@#",
    idade: 32,
    endereco: {
        rua: "Rua Projetada A",
        numero: 200,
        cidade: "Recife",
        pais: "Brasil",
        estado: "PE"
    },
    telefone: "81977773333",
    ativo: false,
    funcao: "usuario",
    dataCadastro: "2023-11-23T16:00:00",
    status: {
      online: false,
      verificacao: false,
      assinaturaAtiva: false,
      ultimoAcesso: "2024-10-12T12:22:00"
    }
  },
  {
    nome: "Beatriz Rocha",
    email: "beatriz.rocha@example.com",
    senha: "Bia2025!$",
    idade: 21,
    endereco: {
        rua: "Rua Sol Nascente",
        numero: 18,
        cidade: "Natal",
        pais: "Brasil",
        estado: "RN"
    },
    telefone: "84966664444",
    ativo: true,
    funcao: "moderadora",
    dataCadastro: "2025-01-15T11:50:00",
    status: {
      online: true,
      verificacao: true,
      assinaturaAtiva: true,
      ultimoAcesso: "2025-11-13T10:05:00"
    }
  },
  {
    nome: "João Ribeiro",
    email: "joao.ribeiro@example.com",
    senha: "Joao!789",
    idade: 27,
    endereco: {
        rua: "Rua Arvoredo",
        numero: 300,
        cidade: "São Paulo",
        pais: "Brasil",
        estado: "SP"
    },
    telefone: "11955555555",
    ativo: false,
    funcao: "usuario",
    dataCadastro: "2022-03-10T08:00:00",
    status: {
      online: false,
      verificacao: false,
      assinaturaAtiva: false,
      ultimoAcesso: "2025-09-29T21:00:00"
    }
}]
