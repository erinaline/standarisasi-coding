const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add an item when valid item data is provided', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toEqual([
        { name: 'Book', price: 50000, quantity: 1 },
      ]);
    });

    test('should trim item name when surrounding whitespace is provided', () => {
      // Arrange
      const item = { name: '  Book  ', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].name).toBe('Book');
    });

    test('should use quantity one when quantity is omitted', () => {
      // Arrange
      const item = { name: 'Pen', price: 5000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(1);
    });

    test('should increment quantity when an existing item is added', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });

      // Act
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should throw an error when item is null', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem(null)).toThrow('Invalid item');
    });

    test('should throw an error when item is an array', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem([])).toThrow('Invalid item');
    });

    test('should throw an error when item name is missing', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem({ price: 1000 })).toThrow('Invalid item');
    });

    test('should throw an error when item name is not a string', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem({ name: 123, price: 1000 })).toThrow(
        'Invalid item',
      );
    });

    test('should throw an error when item name contains only whitespace', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem({ name: '   ', price: 1000 })).toThrow(
        'Invalid item',
      );
    });

    test('should throw an error when price is negative', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem({ name: 'Book', price: -1 })).toThrow(
        'Invalid price',
      );
    });

    test('should throw an error when price is not a finite number', () => {
      // Arrange, Act, and Assert
      expect(() => cart.addItem({ name: 'Book', price: '5000' })).toThrow(
        'Invalid price',
      );
    });

    test('should throw an error when quantity is zero', () => {
      // Arrange, Act, and Assert
      expect(() =>
        cart.addItem({ name: 'Book', price: 5000, quantity: 0 }),
      ).toThrow('Invalid quantity');
    });

    test('should throw an error when quantity is not a positive integer', () => {
      // Arrange, Act, and Assert
      expect(() =>
        cart.addItem({ name: 'Book', price: 5000, quantity: 1.5 }),
      ).toThrow('Invalid quantity');
    });
  });

  describe('removeItem', () => {
    test('should remove an item when its name exists in the cart', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw an error when item name is not a string', () => {
      // Arrange, Act, and Assert
      expect(() => cart.removeItem(123)).toThrow('Invalid item name');
    });

    test('should throw an error when item name is empty', () => {
      // Arrange, Act, and Assert
      expect(() => cart.removeItem('  ')).toThrow('Invalid item name');
    });

    test('should throw an error when item does not exist', () => {
      // Arrange, Act, and Assert
      expect(() => cart.removeItem('Ghost')).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return zero when cart is empty', () => {
      // Arrange, Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(0);
    });

    test('should calculate subtotal using price and quantity', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000, quantity: 1 });

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    beforeEach(() => {
      cart.addItem({ name: 'Book', price: 100000 });
    });

    test('should return subtotal when discount and tax are zero', () => {
      // Arrange, Act
      const total = cart.calculateTotal();

      // Assert
      expect(total).toBe(100000);
    });

    test('should apply discount when valid discount rate is provided', () => {
      // Arrange, Act
      const total = cart.calculateTotal(0.1);

      // Assert
      expect(total).toBe(90000);
    });

    test('should apply tax after discount when both rates are provided', () => {
      // Arrange, Act
      const total = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(total).toBe(99900);
    });

    test('should allow discount rate at the upper boundary', () => {
      // Arrange, Act
      const total = cart.calculateTotal(1, 0);

      // Assert
      expect(total).toBe(0);
    });

    test('should throw an error when discount rate is above one', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(1.1)).toThrow('Invalid discount rate');
    });

    test('should throw an error when discount rate is negative', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(-0.1)).toThrow('Invalid discount rate');
    });

    test('should throw an error when discount rate is not finite', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(Number.NaN)).toThrow(
        'Invalid discount rate',
      );
    });

    test('should throw an error when tax rate is above one', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(0, 1.1)).toThrow('Invalid tax rate');
    });

    test('should throw an error when tax rate is negative', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(0, -0.1)).toThrow('Invalid tax rate');
    });

    test('should throw an error when tax rate is not finite', () => {
      // Arrange, Act, and Assert
      expect(() => cart.calculateTotal(0, Number.POSITIVE_INFINITY)).toThrow(
        'Invalid tax rate',
      );
    });
  });

  describe('getItemCount', () => {
    test('should return zero when cart is empty', () => {
      // Arrange, Act
      const itemCount = cart.getItemCount();

      // Assert
      expect(itemCount).toBe(0);
    });

    test('should sum quantities when multiple items are in the cart', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });
      cart.addItem({ name: 'Pen', price: 5000, quantity: 2 });

      // Act
      const itemCount = cart.getItemCount();

      // Assert
      expect(itemCount).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty the cart when clear is called', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
