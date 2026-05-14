import prisma from "../config/prisma.js"

export const createOrder = async (
    req,
    res
) => {
    try {
        const {
            authorId,
            delivery,
            adressIds,
            productIds,
        } = req.body

        const order =
            await prisma.order.create({
                data: {
                    authorId,
                    delivery,

                    adress: {
                        connect:
                            adressIds.map(
                                (
                                    id
                                ) => ({
                                    id,
                                })
                            ),
                    },

                    product: {
                        connect:
                            productIds.map(
                                (
                                    id
                                ) => ({
                                    id,
                                })
                            ),
                    },
                },

                include: {
                    adress: true,
                    product: true,
                    author: true,
                },
            })

        res.status(201).json(order)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getOrders = async (
    req,
    res
) => {
    try {
        const orders =
            await prisma.order.findMany({
                include: {
                    author: true,
                    adress: true,
                    product: true,
                },
            })

        res.json(orders)
    } catch (error) {
        res.status(500).json(error)
    }
}