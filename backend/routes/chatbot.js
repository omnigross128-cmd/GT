const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const message = req.body.message.toLowerCase();

  /* 1️⃣ CAREER INTENT → RETURN LINK */
  if (
    message.includes("career") ||
    message.includes("job") ||
    message.includes("hiring") ||
    message.includes("opening") ||
    message.includes("vacancy")
  ) {
    return res.json({
      reply: `💼 We are hiring! <br/>
      Please check our current openings here: 
      <a href="/career" target="_blank">Careers at GT Marketing Agency</a>`
    });
  }

  /* 2️⃣ FAQ */
  db.query(
    "SELECT answer FROM faqs WHERE question LIKE ? LIMIT 1",
    [`%${message}%`],
    (err, faqResult) => {
      if (faqResult && faqResult.length > 0) {
        return res.json({ reply: faqResult[0].answer });
      }

      /* 3️⃣ SERVICES */
      db.query(
        "SELECT full_description FROM services WHERE title LIKE ? LIMIT 1",
        [`%${message}%`],
        (err, serviceResult) => {
          if (serviceResult && serviceResult.length > 0) {
            return res.json({ reply: serviceResult[0].full_description });
          }

          /* 4️⃣ FALLBACK */
          return res.json({
            reply: "Sorry, this information is not available on our website."
          });
        }
      );
    }
  );
});

module.exports = router;
