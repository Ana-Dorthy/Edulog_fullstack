import { getAdmin } from '../config/firebase.js';
export async function sendToTopic(topic, payload) {
  const admin = getAdmin();
  return admin.messaging().send({
    topic, 
    notification: { title: payload.title || 'EDULOG', body: payload.body || '' },
    data: payload.data || {}
  });
}
export async function sendToToken(token, payload) {
  const admin = getAdmin();
  return admin.messaging().send({
    token,
    notification: { title: payload.title || 'EDULOG', body: payload.body || '' },
    data: payload.data || {}
  });
}
