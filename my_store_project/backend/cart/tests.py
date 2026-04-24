from rest_framework import status
from rest_framework.test import APITestCase

from products.models import Category, Product
from users.models import User


class CartApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='cartuser',
            email='cart@example.com',
            password='StrongPass123!',
        )
        self.category = Category.objects.create(name='Books', slug='books')
        self.product = Product.objects.create(
            category=self.category,
            name='Django Book',
            slug='django-book',
            price='30.00',
            stock=3,
        )
        response = self.client.post(
            '/api/auth/login/',
            {'username': 'cartuser', 'password': 'StrongPass123!'},
            format='json',
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

    def test_add_update_and_remove_cart_item(self):
        add_response = self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 2},
            format='json',
        )
        self.assertEqual(add_response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(len(add_response.data['items']), 1)

        item_id = add_response.data['items'][0]['id']
        update_response = self.client.patch(
            f'/api/cart/items/{item_id}/',
            {'quantity': 1},
            format='json',
        )
        self.assertEqual(update_response.status_code, status.HTTP_200_OK)
        self.assertEqual(update_response.data['items'][0]['quantity'], 1)

        remove_response = self.client.delete(f'/api/cart/items/{item_id}/remove/')
        self.assertEqual(remove_response.status_code, status.HTTP_200_OK)
        self.assertEqual(remove_response.data['items'], [])

    def test_cart_rejects_quantity_above_stock(self):
        response = self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 10},
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
