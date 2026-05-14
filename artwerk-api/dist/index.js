import express from "express";
import cors from "cors";
import db from "./db/db.js";
const app = express();
app.use(cors({
    origin: "http://localhost:4200",
}));
app.use(express.json());
app.use("/getAllArtworks/:id", (req, res) => {
    const { id } = req.params;
    const artwork = db.find((artwork) => artwork.id === id);
    if (artwork) {
        res.send(artwork);
    }
    else {
        res.send({ message: `artwork with ${id} not found` });
    }
});
app.use("/getAllArtworks", (req, res) => {
    res.send(db);
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=index.js.map