// ===== Configuração da fazenda =====
// Para levar o app para outra fazenda, troque só este arquivo (e os dados iniciais).

export const firebaseConfig = {
  apiKey: "AIzaSyBbkpa80qnnb0a4hCQ3sfomBP2MlSw6TfM",
  authDomain: "alvorada-estoque.firebaseapp.com",
  projectId: "alvorada-estoque",
  storageBucket: "alvorada-estoque.firebasestorage.app",
  messagingSenderId: "853072333196",
  appId: "1:853072333196:web:2ae37ddc3a575b6968eea9"
};

export const FAZENDA = {
  nome: "Fazenda Alvorada",
  local: "Guaraí – TO",
  // Ponto usado na previsão do tempo da tela inicial (sede da fazenda, pin do Google Maps)
  lat: -8.619562, lon: -48.508404,
  proprietario: "João Woicikoski",
  responsavel: "Eng. Agr. Fernando Ferreira Saturnino – AgroSatur Consultoria"
};

// E-mail do administrador principal (tem acesso total e cadastra os demais usuários)
// Chave pública de notificações web (Firebase > Cloud Messaging > Configurações da Web > Par de chaves). Vazia até ser configurada.
export const VAPID_KEY = 'BPS-fMyxp6oohXpwEVvqc_sGRhFNbqc73xxl02M2aWWPl21NqfgKbxl_VxfvnU0OYkawgWFNezi8i5qn29OoUVk';

export const ADMIN_EMAIL = "agrosaturconsultoria@gmail.com";
