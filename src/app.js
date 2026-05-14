import express from "express"
import cors from "cors"
import morgan from "morgan"

import errorMiddleware from "./middleware/error.middleware.js"
import userRoutes from "./routes/user.routes.js"
import productRoutes from "./routes/product.routes.js"
import orderRoutes from "./routes/order.routes.js"
import shopRoutes from "./routes/shop.routes.js"
import productionRoutes from "./routes/production.routes.js"
import saleRoutes from "./routes/sale.routes.js"

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

app.get("/", (req, res) => {
    res.send("Welcome to the API")
})

app.use("/api/users", userRoutes)
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/shops", shopRoutes)
app.use("/api/productions", productionRoutes)
app.use("/api/sales", saleRoutes)

// ERROR MIDDLEWARE
app.use(errorMiddleware)


export default app