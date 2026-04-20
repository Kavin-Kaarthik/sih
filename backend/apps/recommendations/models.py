from django.db import models
from apps.users.models import User


class Preference(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preference')
    likes_history = models.BooleanField(default=True)
    likes_culture = models.BooleanField(default=True)
    likes_food = models.BooleanField(default=True)


class Recommendation(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='recommendations')
    title = models.CharField(max_length=200)
    reason = models.CharField(max_length=300)

