import express from "express"

import {
    createProduction,
    getProductions,
} from "../controllers/production.controller.js"

const router = express.Router()

router.post("/", createProduction)

router.get("/", getProductions)

export default router