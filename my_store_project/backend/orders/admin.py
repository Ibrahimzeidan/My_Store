from decimal import Decimal

from django.contrib import admin
from django.db.models import Count, DecimalField, ExpressionWrapper, F, Sum
from django.db.models.functions import TruncDate
from django.template.response import TemplateResponse
from django.urls import path

from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product_name', 'price', 'quantity')


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'status', 'total_price', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('user__username', 'full_name', 'email')
    inlines = [OrderItemInline]
    change_list_template = 'admin/orders/order/change_list.html'

    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path(
                'reports/',
                self.admin_site.admin_view(self.reports_view),
                name='orders_order_reports',
            ),
        ]
        return custom_urls + urls

    def reports_view(self, request):
        completed_orders = Order.objects.exclude(status='pending')
        total_sales = completed_orders.aggregate(total=Sum('total_price'))['total'] or Decimal('0.00')
        total_orders = Order.objects.count()

        revenue_over_time = list(
            completed_orders
            .annotate(day=TruncDate('created_at'))
            .values('day')
            .annotate(revenue=Sum('total_price'), orders=Count('id'))
            .order_by('day')
        )

        revenue_values = [float(entry['revenue'] or 0) for entry in revenue_over_time]
        max_revenue = max(revenue_values, default=0)

        for entry in revenue_over_time:
            revenue = entry['revenue'] or Decimal('0.00')
            entry['revenue'] = revenue
            entry['chart_height'] = int((float(revenue) / max_revenue) * 160) if max_revenue else 0

        line_total = ExpressionWrapper(
            F('price') * F('quantity'),
            output_field=DecimalField(max_digits=12, decimal_places=2),
        )
        top_products = (
            OrderItem.objects
            .exclude(order__status='pending')
            .values('product_name')
            .annotate(
                units_sold=Sum('quantity'),
                revenue=Sum(line_total),
                order_count=Count('order', distinct=True),
            )
            .order_by('-units_sold', '-revenue', 'product_name')[:5]
        )

        context = {
            **self.admin_site.each_context(request),
            'opts': self.model._meta,
            'title': 'Order reports',
            'total_sales': total_sales,
            'total_orders': total_orders,
            'completed_orders': completed_orders.count(),
            'revenue_over_time': revenue_over_time,
            'top_products': top_products,
        }
        return TemplateResponse(request, 'admin/orders/order/reports.html', context)
