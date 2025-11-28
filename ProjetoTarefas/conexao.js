

const admin = require('firebase-admin');
const serviceAccount = require('./projetotarefas-8069e-firebase-adminsdk-fbsvc-c0070fce7c.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = db;

