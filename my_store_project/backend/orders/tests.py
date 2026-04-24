from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APITestCase

from products.models import Category, Product
from .models import Order, OrderItem
from users.models import User


class OrderApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='orderuser',
            email='order@example.com',
            password='StrongPass123!',
        )
        self.category = Category.objects.create(name='Office', slug='office')
        self.product = Product.objects.create(
            category=self.category,
            name='Desk Lamp',
            slug='desk-lamp',
            price='50.00',
            stock=4,
        )
        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'orderuser', 'password': 'StrongPass123!'},
            format='json',
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}")
        self.client.post(
            '/api/cart/items/',
            {'product_id': self.product.id, 'quantity': 2},
            format='json',
        )

    def test_checkout_creates_order_and_stores_total_price(self):
        response = self.client.post(
            '/api/orders/checkout/',
            {
                'full_name': 'Order User',
                'email': 'order@example.com',
                'address': 'Street 1',
                'phone_number': '123',
                'payment_method': 'cash_on_delivery',
            },
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['total_price'], '100.00')
        self.assertEqual(response.data['payment_method'], 'cash_on_delivery')

        history_response = self.client.get('/api/orders/')
        self.assertEqual(history_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(history_response.data), 1)

    def test_checkout_requires_authentication(self):
        self.client.credentials()
        response = self.client.post(
            '/api/orders/checkout/',
            {
                'full_name': 'Guest',
                'email': 'guest@example.com',
                'address': 'Street 2',
                'payment_method': 'cash_on_delivery',
            },
            format='json',
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class OrderAdminReportTests(TestCase):
    def setUp(self):
        self.admin_user = get_user_model().objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='AdminPass123!',
        )
        self.client.force_login(self.admin_user)

        customer = get_user_model().objects.create_user(
            username='customer',
            email='customer@example.com',
            password='CustomerPass123!',
        )
        category = Category.objects.create(name='Electronics', slug='electronics')
        mouse = Product.objects.create(
            category=category,
            name='Wireless Mouse',
            slug='wireless-mouse',
            price='25.00',
            stock=20,
        )
        keyboard = Product.objects.create(
            category=category,
            name='Mechanical Keyboard',
            slug='mechanical-keyboard',
            price='80.00',
            stock=10,
        )

        paid_order = Order.objects.create(
            user=customer,
            full_name='Customer One',
            email='customer@example.com',
            address='Main Street',
            total_price='130.00',
            status='paid',
        )
        shipped_order = Order.objects.create(
            user=customer,
            full_name='Customer One',
            email='customer@example.com',
            address='Second Street',
            total_price='50.00',
            status='shipped',
        )
        OrderItem.objects.create(
            order=paid_order,
            product=mouse,
            product_name=mouse.name,
            price='25.00',
            quantity=2,
        )
        OrderItem.objects.create(
            order=paid_order,
            product=keyboard,
            product_name=keyboard.name,
            price='80.00',
            quantity=1,
        )
        OrderItem.objects.create(
            order=shipped_order,
            product=mouse,
            product_name=mouse.name,
            price='25.00',
            quantity=2,
        )

    def test_order_reports_page_shows_sales_metrics(self):
        response = self.client.get('/admin/orders/order/reports/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Order reports')
        self.assertContains(response, '$180.00')
        self.assertContains(response, 'Wireless Mouse')
        self.assertContains(response, 'Mechanical Keyboard')
