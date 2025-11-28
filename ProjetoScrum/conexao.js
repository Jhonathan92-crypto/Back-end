const admin = require('firebase-admin');
const serviceAccount = require("./projetoscrum-e26e3-firebase-adminsdk-fbsvc-e80c622460")

admin.initializeApp({
credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

module.exports = db;