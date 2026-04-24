from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from products.models import Category, Product


CATEGORIES = [
    {
        'name': 'Electronics',
        'description': 'Smart everyday tech for work, study, entertainment, and travel.',
    },
    {
        'name': 'Home & Living',
        'description': 'Comfortable home essentials with a clean, modern feel.',
    },
    {
        'name': 'Fashion',
        'description': 'Wearable pieces and accessories for simple daily styling.',
    },
    {
        'name': 'Beauty & Care',
        'description': 'Personal care picks for routines that feel polished and easy.',
    },
    {
        'name': 'Sports & Outdoors',
        'description': 'Useful gear for movement, training, and weekend plans.',
    },
    {
        'name': 'Kitchen',
        'description': 'Practical kitchen tools for cooking, serving, and storage.',
    },
]


PRODUCTS = [
    {
        'category': 'Electronics',
        'name': 'Aurora Wireless Headphones',
        'description': 'Comfortable over-ear headphones with clear audio and a long battery life.',
        'price': '129.99',
        'stock': 18,
        'image_url': 'https://picsum.photos/seed/aurora-wireless-headphones/900/700',
        'is_featured': True,
    },
    {
        'category': 'Electronics',
        'name': 'VoltCharge Power Bank',
        'description': 'Compact 20,000 mAh charger with fast USB-C output for phones and tablets.',
        'price': '49.99',
        'stock': 32,
        'image_url': 'https://picsum.photos/seed/voltcharge-power-bank/900/700',
        'is_featured': False,
    },
    {
        'category': 'Electronics',
        'name': 'Luma Desk Lamp',
        'description': 'Adjustable LED desk lamp with warm and cool light settings.',
        'price': '39.50',
        'stock': 24,
        'image_url': 'https://picsum.photos/seed/luma-desk-lamp/900/700',
        'is_featured': True,
    },
    {
        'category': 'Home & Living',
        'name': 'CloudRest Throw Blanket',
        'description': 'Soft textured blanket made for sofas, reading corners, and calm evenings.',
        'price': '58.00',
        'stock': 21,
        'image_url': 'https://picsum.photos/seed/cloudrest-throw-blanket/900/700',
        'is_featured': True,
    },
    {
        'category': 'Home & Living',
        'name': 'Stoneware Candle Set',
        'description': 'Three lightly scented candles in reusable stoneware holders.',
        'price': '34.95',
        'stock': 27,
        'image_url': 'https://picsum.photos/seed/stoneware-candle-set/900/700',
        'is_featured': False,
    },
    {
        'category': 'Home & Living',
        'name': 'Oakline Wall Shelf',
        'description': 'Minimal floating shelf for books, frames, plants, or entryway essentials.',
        'price': '72.00',
        'stock': 10,
        'image_url': 'https://picsum.photos/seed/oakline-wall-shelf/900/700',
        'is_featured': False,
    },
    {
        'category': 'Fashion',
        'name': 'Everyday Canvas Tote',
        'description': 'Durable canvas tote with reinforced handles and a roomy inner pocket.',
        'price': '29.99',
        'stock': 44,
        'image_url': 'https://picsum.photos/seed/everyday-canvas-tote/900/700',
        'is_featured': True,
    },
    {
        'category': 'Fashion',
        'name': 'Metro Slim Wallet',
        'description': 'Low-profile wallet with card slots, cash storage, and a smooth finish.',
        'price': '24.50',
        'stock': 36,
        'image_url': 'https://picsum.photos/seed/metro-slim-wallet/900/700',
        'is_featured': False,
    },
    {
        'category': 'Fashion',
        'name': 'Classic Cotton Cap',
        'description': 'Breathable six-panel cap with an adjustable strap and everyday fit.',
        'price': '19.99',
        'stock': 0,
        'image_url': 'https://picsum.photos/seed/classic-cotton-cap/900/700',
        'is_featured': False,
    },
    {
        'category': 'Beauty & Care',
        'name': 'Glow Ritual Skincare Kit',
        'description': 'A gentle cleanser, serum, and moisturizer set for daily care.',
        'price': '64.00',
        'stock': 16,
        'image_url': 'https://picsum.photos/seed/glow-ritual-skincare-kit/900/700',
        'is_featured': True,
    },
    {
        'category': 'Beauty & Care',
        'name': 'Cedar & Mint Body Wash',
        'description': 'Refreshing body wash with a clean scent and a smooth lather.',
        'price': '18.75',
        'stock': 40,
        'image_url': 'https://picsum.photos/seed/cedar-mint-body-wash/900/700',
        'is_featured': False,
    },
    {
        'category': 'Beauty & Care',
        'name': 'Velvet Hand Cream Duo',
        'description': 'Two travel-friendly hand creams for quick hydration during the day.',
        'price': '22.00',
        'stock': 25,
        'image_url': 'https://picsum.photos/seed/velvet-hand-cream-duo/900/700',
        'is_featured': False,
    },
    {
        'category': 'Sports & Outdoors',
        'name': 'StrideFit Yoga Mat',
        'description': 'Non-slip mat with balanced cushioning for stretching, yoga, and workouts.',
        'price': '45.00',
        'stock': 19,
        'image_url': 'https://picsum.photos/seed/stridefit-yoga-mat/900/700',
        'is_featured': True,
    },
    {
        'category': 'Sports & Outdoors',
        'name': 'TrailGo Stainless Bottle',
        'description': 'Insulated bottle that keeps drinks cold or warm during long days out.',
        'price': '31.99',
        'stock': 52,
        'image_url': 'https://picsum.photos/seed/trailgo-stainless-bottle/900/700',
        'is_featured': False,
    },
    {
        'category': 'Sports & Outdoors',
        'name': 'FlexGrip Resistance Bands',
        'description': 'Five-band set with different resistance levels and a small carry pouch.',
        'price': '26.50',
        'stock': 33,
        'image_url': 'https://picsum.photos/seed/flexgrip-resistance-bands/900/700',
        'is_featured': False,
    },
    {
        'category': 'Kitchen',
        'name': 'BrewMate Pour-Over Set',
        'description': 'Glass pour-over brewer with filters and a simple morning coffee setup.',
        'price': '54.95',
        'stock': 14,
        'image_url': 'https://picsum.photos/seed/brewmate-pour-over-set/900/700',
        'is_featured': True,
    },
    {
        'category': 'Kitchen',
        'name': 'CopperLine Measuring Cups',
        'description': 'Stackable measuring cups with engraved markings and a warm metallic finish.',
        'price': '27.99',
        'stock': 29,
        'image_url': 'https://picsum.photos/seed/copperline-measuring-cups/900/700',
        'is_featured': False,
    },
    {
        'category': 'Kitchen',
        'name': 'FreshLock Pantry Jars',
        'description': 'Airtight glass jars for dry goods, snacks, coffee, and countertop storage.',
        'price': '42.00',
        'stock': 23,
        'image_url': 'https://picsum.photos/seed/freshlock-pantry-jars/900/700',
        'is_featured': False,
    },
]


