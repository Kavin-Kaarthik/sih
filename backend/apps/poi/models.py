from django.db import models


class POI(models.Model):
    CATEGORY_CHOICES = [
        ('hidden_gem', 'Hidden Gem'),
        ('landmark', 'Landmark'),
        ('cultural', 'Cultural'),
    ]
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    latitude = models.FloatField()
    longitude = models.FloatField()
    category = models.CharField(max_length=32, choices=CATEGORY_CHOICES, default='landmark')
    facts = models.TextField(blank=True)


