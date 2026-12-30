from django.core.management.base import BaseCommand
from api.models import MenuItem


class Command(BaseCommand):
    help = "Seeds the database with initial Little Lemon menu items"

    def handle(self, *args, **kwargs):
        items = [
            ("Greek Salad", "12.99", "Starters", "Crispy lettuce, peppers, olives, and feta cheese.", "/images/greek-salad.jpg"),
            ("Bruschetta", "9.50", "Starters", "Grilled sourdough bread rubbed with garlic, topped with diced tomatoes, fresh basil, and olive oil.", "/images/bruschetta.jpg"),
            ("Crispy Calamari", "14.00", "Starters", "Lightly battered squid rings served with house-made lemon garlic aioli and marinara.", "/images/calamari.jpg"),
            ("Hummus & Warm Pita", "8.99", "Starters", "Creamy chickpea dip drizzled with extra virgin olive oil, smoked paprika, and warm pita wedges.", "/images/hummus.jpg"),
            ("Grilled Branzino", "24.00", "Mains", "Whole Mediterranean sea bass stuffed with lemon and fresh herbs, served with roasted vegetables.", "/images/branzino.jpg"),
            ("Lamb Souvlaki Platter", "22.99", "Mains", "Marinated grilled lamb skewers served over lemon herb rice with tzatziki and a side Greek salad.", "/images/souvlaki.jpg"),
            ("Lemon Herb Chicken", "19.50", "Mains", "Pan-seared free-range chicken breast in a white wine, caper, and lemon butter sauce.", "/images/chicken.jpg"),
            ("Lemon Dessert", "6.50", "Desserts", "Traditional family recipe layered lemon mascarpone cake topped with toasted almonds.", "/images/lemon-dessert.jpg"),
            ("Honey Baklava", "7.25", "Desserts", "Flaky phyllo pastry filled with chopped walnuts and pistachios, soaked in spiced blossom honey.", "/images/baklava.jpg"),
            ("Fresh Mint Lemonade", "4.50", "Drinks", "Freshly squeezed lemons blended with garden mint leaves and a touch of organic cane sugar.", "/images/lemonade.jpg"),
            ("Iced Tea", "3.99", "Drinks", "Chilled black tea infused with orange peel, cinnamon, and a hint of honey.", "/images/iced-tea.jpg"),
        ]

        for title, price, category, description, image_url in items:
            MenuItem.objects.get_or_create(
                title=title,
                defaults={
                    "price": price,
                    "category": category,
                    "description": description,
                    "image_url": image_url,
                },
            )

        self.stdout.write(self.style.SUCCESS("Menu seeded successfully!"))
