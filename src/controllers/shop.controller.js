import prisma from "../config/prisma.js"

export const createShop = async (
    req,
    res
) => {
    try {
        const shop =
            await prisma.shop.create({
                data: req.body,
            })

        res.status(201).json(shop)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getShops = async (
    req,
    res
) => {
    try {
        const shops =
            await prisma.shop.findMany()

        res.json(shops)
    } catch (error) {
        res.status(500).json(error)
    }
}