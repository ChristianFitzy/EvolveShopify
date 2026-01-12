# EvolveShopify Theme

Custom Shopify theme with vehicle fitment integration.

## Structure

```
theme/
├── assets/          # CSS, JS, images
├── config/          # Theme settings
├── layout/          # Theme layout files
├── locales/         # Translation files
├── sections/        # Theme sections
├── snippets/        # Reusable snippets
└── templates/       # Page templates
```

## Features

- Vehicle selector integration
- Fitment-aware product pages
- Customer garage functionality
- Responsive design
- Performance optimized

## Development

Use Shopify CLI to develop the theme:

```bash
shopify theme dev
```

## Deployment

Deploy to Shopify store:

```bash
shopify theme push
```

## Integration Points

### Vehicle Selector
Include in any liquid template:
```liquid
{% render 'vehicle-selector' %}
```

### Fitment Badge
Show fitment status on product pages:
```liquid
{% render 'fitment-badge', product: product %}
```

### Garage Widget
Display customer's saved vehicles:
```liquid
{% render 'vehicle-garage' %}
```
