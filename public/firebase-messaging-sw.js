// Service worker das notificações push (recebe o aviso com o app fechado).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyBbkpa80qnnb0a4hCQ3sfomBP2MlSw6TfM","authDomain":"alvorada-estoque.firebaseapp.com","projectId":"alvorada-estoque","storageBucket":"alvorada-estoque.firebasestorage.app","messagingSenderId":"853072333196","appId":"1:853072333196:web:2ae37ddc3a575b6968eea9"});
firebase.messaging();
