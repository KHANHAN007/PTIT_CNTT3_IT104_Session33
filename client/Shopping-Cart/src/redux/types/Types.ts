export type Product = {
    id: number,
    name: string,
    description: string,
    price: number,
    image: string,
    quantity: number
}

export type CartItem = {
    product: Product,
    quantity: number
}