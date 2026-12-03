from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from config.views import diagnostic


urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/account/", include("account.urls")),
    path("api/", include("alert.urls")),
    path("api/diagnostic/", diagnostic),
]
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
