export function validateUser(User: any): boolean {
    const validUser =
        User.email && User.name && User.password && User.address && User.phone;

    return validUser;
}
    export function validateProduct(product: any): boolean {
  const validProduct =
    product.name &&
    product.description &&
    product.price &&
    product.stock &&
    product.category; // o categoryId si lo recibes así

  return validProduct;
}
