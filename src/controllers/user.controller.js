import prisma from "../config/prisma.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body

        const existing = await prisma.user.findUnique({
            where: { email },
        })

        if (existing) {
            return res.status(400).json({
                message: "Email already exists",
            })
        }

        const existingPhone = await prisma.user.findUnique({
            where: { phone },
        })

        if (existingPhone) {
            return res.status(400).json({
                message: "Phone number already exists",
            })
        }

        const hashed = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                password: hashed,
            },
        })

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.json({
            token,
            user : {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
            },
        })
    } catch (error) {
        res.status(500).json(error)
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            })
        }

        const match = await bcrypt.compare(
            password,
            user.password
        )

        if (!match) {
            return res.status(400).json({
                message: "Wrong password",
            })
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.json({
            token,
            user,
        })
    } catch (error) {
        res.status(500).json(error)
    }
}