import prisma from "../config/prisma.js"

export const createProduction =
    async (req, res) => {
        try {
            const production =
                await prisma.production.create(
                    {
                        data: req.body,
                    }
                )

            res.status(201).json(
                production
            )
        } catch (error) {
            res.status(500).json(error)
        }
    }

export const getProductions =
    async (req, res) => {
        try {
            const productions =
                await prisma.production.findMany(
                    {
                        include: {
                            sales: true,
                        },
                    }
                )

            res.json(productions)
        } catch (error) {
            res.status(500).json(error)
        }
    }