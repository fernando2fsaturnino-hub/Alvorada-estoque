// ===== Configuração da fazenda =====
// Para levar o app para outra fazenda, troque só este arquivo (e os dados iniciais).

export const firebaseConfig = {
  // >>> COLAR AQUI a configuração do projeto Firebase "alvorada-estoque" <<<
  apiKey: "COLAR",
  authDomain: "alvorada-estoque.firebaseapp.com",
  projectId: "alvorada-estoque",
  storageBucket: "alvorada-estoque.firebasestorage.app",
  messagingSenderId: "COLAR",
  appId: "COLAR"
};

export const FAZENDA = {
  nome: "Fazenda Alvorada",
  local: "Guaraí – TO",
  proprietario: "João Woicikoski",
  responsavel: "Eng. Agr. Fernando Ferreira Saturnino – AgroSatur Consultoria"
};

// E-mail do administrador principal (tem acesso total e cadastra os demais usuários)
export const ADMIN_EMAIL = "agrosaturconsultoria@gmail.com";
