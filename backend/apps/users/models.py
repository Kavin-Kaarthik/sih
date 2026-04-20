from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_TRAVELER = 'traveler'
    ROLE_VENDOR = 'vendor'
    ROLE_ADMIN = 'admin'
    ROLE_CHOICES = [
        (ROLE_TRAVELER, 'Traveler'),
        (ROLE_VENDOR, 'Vendor'),
        (ROLE_ADMIN, 'Admin'),
    ]

    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default=ROLE_TRAVELER)


