from django.contrib.auth.tokens import default_token_generator
from django.core.management import call_command
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Address, User


class UserApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='tester',
            email='tester@example.com',
            password='StrongPass123!',
        )

    def authenticate(self):
        response = self.client.post(
            '/api/auth/login/',
            {'username': 'tester', 'password': 'StrongPass123!'},
            format='json',
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

    def test_register_login_and_profile_flow(self):
        register_response = self.client.post(
            '/api/auth/register/',
            {
                'username': 'newuser',
                'email': 'newuser@example.com',
                'password': 'StrongPass123!',
                'first_name': 'New',
                'last_name': 'User',
            },
            format='json',
        )
        self.assertEqual(register_response.status_code, status.HTTP_201_CREATED)

        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'newuser', 'password': 'StrongPass123!'},
            format='json',
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}")
        profile_response = self.client.patch(
            '/api/users/profile/',
            {'phone_number': '12345', 'address': 'Beirut'},
            format='json',
        )
        self.assertEqual(profile_response.status_code, status.HTTP_200_OK)
        self.assertEqual(profile_response.data['phone_number'], '12345')

    def test_address_management_and_contact_message(self):
        self.authenticate()

        address_response = self.client.post(
            '/api/users/addresses/',
            {
                'label': 'Home',
                'full_name': 'Test User',
                'street': 'Main Street',
                'city': 'Beirut',
                'country': 'Lebanon',
                'postal_code': '1100',
                'phone_number': '555',
                'is_default': True,
            },
            format='json',
        )
        self.assertEqual(address_response.status_code, status.HTTP_201_CREATED)

        list_response = self.client.get('/api/users/addresses/')
        self.assertEqual(list_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(list_response.data), 1)

        contact_response = self.client.post(
            '/api/contact/',
            {
                'name': 'Visitor',
                'email': 'visitor@example.com',
                'subject': 'Need help',
                'message': 'How do I track my order?',
            },
            format='json',
        )
        self.assertEqual(contact_response.status_code, status.HTTP_201_CREATED)

    def test_change_password_from_profile(self):
        self.authenticate()

        change_password_response = self.client.post(
            '/api/users/profile/change-password/',
            {
                'current_password': 'StrongPass123!',
                'new_password': 'EvenStronger456!',
                'confirm_password': 'EvenStronger456!',
            },
            format='json',
        )
        self.assertEqual(change_password_response.status_code, status.HTTP_200_OK)

        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'tester', 'password': 'EvenStronger456!'},
            format='json',
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)

    def test_logout_blacklists_refresh_token(self):
        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'tester', 'password': 'StrongPass123!'},
            format='json',
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_response.data['access']}")
        logout_response = self.client.post(
            '/api/auth/logout/',
            {'refresh': login_response.data['refresh']},
            format='json',
        )
        self.assertEqual(logout_response.status_code, status.HTTP_200_OK)

        refresh_response = self.client.post(
            '/api/auth/token/refresh/',
            {'refresh': login_response.data['refresh']},
            format='json',
        )
        self.assertEqual(refresh_response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_password_reset_request_and_confirm_flow(self):
        request_response = self.client.post(
            '/api/auth/password-reset/',
            {'email': 'tester@example.com'},
            format='json',
        )
        self.assertEqual(request_response.status_code, status.HTTP_200_OK)

        uid = urlsafe_base64_encode(force_bytes(self.user.pk))
        token = default_token_generator.make_token(self.user)

        confirm_response = self.client.post(
            '/api/auth/password-reset/confirm/',
            {
                'uid': uid,
                'token': token,
                'new_password': 'ResetPass456!',
                'confirm_password': 'ResetPass456!',
            },
            format='json',
        )
        self.assertEqual(confirm_response.status_code, status.HTTP_200_OK)

        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'tester', 'password': 'ResetPass456!'},
            format='json',
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)

    def test_seed_users_command_creates_demo_accounts(self):
        call_command('seed_users')
        call_command('seed_users')

        demo_usernames = ['demo_admin', 'demo_customer', 'sarah_buyer']
        self.assertEqual(User.objects.filter(username__in=demo_usernames).count(), 3)
        self.assertEqual(Address.objects.filter(user__username__in=demo_usernames).count(), 4)
        self.assertTrue(User.objects.get(username='demo_admin').is_staff)

        login_response = self.client.post(
            '/api/auth/login/',
            {'username': 'demo_customer', 'password': 'DemoPass123!'},
            format='json',
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
