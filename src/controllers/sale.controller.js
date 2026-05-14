import prisma from "../config/prisma.js"

export const createSale = async (
    req,
    res
) => {
    try {
        const sale =
            await prisma.sale.create({
                data: req.body,
                include: {
                    product: true,
                    shop: true,
                },
            })

        res.status(201).json(sale)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getSales = async (
    req,
    res
) => {
    try {
        const sales =
            await prisma.sale.findMany({
                include: {
                    product: true,
                    shop: true,
                },
            })

        res.json(sales)
    } catch (error) {
        res.status(500).json(error)
    }
}