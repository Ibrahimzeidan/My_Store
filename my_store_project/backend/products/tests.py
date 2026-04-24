from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APITestCase

from products.models import Category, Product


class ProductApiTests(APITestCase):
    def setUp(self):
        self.category = Category.objects.create(name='Electronics', slug='electronics')
        Product.objects.create(
            category=self.category,
            name='Mouse',
            slug='mouse',
            description='Simple mouse',
            price='20.00',
            stock=5,
            is_featured=True,
        )
        Product.objects.create(
            category=self.category,
            name='Keyboard',
            slug='keyboard',
            description='Mechanical keyboard',
            price='80.00',
            stock=0,
        )

    def test_product_list_supports_pagination_and_filters(self):
        response = self.client.get('/api/products/?availability=in_stock&ordering=price_asc&page=1')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('results', response.data)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['name'], 'Mouse')

    def test_category_list_includes_product_count(self):
        response = self.client.get('/api/products/categories/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]['product_count'], 2)


class ProductAdminTests(TestCase):
    def setUp(self):
        self.admin_user = get_user_model().objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='password123',
        )
        category = Category.objects.create(name='Electronics', slug='electronics')
        Product.objects.create(
            category=category,
            name='Low Stock Mouse',
            slug='low-stock-mouse',
            price='20.00',
            stock=3,
        )
        Product.objects.create(
            category=category,
            name='Sold Out Keyboard',
            slug='sold-out-keyboard',
            price='80.00',
            stock=0,
        )

    def test_product_admin_shows_inventory_alert(self):
        self.client.force_login(self.admin_user)

        response = self.client.get('/admin/products/product/')

        self.assertContains(response, 'Inventory alert')
        self.assertContains(response, '1 low stock')
        self.assertContains(response, '1 out of stock')
