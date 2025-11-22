const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/provider", auth, role("Job Provider"), (req, res) => {
  res.json({ message: `Welcome ${req.user.name} (Job Provider)` });
});

router.get("/finder", auth, role("Job Finder"), (req, res) => {
  res.json({ message: `Welcome ${req.user.name} (Job Finder)` });
});

module.exports = router;
