
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path

from api.views import (
    transactions,
    transaction_detail,
    summary,
    register,
    profile,
    analytics,
    forgot_password,
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
)

urlpatterns = [

    path('admin/', admin.site.urls),

    # AUTH
    path('api/register/', register),
    path('api/login/', TokenObtainPairView.as_view()),
    path('api/forgot-password/', forgot_password),

    # TRANSACTIONS
    path('api/transactions/', transactions),
    path('api/transactions/<int:pk>/', transaction_detail),

    # SUMMARY
    path('api/summary/', summary),

    # ANALYTICS
    path('api/analytics/', analytics),

    # PROFILE
    path('api/profile/', profile),

]

urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)