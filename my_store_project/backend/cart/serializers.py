from rest_framework import serializers

from products.models import Product
from products.serializers import ProductSerializer

from .models import CartItem


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    subtotal = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'quantity', 'subtotal']

    def get_subtotal(self, obj):
        return obj.subtotal


class AddCartItemSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)

    def validate(self, attrs):
        try:
            product = Product.objects.get(id=attrs['product_id'], is_active=True)
        except Product.DoesNotExist as error:
            raise serializers.ValidationError({'product_id': 'Product not found.'}) from error

        cart = self.context['cart']
        existing_item = CartItem.objects.filter(cart=cart, product=product).first()
        requested_quantity = attrs['quantity'] + (existing_item.quantity if existing_item else 0)

        if requested_quantity > product.stock:
            raise serializers.ValidationError({'quantity': 'Requested quantity is greater than available stock.'})

        attrs['product'] = product
        attrs['existing_item'] = existing_item
        return attrs

    def save(self, **kwargs):
        cart = self.context['cart']
        product = self.validated_data['product']
        quantity = self.validated_data['quantity']
        existing_item = self.validated_data['existing_item']

        if existing_item:
            existing_item.quantity += quantity
            existing_item.save()
            return existing_item

        return CartItem.objects.create(cart=cart, product=product, quantity=quantity)


class UpdateCartItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = ['quantity']

    def validate_quantity(self, value):
        if value > self.instance.product.stock:
            raise serializers.ValidationError('Requested quantity is greater than available stock.')
        return value


class CartSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    items = CartItemSerializer(many=True, read_only=True)
    total_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)
