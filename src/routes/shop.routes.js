import express from "express"

import {
    createShop,
    getShops,
} from "../controllers/shop.controller.js"

const router = express.Router()

router.post("/", createShop)

router.get("/", getShops)

export default router