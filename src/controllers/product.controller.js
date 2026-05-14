import prisma from "../config/prisma.js"

export const createProduct = async (
    req,
    res
) => {
    try {
        const product =
            await prisma.product.create({
                data: req.body,
            })

        res.status(201).json(product)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getProducts = async (
    req,
    res
) => {
    try {
        const products =
            await prisma.product.findMany({
                orderBy: {
                    created_at: "desc",
                },
            })

        res.json(products)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getSingleProduct =
    async (req, res) => {
        try {
            const product =
                await prisma.product.findUnique({
                    where: {
                        id: Number(
                            req.params.id
                        ),
                    },
                })

            res.json(product)
        } catch (error) {
            res.status(500).json(error)
        }
    }

export const updateProduct = async (
    req,
    res
) => {
    try {
        const product =
            await prisma.product.update({
                where: {
                    id: Number(
                        req.params.id
                    ),
                },
                data: req.body,
            })

        res.json(product)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const deleteProduct = async (
    req,
    res
) => {
    try {
        await prisma.product.delete({
            where: {
                id: Number(
                    req.params.id
                ),
            },
        })

        res.json({
            message:
                "Product deleted",
        })
    } catch (error) {
        res.status(500).json(error)
    }
}