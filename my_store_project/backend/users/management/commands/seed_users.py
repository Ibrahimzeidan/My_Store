from django.core.management.base import BaseCommand
from django.db import transaction

from users.models import Address, User


DEMO_PASSWORD = 'DemoPass123!'


USERS = [
    {
        'username': 'demo_admin',
        'email': 'demo_admin@example.com',
        'first_name': 'Store',
        'last_name': 'Admin',
        'phone_number': '+96170000001',
        'address': 'Admin office, Beirut, Lebanon',
        'is_staff': True,
        'is_superuser': True,
        'addresses': [
            {
                'label': 'Office',
                'full_name': 'Store Admin',
                'street': 'Downtown Main Street',
                'city': 'Beirut',
                'country': 'Lebanon',
                'postal_code': '1107',
                'phone_number': '+96170000001',
                'is_default': True,
            },
        ],
    },
    {
        'username': 'demo_customer',
        'email': 'customer@example.com',
        'first_name': 'Demo',
        'last_name': 'Customer',
        'phone_number': '+96170000002',
        'address': 'Hamra Street, Beirut, Lebanon',
        'is_staff': False,
        'is_superuser': False,
        'addresses': [
            {
                'label': 'Home',
                'full_name': 'Demo Customer',
                'street': 'Hamra Street, Building 12',
                'city': 'Beirut',
                'country': 'Lebanon',
                'postal_code': '1103',
                'phone_number': '+96170000002',
                'is_default': True,
            },
            {
                'label': 'Work',
                'full_name': 'Demo Customer',
                'street': 'Digital District, Block B',
                'city': 'Beirut',
                'country': 'Lebanon',
                'postal_code': '1105',
                'phone_number': '+96170000002',
                'is_default': False,
            },
        ],
    },
    {
        'username': 'sarah_buyer',
        'email': 'sarah@example.com',
        'first_name': 'Sarah',
        'last_name': 'Buyer',
        'phone_number': '+96170000003',
        'address': 'Mar Mikhael, Beirut, Lebanon',
        'is_staff': False,
        'is_superuser': False,
        'addresses': [
            {
                'label': 'Home',
                'full_name': 'Sarah Buyer',
                'street': 'Armenia Street, Floor 4',
                'city': 'Beirut',
                'country': 'Lebanon',
                'postal_code': '1200',
                'phone_number': '+96170000003',
                'is_default': True,
            },
        ],
    },
]


class Command(BaseCommand):
    help = 'Create demo users and addresses for local development.'

    def handle(self, *args, **options):
        created_users = 0
        updated_users = 0
        created_addresses = 0
        updated_addresses = 0

        with transaction.atomic():
            for user_data in USERS:
                addresses = user_data['addresses']
                profile_data = {
                    key: value
                    for key, value in user_data.items()
                    if key != 'addresses'
                }
                user, created = User.objects.get_or_create(
                    username=profile_data['username'],
                    defaults={
                        **profile_data,
                        'is_active': True,
                    },
                )

                if created:
                    user.set_password(DEMO_PASSWORD)
                    user.save()
                    created_users += 1
                else:
                    for field, value in profile_data.items():
                        setattr(user, field, value)
                    user.is_active = True
                    user.set_password(DEMO_PASSWORD)
                    user.save()
                    updated_users += 1

                for address_data in addresses:
                    address, address_created = Address.objects.update_or_create(
                        user=user,
                        label=address_data['label'],
                        defaults=address_data,
                    )
                    created_addresses += int(address_created)
                    updated_addresses += int(not address_created)

        self.stdout.write(
            self.style.SUCCESS(
                'Seeded demo users: '
                f'{created_users} new users, '
                f'{updated_users} updated users, '
                f'{created_addresses} new addresses, '
                f'{updated_addresses} updated addresses. '
                f'Demo password: {DEMO_PASSWORD}'
            )
        )