class Command(BaseCommand):
    help = 'Create sample categories and products for the store.'

    def handle(self, *args, **options):
        categories = {}
        created_categories = 0
        created_products = 0
        updated_products = 0

        for category_data in CATEGORIES:
            category, created = Category.objects.get_or_create(
                name=category_data['name'],
                defaults={
                    'slug': slugify(category_data['name']),
                    'description': category_data['description'],
                },
            )
            if not created and category.description != category_data['description']:
                category.description = category_data['description']
                category.save(update_fields=['description'])
            created_categories += int(created)
            categories[category.name] = category

        for product_data in PRODUCTS:
            category = categories[product_data['category']]
            slug = slugify(product_data['name'])
            product, created = Product.objects.update_or_create(
                slug=slug,
                defaults={
                    'category': category,
                    'name': product_data['name'],
                    'description': product_data['description'],
                    'price': Decimal(product_data['price']),
                    'stock': product_data['stock'],
                    'image_url': product_data['image_url'],
                    'is_featured': product_data['is_featured'],
                    'is_active': True,
                },
            )
            created_products += int(created)
            updated_products += int(not created)

        self.stdout.write(
            self.style.SUCCESS(
                'Seeded store data: '
                f'{created_categories} new categories, '
                f'{created_products} new products, '
                f'{updated_products} updated products.'
            )
        )
