from django.db import models
from django.contrib.auth.models import User


class Transaction(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    title = models.CharField(max_length=100)

    amount = models.FloatField()

    type = models.CharField(max_length=20)

    category = models.CharField(max_length=100)
    receipt = models.TextField(blank=True, null=True)
    account = models.CharField(
    max_length=20,
    default="Cash"
)
    date = models.DateField(
        auto_now_add=True
    )

    recurring = models.BooleanField(
        default=False
    )

    reminder = models.DateField(
        null=True,
        blank=True
    )
    reminder_done = models.BooleanField(
    default=False
)
    def __str__(self):
        return self.title


class Profile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    profile_image = models.ImageField(
        upload_to="profiles/",
        null=True,
        blank=True
    )

    def __str__(self):
        return self.user.username