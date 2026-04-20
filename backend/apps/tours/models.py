from django.db import models


class Tour(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    vr_url = models.URLField(blank=True)
    duration_minutes = models.PositiveIntegerField(default=30)

