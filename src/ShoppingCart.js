class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error('Invalid item');
    }

    if (typeof item.name !== 'string' || item.name.trim() === '') {
      throw new Error('Invalid item');
    }

    if (!Number.isFinite(item.price) || item.price < 0) {
      throw new Error('Invalid price');
    }

    const quantity = item.quantity === undefined ? 1 : item.quantity;
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Invalid quantity');
    }

    const existingItem = this.items.find(
      (cartItem) => cartItem.name === item.name.trim(),
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      return;
    }

    this.items.push({
      name: item.name.trim(),
      price: item.price,
      quantity,
    });
  }

  removeItem(name) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Invalid item name');
    }

    const itemIndex = this.items.findIndex(
      (item) => item.name === name.trim(),
    );

    if (itemIndex === -1) {
      throw new Error('Item not found');
    }

    this.items.splice(itemIndex, 1);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (subtotal, item) => subtotal + item.price * item.quantity,
      0,
    );
  }

  calculateTotal(discountRate = 0, taxRate = 0) {
    if (
      !Number.isFinite(discountRate) ||
      discountRate < 0 ||
      discountRate > 1
    ) {
      throw new Error('Invalid discount rate');
    }

    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 1) {
      throw new Error('Invalid tax rate');
    }

    const subtotal = this.calculateSubtotal();
    const discountedSubtotal = subtotal * (1 - discountRate);

    return Math.round(discountedSubtotal * (1 + taxRate));
  }

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
