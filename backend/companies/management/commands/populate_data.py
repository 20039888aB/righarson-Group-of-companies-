from django.core.management.base import BaseCommand
from companies.models import Category, Company


class Command(BaseCommand):
    help = 'Populates the database with Righason Group companies'

    def handle(self, *args, **options):
        # Clear existing data (optional - comment out if you want to keep existing)
        # Category.objects.all().delete()
        # Company.objects.all().delete()

        categories_data = [
            {
                'name': 'Agriculture & Food Industry',
                'description': 'Agricultural products and food processing',
                'icon': '🌾',
                'order': 1,
                'companies': [
                    'Righason Beef Industry',
                    'Righason Cooking Oil',
                    'Righason Egg Depot',
                    'Righason Fresh Milk Company',
                    'Righason Maize Millers',
                    'Righason Pork Industry',
                    'Righason Rice Millers',
                    'Righason Soft Drink',
                    'Righason Sugar Company',
                    'Righason Sweet Loaf Bread',
                    'Righason Tea Company',
                ],
            },
            {
                'name': 'Transport & Logistics',
                'description': 'Transportation and logistics services',
                'icon': '🚚',
                'order': 2,
                'companies': [
                    'Righason Airlines',
                    'Righason Bus Company',
                    'Righason Transporters',
                ],
            },
            {
                'name': 'Security & Services',
                'description': 'Security and healthcare services',
                'icon': '🛡️',
                'order': 3,
                'companies': [
                    'Righason Security Company',
                    'Righason Caregiver Hospital',
                ],
            },
            {
                'name': 'Construction & Manufacturing',
                'description': 'Construction and manufacturing services',
                'icon': '🏗️',
                'order': 4,
                'companies': [
                    'Righason Building and Construction Company',
                    'Righason Hardware',
                    'Righason Aluminium Bolt',
                ],
            },
            {
                'name': 'Energy & Oil',
                'description': 'Energy and oil production',
                'icon': '⛽',
                'order': 5,
                'companies': [
                    'Righason Oil Company',
                ],
            },
            {
                'name': 'Education',
                'description': 'Educational institutions',
                'icon': '📚',
                'order': 6,
                'companies': [
                    'Righason Group of Schools',
                ],
            },
            {
                'name': 'Media & Communication',
                'description': 'Media and communication services',
                'icon': '📡',
                'order': 7,
                'companies': [
                    'Righason Radio Station',
                    'Righason Television Network',
                    'Righason Telephone Company',
                ],
            },
            {
                'name': 'Real Estate & Housing',
                'description': 'Real estate and housing solutions',
                'icon': '🏠',
                'order': 8,
                'companies': [
                    'Righason Apartments',
                ],
            },
            {
                'name': 'Retail & Consumer',
                'description': 'Retail and consumer products',
                'icon': '🛒',
                'order': 9,
                'companies': [
                    'Righason Supermarket',
                    'Righason Bar Soap',
                ],
            },
            {
                'name': 'Finance & Banking',
                'description': 'Financial and banking services',
                'icon': '🏦',
                'order': 10,
                'companies': [
                    'Righason Bank International',
                ],
            },
            {
                'name': 'Hospitality & Entertainment',
                'description': 'Hospitality and entertainment services',
                'icon': '🏨',
                'order': 11,
                'companies': [
                    'Righason Hotel International',
                    'Righason Stadium',
                ],
            },
            {
                'name': 'Textile & Manufacturing',
                'description': 'Textile and manufacturing',
                'icon': '👔',
                'order': 12,
                'companies': [
                    'Righason Textiles',
                ],
            },
            {
                'name': 'Fisheries',
                'description': 'Fishing and aquaculture',
                'icon': '🐟',
                'order': 13,
                'companies': [
                    'Righason Fish Company',
                ],
            },
            {
                'name': 'Sports',
                'description': 'Sports and recreation',
                'icon': '⚽',
                'order': 14,
                'companies': [
                    'Righason Football Club (F.C.)',
                ],
            },
        ]

        for cat_data in categories_data:
            # Create slug from name
            slug = cat_data['name'].lower().replace(' ', '-').replace('&', 'and').replace(',', '')
            
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'slug': slug,
                    'description': cat_data['description'],
                    'icon': cat_data['icon'],
                    'order': cat_data['order'],
                },
            )
            
            # Update slug if it doesn't match
            if not created and category.slug != slug:
                category.slug = slug
                category.save()

            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Created category: {category.name}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Category already exists: {category.name}')
                )

            # Create companies for this category
            for idx, company_name in enumerate(cat_data['companies'], start=1):
                slug = company_name.lower().replace(' ', '-').replace('(', '').replace(')', '').replace('.', '').replace('f.c.', 'fc')
                company, created = Company.objects.get_or_create(
                    slug=slug,
                    defaults={
                        'name': company_name,
                        'category': category,
                        'description': f'{company_name} is a leading company in the {category.name} sector, committed to excellence and innovation. We deliver high-quality products and services that meet the highest standards.',
                        'short_description': f'{company_name} - Excellence in {category.name}',
                        'order': idx,
                        'is_active': True,
                    },
                )

                if created:
                    self.stdout.write(
                        self.style.SUCCESS(f'  [OK] Created company: {company.name}')
                    )

        self.stdout.write(
            self.style.SUCCESS(
                f'\n[SUCCESS] Successfully populated {Company.objects.count()} companies across {Category.objects.count()} categories!'
            )
        )

