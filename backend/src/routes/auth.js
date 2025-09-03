import { Router } from 'express';
import { getAdmin } from '../config/firebase.js';
import User from '../models/User.js';
const router = Router();

// Link Firebase user to DB and set role/class
router.post('/upsert', async (req, res) => {
  const { uid, email, displayName, role='student', classId=null } = req.body;
  try {
    const admin = getAdmin();
    await admin.auth().setCustomUserClaims(uid, { role });
    const user = await User.findOneAndUpdate(
      { uid },
      { uid, email, displayName, role, classId },
      { new: true, upsert: true }
    );
    res.json(user);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

export default router;
