from django.core.management.base import BaseCommand
from companies.models import Category


class Command(BaseCommand):
    help = 'Updates slugs for all existing categories'

    def handle(self, *args, **options):
        categories = Category.objects.all()
        
        for category in categories:
            if not category.slug:
                slug = category.name.lower().replace(' ', '-').replace('&', 'and').replace(',', '')
                category.slug = slug
                category.save()
                self.stdout.write(
                    self.style.SUCCESS(f'Updated slug for {category.name}: {slug}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'{category.name} already has slug: {category.slug}')
                )
        
        self.stdout.write(
            self.style.SUCCESS(f'\n[SUCCESS] Updated {categories.count()} categories!')
        )

