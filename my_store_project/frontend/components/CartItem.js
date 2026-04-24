import Button from './Button';

export default function CartItem({
  item,
  quantityValue,
  onQuantityChange,
  onUpdate,
  onRemove,
}) {
  return (
    <div className="glass-card grid gap-5 p-4 sm:p-5 md:grid-cols-[112px_1fr] md:items-center xl:grid-cols-[112px_1fr_auto]">
      <div className="overflow-hidden rounded-3xl border border-bronze/20 bg-mist">
        {item.product.image_url ? (
          <img
            src={item.product.image_url}
            alt={item.product.name}
            className="h-24 w-full object-cover sm:h-28"
          />
        ) : (
          <div className="flex h-24 items-center justify-center bg-gradient-to-br from-bronze/20 to-mist text-xs uppercase tracking-[0.25em] text-stone sm:h-28">
            No image
          </div>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-bronze">
          {item.product.category?.name || 'Product'}
        </p>
        <h3 className="text-2xl">{item.product.name}</h3>
        <div className="flex flex-wrap gap-4 text-sm text-stone">
          <span>${item.product.price} each</span>
          <span>{item.product.stock} in stock</span>
          <span>Subtotal ${item.subtotal}</span>
        </div>
      </div>

      <div className="grid gap-3 md:col-span-2 md:grid-cols-3 xl:col-span-1 xl:w-44 xl:grid-cols-1">
        <input
          type="number"
          min="1"
          max={item.product.stock}
          value={quantityValue || item.quantity}
          onChange={onQuantityChange}
        />
        <Button className="w-full" onClick={onUpdate}>
          Update
        </Button>
        <Button variant="secondary" className="w-full" onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
  );
}
