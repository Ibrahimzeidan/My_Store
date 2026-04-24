from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('orders', '0003_alter_order_status'),
    ]

    operations = [
        migrations.AddField(
            model_name='order',
            name='payment_method',
            field=models.CharField(
                choices=[
                    ('cash_on_delivery', 'Cash on Delivery'),
                    ('card', 'Credit or Debit Card'),
                    ('bank_transfer', 'Bank Transfer'),
                ],
                default='cash_on_delivery',
                max_length=30,
            ),
        ),
    ]
