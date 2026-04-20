from django.db import models
from apps.users.models import User


class Activity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    type = models.CharField(max_length=100)  # e.g., train, flight, walk
    distance_km = models.FloatField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

