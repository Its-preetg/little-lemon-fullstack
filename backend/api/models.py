from django.db import models

from django.db import models

class MenuItem(models.Model):
    title = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    category = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    image_url = models.CharField(max_length=500, blank=True)

    def __str__(self):
        return self.title

class Booking(models.Model):
    name = models.CharField(max_length=255)
    guests = models.IntegerField()
    booking_date = models.DateField()
    booking_slot = models.CharField(max_length=50)

    class Meta:
        unique_together = ('booking_date', 'booking_slot')

    def __str__(self):
        return f"{self.name} - {self.booking_date} at {self.booking_slot}"