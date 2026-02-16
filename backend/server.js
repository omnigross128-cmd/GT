const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/services", require("./routes/services"));
app.use("/api/blogs", require("./routes/blogs"));
app.use("/api/careers", require("./routes/careers"));
app.use("/api/chatbot", require("./routes/chatbot"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/faqs", require("./routes/faqs"));


app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
