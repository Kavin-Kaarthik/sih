from django.db import models
from apps.users.models import User


class Vendor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='vendor_profile')
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    approved = models.BooleanField(default=False)


class Offering(models.Model):
    vendor = models.ForeignKey(Vendor, on_delete=models.CASCADE, related_name='offerings')
    title = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    availability = models.BooleanField(default=True)

