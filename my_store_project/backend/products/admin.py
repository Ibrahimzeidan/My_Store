from django.contrib import admin
from django.utils.html import format_html

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


class StockStatusFilter(admin.SimpleListFilter):
    title = 'stock alert'
    parameter_name = 'stock_status'

    def lookups(self, request, model_admin):
        return (
            ('low', f'Low stock (1-{Product.LOW_STOCK_THRESHOLD})'),
            ('out', 'Out of stock'),
            ('healthy', f'More than {Product.LOW_STOCK_THRESHOLD} in stock'),
        )

    def queryset(self, request, queryset):
        if self.value() == 'low':
            return queryset.filter(stock__gt=0, stock__lte=Product.LOW_STOCK_THRESHOLD)
        if self.value() == 'out':
            return queryset.filter(stock=0)
        if self.value() == 'healthy':
            return queryset.filter(stock__gt=Product.LOW_STOCK_THRESHOLD)
        return queryset


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    change_list_template = 'admin/products/product/change_list.html'
    list_display = ('name', 'category', 'price', 'stock', 'stock_alert', 'is_featured', 'is_active')
    list_filter = ('category', 'is_featured', 'is_active', StockStatusFilter)
    search_fields = ('name', 'description')
    prepopulated_fields = {'slug': ('name',)}

    @admin.display(description='Stock alert', ordering='stock')
    def stock_alert(self, product):
        if product.stock == 0:
            return format_html(
                '<span style="color:#ba2121;font-weight:700;">Out of stock</span>'
            )

        if product.is_low_stock:
            return format_html(
                '<span style="color:#b7791f;font-weight:700;">Low stock: {}</span>',
                product.stock,
            )

        return format_html(
            '<span style="color:#008000;font-weight:700;">In stock</span>'
        )

    def changelist_view(self, request, extra_context=None):
        queryset = self.get_queryset(request)
        extra_context = extra_context or {}
        extra_context.update(
            {
                'low_stock_count': queryset.filter(
                    stock__gt=0,
                    stock__lte=Product.LOW_STOCK_THRESHOLD,
                ).count(),
                'out_of_stock_count': queryset.filter(stock=0).count(),
                'low_stock_threshold': Product.LOW_STOCK_THRESHOLD,
            }
        )
        return super().changelist_view(request, extra_context=extra_context)
